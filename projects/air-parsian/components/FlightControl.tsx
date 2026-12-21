'use client'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import { cities, routes, type CityCode } from '../data/flights'
import { messages } from '../data/i18n'
import { useFlight } from '../data/store'
import type { Hotspot } from './InteriorScene'

const Journey=dynamic(()=>import('./Journey'),{ssr:false})
const stops=['overview','network','cabin','booking'] as const
const movement:Record<string,[number,number]>={arrowleft:[-.22,0],a:[-.22,0],arrowright:[.22,0],d:[.22,0],arrowup:[0,-.14],w:[0,-.14],arrowdown:[0,.14],s:[0,.14]}
const hotspots=['seat','screen','window','bins'] as const
const base=process.env.NEXT_PUBLIC_AIR_BASE||''
export type Rotation={x:number;y:number}

function Control({children,onClick,pressed}:{children:ReactNode;onClick:()=>void;pressed:boolean}){
 return <button type="button" className="control" onClick={onClick} aria-pressed={pressed}><i aria-hidden="true"/>{children}</button>
}

export default function FlightControl(){
 const {language,destination,lite,silent,cabinClass,setLanguage,select,setLite,toggleSound,setClass}=useFlight()
 const t=messages[language]
 const fa=language==='fa'
 const [reduced,setReduced]=useState(false)
 const [scene,setScene]=useState<'pending'|'ready'|'fallback'>('pending')
 const [active,setActive]=useState(0)
 const [intro,setIntro]=useState(true)
 const [briefingOpen,setBriefingOpen]=useState(false)
 const [feature,setFeature]=useState<Hotspot>('seat')
 const [from,setFrom]=useState<CityCode>('THR')
 const [to,setTo]=useState<CityCode>('SYZ')
 const [departure,setDeparture]=useState('')
 const [passengers,setPassengers]=useState('1')
 const [seat,setSeat]=useState('12A')
 const [notice,setNotice]=useState<''|'success'|'same'|'dateError'|'invalid'>('')
 const [today,setToday]=useState('')
 const root=useRef<HTMLDivElement>(null)
 const windowMount=useRef<HTMLDivElement>(null)
 const orbitMount=useRef<HTMLDivElement>(null)
 const cabinMount=useRef<HTMLDivElement>(null)
 const rotation=useRef<Rotation>({x:0,y:0})
 const drag=useRef<{x:number;y:number}|null>(null)
 const audio=useRef<AudioContext|null>(null)
 const city=cities.find(item=>item.code===destination)??routes[0]

 useEffect(()=>{
  setToday(new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()))
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const updateMotion=()=>setReduced(motion.matches)
  updateMotion()
  motion.addEventListener('change',updateMotion)
  if(matchMedia('(max-width: 700px)').matches || (navigator.hardwareConcurrency||8)<=4)setLite(true)
  try{
   const probe=document.createElement('canvas').getContext('webgl2')
   setScene(probe?'ready':'fallback')
   probe?.getExtension('WEBGL_lose_context')?.loseContext()
  }catch{setScene('fallback')}
  if(localStorage.getItem('air-parsian-language')==='en')setLanguage('en')
  const timeout=window.setTimeout(()=>setIntro(false),motion.matches?0:950)
  function track(){
   const index=stops.findLastIndex(id=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<=innerHeight*.47)
   setActive(Math.max(0,index))
  }
  window.addEventListener('scroll',track,{passive:true})
  track()
  return ()=>{
   window.clearTimeout(timeout)
   window.removeEventListener('scroll',track)
   motion.removeEventListener('change',updateMotion)
   void audio.current?.close()
   audio.current=null
  }
 },[setLanguage,setLite])

 useEffect(()=>{
  document.documentElement.lang=language
  document.documentElement.dir=fa?'rtl':'ltr'
  localStorage.setItem('air-parsian-language',language)
 },[fa,language])

 useEffect(()=>{
  if(reduced)return
  let dispose:undefined|(()=>void)
  let cancelled=false
  import('lenis').then(({default:Lenis})=>{
   if(cancelled)return
   const lenis=new Lenis({autoRaf:true,duration:1.05,anchors:{offset:-72},prevent:node=>node.closest('.briefing-open')!==null})
   dispose=()=>lenis.destroy()
  }).catch(()=>{})
  return ()=>{cancelled=true;dispose?.()}
 },[reduced])

 useEffect(()=>{
  function navigate(event:KeyboardEvent){
   if(event.key==='Escape'){
    setIntro(false);setBriefingOpen(false);select(null);rotation.current={x:0,y:0}
    document.getElementById('overview')?.scrollIntoView()
    return
   }
   if(event.altKey||event.ctrlKey||event.metaKey||event.target instanceof HTMLElement && (event.target.closest('input, select, textarea, button, a')||event.target.isContentEditable))return
   const index='1234'.indexOf(event.key)
   if(event.key.length===1&&index>=0){document.getElementById(stops[index])?.scrollIntoView();return}
   const delta=movement[event.key.toLowerCase()]
   if(!delta||active!==1)return
   event.preventDefault()
   rotation.current.x+=delta[0]
   rotation.current.y=Math.max(-.7,Math.min(.7,rotation.current.y+delta[1]))
  }
  window.addEventListener('keydown',navigate)
  return ()=>window.removeEventListener('keydown',navigate)
 },[active,select])

 function tick(){
  const ctx=audio.current
  if(!ctx||useFlight.getState().silent||ctx.state!=='running')return
  const osc=ctx.createOscillator(),gain=ctx.createGain()
  osc.type='sine';osc.frequency.value=528
  gain.gain.setValueAtTime(.028,ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.055)
  osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.06)
 }
 async function sound(){
  if(silent){
   try{audio.current??=new AudioContext();await audio.current.resume()}catch{return}
  }
  toggleSound();tick()
 }
 function choose(code:CityCode){
  rotation.current={x:0,y:0}
  select(code);setBriefingOpen(true);tick()
 }
 function moveGlobe(event:PointerEvent){
  if(!drag.current||!event.buttons)return
  rotation.current.x+=(event.clientX-drag.current.x)*.006
  rotation.current.y=Math.max(-.7,Math.min(.7,rotation.current.y+(event.clientY-drag.current.y)*.006))
  drag.current={x:event.clientX,y:event.clientY}
 }
 function bookRoute(){
  setFrom('THR');setTo(city.code==='THR'?'SYZ':city.code);setNotice('');setBriefingOpen(false)
  document.getElementById('booking')?.scrollIntoView()
  document.getElementById('booking-date')?.focus({preventScroll:true})
 }
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault()
  if(from===to){setNotice('same');return}
  if(!departure){setNotice('invalid');return}
  if(departure<today){setNotice('dateError');return}
  setNotice('success')
 }
 const featureText=t.features[feature]
 const modelFallback=scene==='fallback'||scene==='pending'
 return <div className="air-root" ref={root} style={{
  '--window-fallback':`url(${base}/assets/window-preview.webp)`,
  '--orbit-fallback':`url(${base}/assets/orbit-preview.webp)`,
  '--cabin-fallback':`url(${base}/assets/cabin-preview.webp)`,
 } as React.CSSProperties}>
  <header className="site-header" data-scrolled={active>0}>
   <div className="container header-inner">
    <a className="wordmark" href="#overview"><span className="brand-mark" aria-hidden="true">✦</span><span>{t.name}<small dir="ltr">AIR PARSIAN</small></span></a>
    <nav aria-label={t.navLabel}>{stops.map((stop,index)=><a key={stop} href={'#'+stop} aria-current={index===active?'location':undefined}>{t.nav[index]}</a>)}</nav>
    <div className="settings">
     <Control pressed={lite} onClick={()=>setLite(!lite)}>{t.lite}</Control>
     <Control pressed={!silent} onClick={()=>void sound()}>{t.audio}</Control>
     <button className="locale" type="button" onClick={()=>setLanguage(fa?'en':'fa')}>{t.locale}</button>
    </div>
   </div>
  </header>
  <main className={scene==='fallback'?'no-webgl':''}>
   {scene==='ready'&&<Journey root={root} windowMount={windowMount} orbitMount={orbitMount} cabinMount={cabinMount}
    rotation={rotation} lite={lite} reduced={reduced} intro={intro} onFail={()=>setScene('fallback')} onCity={choose} onTick={tick} onFeature={setFeature} loadingLabel={t.loading}/>}
   <section className="window-hero" id="overview">
    <div className="container window-layout">
     <div className="window-copy">
      <p className="eyebrow">{t.windowLabel}</p>
      <h1>{t.heroA}<span>{t.heroB}</span></h1>
      <p className="lead">{t.heroDetails}</p>
      <div className="hero-actions"><a className="button gold" href="#network">{t.explore}<span aria-hidden="true">↗</span></a><a className="button outline" href="#booking">{t.book}</a></div>
      <p className="concept-note">{t.concept}</p>
     </div>
     <figure className="window-figure">
      <div className={'scene-slot window-slot'+(modelFallback?' fallback-window':'')} ref={windowMount} aria-label={t.windowLabel}/>
      {intro&&!reduced&&<button className="shade-control" onClick={()=>setIntro(false)} type="button">{t.skip}</button>}
      <figcaption><span>{t.windowLabel}</span><span className="mono" dir="ltr">35,000 FT</span></figcaption>
     </figure>
    </div>
    <div className="container hero-edge"><a href="#network">{t.nav[1]} <span aria-hidden="true">↓</span></a><span className="mono" dir="ltr">IR / UTC+03:30</span></div>
   </section>
   <section className="orbit-section" id="network">
    <div className="container">
     <div className="section-heading"><div><p className="eyebrow">{t.orbitLabel}</p><h2>{t.networkTitle}</h2></div><p>{t.networkCopy}</p></div>
     <div className="orbit-layout">
      <div className="orbit-view">
       <div className={'scene-slot orbit-slot'+(modelFallback?' fallback-earth':'')} ref={orbitMount} aria-label={t.globe}
        onPointerDown={e=>{drag.current={x:e.clientX,y:e.clientY}}} onPointerMove={moveGlobe}
        onPointerUp={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}} onPointerLeave={()=>{drag.current=null}}/>
       <div className="coordinates mono" dir="ltr"><span>{city.lat.toFixed(2)}° N</span><span>{city.lon.toFixed(2)}° E</span></div>
       {scene==='fallback'&&<p className="fallback" role="status">{t.fallback}</p>}
      </div>
      <div className="route-column">
       <div className="route-list" aria-label={t.routeList}>{routes.map(route=><button className="route" key={route.code} onMouseEnter={tick} onClick={()=>choose(route.code)} aria-pressed={route.code===destination}>
        <strong>{t.cities[route.code][0]}</strong><span className="mono">{route.code}</span><span className="chip">{t[route.status]}</span>
       </button>)}</div>
       <p className="keyboard-guide">{t.keys}</p>
      </div>
     </div>
     <div className={'briefing'+(briefingOpen?' briefing-open':'')} aria-live="polite">
      <div className="briefing-title"><p className="eyebrow">{t.briefing}</p><div className="airport-pair mono" dir="ltr">THR <span>⟶</span> {city.code}</div><h3>{t.cities[city.code][0]}</h3><p>{t.cities[city.code][1]}</p></div>
      <dl className="brief-details">
       <div><dt>{t.flightTime}</dt><dd><bdi>{city.minutes}</bdi> {t.minutes}</dd></div>
       <div><dt>{t.daily}</dt><dd><bdi>{city.flights}</bdi></dd></div>
       <div><dt>{t.altitude}</dt><dd dir="ltr">{city.level.toLocaleString('en-US')} FT</dd></div>
       <div><dt>{t.speed}</dt><dd dir="ltr">{city.speed} KM/H</dd></div>
       <div><dt>{t.eta}</dt><dd><bdi>{city.minutes}</bdi> {t.minutes}</dd></div>
       <div><dt>{t.weather}</dt><dd dir="ltr">{city.temp} °C</dd></div>
      </dl>
      <button className="button gold" type="button" onClick={bookRoute}>{t.bookRoute} ↗</button>
      {briefingOpen&&<button className="close-brief" type="button" aria-label={t.closeBriefing} onClick={()=>setBriefingOpen(false)}>×</button>}
     </div>
    </div>
   </section>
   <section className="cabin-section" id="cabin">
    <div className="container">
     <div className="section-heading"><div><p className="eyebrow">{t.cabinLabel}</p><h2>{t.cabinTitle}</h2></div><p>{t.cabinCopy}</p></div>
     <div className="cabin-shell">
      <div className={'scene-slot cabin-slot'+(modelFallback?' fallback-cabin':'')} ref={cabinMount} aria-label={t.cabinLabel}/>
      <div className="cabin-label"><span>{t[cabinClass]}</span><span dir="ltr" className="mono">01 / 04</span></div>
     </div>
     <div className="cabin-controls">
      <div className="cabin-class">
       <div className="class-buttons">{(['business','economy'] as const).map(value=><button key={value} type="button" aria-pressed={cabinClass===value} onClick={()=>setClass(value)}>{t[value]}</button>)}</div>
       <p>{cabinClass==='business'?t.businessCopy:t.economyCopy}</p>
      </div>
      <div className="cabin-brief">
       <div className="hotspots">{hotspots.map(key=><button key={key} type="button" aria-pressed={feature===key} onClick={()=>{setFeature(key);tick()}}><i/>{t.features[key][0]}</button>)}</div>
       <p className="feature-copy" aria-live="polite">{featureText[1]}</p>
      </div>
     </div>
    </div>
   </section>
   <section className="booking-section" id="booking">
    <div className="container">
     <div className="section-heading"><div><p className="eyebrow">{t.demoLabel}</p><h2>{t.bookingTitle}</h2></div><p>{t.bookingCopy}</p></div>
     <div className="boarding">
      <form className="booking-form" onSubmit={submit} onChange={()=>setNotice('')}>
       <div className="pass-brand"><span className="brand-mark" aria-hidden="true">✦</span><strong>{t.name}</strong><span className="mono">{t.passTitle}</span></div>
       <div className="booking-fields">
        <label>{t.from}<select value={from} onChange={event=>setFrom(event.target.value as CityCode)}>{cities.map(item=><option key={item.code} value={item.code}>{t.cities[item.code][0]}</option>)}</select></label>
        <label>{t.to}<select value={to} onChange={event=>setTo(event.target.value as CityCode)}>{cities.map(item=><option key={item.code} value={item.code}>{t.cities[item.code][0]}</option>)}</select></label>
        <label>{t.date}<input id="booking-date" type="date" min={today||undefined} value={departure} onChange={event=>setDeparture(event.target.value)} required/></label>
        <label>{t.passengers}<select value={passengers} onChange={event=>setPassengers(event.target.value)}>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label>
        <label>{t.seat}<select value={seat} onChange={event=>setSeat(event.target.value)}>{['12A','12C','16D','18F'].map(value=><option key={value}>{value}</option>)}</select></label>
       </div>
       <button className="button gold" type="submit">{t.submit}<span aria-hidden="true">↗</span></button>
       {notice&&<p className={'notice '+notice} role="status">{t[notice]}</p>}
      </form>
      <div className="pass-stub" aria-label={t.passTitle} >
       <span className="eyebrow">{t.passTitle}</span>
       <div className="pass-route mono" dir="ltr"><strong>{from}</strong><span>→</span><strong>{to}</strong></div>
       <dl><div><dt>{t.date}</dt><dd className="mono" dir="ltr">{departure||'—'}</dd></div><div><dt>{t.passengers}</dt><dd className="mono">{passengers}</dd></div><div><dt>{t.seat}</dt><dd className="mono" dir="ltr">{seat}</dd></div></dl>
       <div className="barcode" aria-hidden="true"/><span className="mono pass-id" dir="ltr">AP • {from} / {to} • {seat}</span>
      </div>
     </div>
    </div>
   </section>
  </main>
  <footer><div className="container footer-inner"><span>{t.footer}</span><a href="mailto:saharpak3@gmail.com">{t.contact} ↗</a></div></footer>
 </div>
}
