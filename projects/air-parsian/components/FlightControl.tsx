'use client'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { cities, routes, type CityCode } from '../data/flights'
import { messages } from '../data/i18n'
import { useFlight } from '../data/store'

const Globe = dynamic(()=>import('./Globe'),{ssr:false,loading:()=> <SceneLoading/>})
const Cabin = dynamic(()=>import('./Cabin'),{ssr:false,loading:()=> <SceneLoading/>})
const sections = ['overview','network','cabin','booking'] as const
const movementKeys:Record<string,[number,number]>={arrowleft:[-.23,0],a:[-.23,0],arrowright:[.23,0],d:[.23,0],arrowup:[0,-.17],w:[0,-.17],arrowdown:[0,.17],s:[0,.17]}
export type Rotation = {x:number;y:number}

function SceneLoading(){
 const t=messages[useFlight(s=>s.language)]
 return <div className="scene-loading" role="status">{t.loading}</div>
}

function useCabinVisibility(){
 const ref=useRef<HTMLDivElement>(null)
 const [visible,setVisible]=useState(false)
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setVisible(true);observer.disconnect()}},{rootMargin:'250px'})
  if(ref.current)observer.observe(ref.current)
  return ()=>observer.disconnect()
 },[])
 return {ref,visible}
}

function Control({children,onClick,pressed}:{children:ReactNode;onClick:()=>void;pressed:boolean}){
 return <button type="button" className="control" onClick={onClick} aria-pressed={pressed}><i aria-hidden="true"/>{children}</button>
}

export default function FlightControl(){
 const {language,destination,lite,silent,cabinClass,setLanguage,select,setLite,toggleSound,setClass}=useFlight()
 const t=messages[language]
 const [boot,setBoot]=useState(true)
 const [reduced,setReduced]=useState(false)
 const [webgl,setWebgl]=useState(true)
 const [briefingOpen,setBriefingOpen]=useState(false)
 const [from,setFrom]=useState<CityCode>('THR')
 const [to,setTo]=useState<CityCode>('SYZ')
 const [notice,setNotice]=useState<''|'success'|'same'|'dateError'>('')
 const rotation=useRef<Rotation>({x:0,y:0})
 const audio=useRef<AudioContext|null>(null)
 const {ref:cabinMount,visible:cabinVisible}=useCabinVisibility()
 const city=cities.find(item=>item.code===destination)??routes[0]
 const destinationName=t.cities[city.code][0]
 const routeStatus=t[city.status]
 const today=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())

 useEffect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const updateMotion=()=>setReduced(motion.matches)
  updateMotion()
  motion.addEventListener('change',updateMotion)
  if(matchMedia('(max-width: 700px)').matches || (navigator.hardwareConcurrency||8)<=4)setLite(true)
  try{
   const probe=document.createElement('canvas').getContext('webgl2')
   if(!probe)setWebgl(false)
   else probe.getExtension('WEBGL_lose_context')?.loseContext()
  }catch{setWebgl(false)}
  const timeout=window.setTimeout(()=>setBoot(false),motion.matches?0:1350)
  const saved=localStorage.getItem('air-parsian-language')
  if(saved==='en')setLanguage('en')
  return ()=>{window.clearTimeout(timeout);motion.removeEventListener('change',updateMotion);void audio.current?.close()}
 },[setLanguage,setLite])

 useEffect(()=>{
  document.documentElement.lang=language
  document.documentElement.dir=language==='fa'?'rtl':'ltr'
  localStorage.setItem('air-parsian-language',language)
 },[language])

 useEffect(()=>{
  function navigate(event:KeyboardEvent){
   if(event.key==='Escape'){setBoot(false);setBriefingOpen(false);select(null);rotation.current={x:0,y:0};return}
   if(event.altKey||event.ctrlKey||event.metaKey||event.target instanceof HTMLElement && (event.target.closest('input, select, textarea, button, a')||event.target.isContentEditable))return
   const index='1234'.indexOf(event.key)
   if(event.key.length===1 && index>=0){document.getElementById(sections[index])?.scrollIntoView();return}
   const delta=movementKeys[event.key.toLowerCase()]
   if(!delta || window.scrollY>window.innerHeight*.9)return
   event.preventDefault()
   rotation.current.x+=delta[0]
   rotation.current.y=Math.max(-.7,Math.min(.7,rotation.current.y+delta[1]))
  }
  window.addEventListener('keydown',navigate)
  return ()=>window.removeEventListener('keydown',navigate)
 },[select])

 function tick(){
  const ctx=audio.current
  if(!ctx || useFlight.getState().silent || ctx.state!=='running')return
  const osc=ctx.createOscillator(),gain=ctx.createGain()
  osc.type='sine';osc.frequency.value=620
  gain.gain.setValueAtTime(.035,ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.055)
  osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.06)
 }
 async function sound(){
  if(silent){
   try{audio.current??=new AudioContext();await audio.current.resume()}catch{return}
  }
  toggleSound()
  tick()
 }
 function choose(code:CityCode,showBriefing=false){
  rotation.current={x:0,y:0}
  select(code)
  setBriefingOpen(showBriefing)
  tick()
 }
 function bookRoute(){
  setFrom('THR');setTo(city.code==='THR'?'SYZ':city.code);setNotice('')
  setBriefingOpen(false)
  document.getElementById('booking')?.scrollIntoView()
  document.getElementById('booking-date')?.focus({preventScroll:true})
 }
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault()
  const form=new FormData(event.currentTarget)
  if(from===to){setNotice('same');return}
  if(String(form.get('date'))<today){setNotice('dateError');return}
  setNotice('success')
 }

 return <>
  {boot && <div className="boot" aria-label={t.init}>
   <div><span className="brand-mark" aria-hidden="true">╱╱</span><strong>{t.init}</strong><div className="boot-meter"/><button type="button" onClick={()=>setBoot(false)}>{t.skip}</button></div>
  </div>}
  <header className="site-header">
   <a className="wordmark" href="#overview"><span className="brand-mark" aria-hidden="true">╱╱</span><span>{t.name}<small dir="ltr">AIR PARSIAN</small></span></a>
   <nav aria-label={t.navLabel}>{sections.map((id,i)=><a key={id} href={'#'+id}>{t.nav[i]}</a>)}</nav>
   <div className="settings">
    <Control pressed={lite} onClick={()=>setLite(!lite)}>{t.lite}</Control>
    <Control pressed={!silent} onClick={()=>void sound()}>{t.audio}</Control>
    <button className="locale" type="button" onClick={()=>setLanguage(language==='fa'?'en':'fa')}>{t.locale}</button>
   </div>
  </header>
  <main>
   <section className="hero" id="overview">
    <div className="hero-bg" aria-hidden="true"/>
    <div className="hero-top mono"><span><i className="live-dot"/>{t.control}</span><span dir="ltr">THR / UTC+03:30</span></div>
    <div className="hero-copy">
     <p className="eyebrow"><span aria-hidden="true"/> {t.heroLabel}</p>
     <h1>{t.heroA}<span>{t.heroB}</span></h1>
     <p className="hero-description">{t.heroDetails}</p>
     <div className="hero-actions"><a className="button primary" href="#network">{t.explore}<span aria-hidden="true">↗</span></a><a className="button secondary" href="#booking">{t.book}</a></div>
    </div>
    <div className="globe-stage" aria-label={t.globe}>
     <div className="scope" aria-hidden="true"/>
     {webgl ? <Globe lite={lite} reduced={reduced} boot={boot} rotation={rotation} onSelect={code=>choose(code,true)} onTick={tick} onFail={()=>setWebgl(false)}/> : <p className="fallback">{t.fallback}</p>}
     <div className="globe-coords mono" dir="ltr"><span>{city.lat.toFixed(2)}° N</span><span>{city.lon.toFixed(2)}° E</span></div>
    </div>
    <aside className={'flight-panel'+(briefingOpen?' briefing-open':'')} aria-live="polite">
     <div className="panel-label mono">{destination?t.briefing:t.focus}</div>
     <div className="airport-pair mono" dir="ltr"><span>THR</span><span aria-hidden="true">⟶</span><span>{city.code}</span></div>
     <h2>{destinationName}</h2>
     <span className={'chip '+city.status}>{city.code==='THR'?t.hub:routeStatus}</span>
     {destination && <><p>{t.cities[city.code][1]}</p><p>{t.weather} <bdi dir="ltr">{city.temp} °C</bdi> · {t.daily} <bdi>{city.flights}</bdi></p></>}
     <dl className="heads-up">
      <div><dt>{t.altitude}</dt><dd dir="ltr">{city.level.toLocaleString('en-US')} <small>FT</small></dd></div>
      <div><dt>{t.speed}</dt><dd dir="ltr">{city.speed} <small>KM/H</small></dd></div>
      <div><dt>{t.heading}</dt><dd dir="ltr">{String(city.heading).padStart(3,'0')}°</dd></div>
      <div><dt>{t.eta}</dt><dd dir="ltr">{city.minutes} <small>MIN</small></dd></div>
     </dl>
     {destination && <div className="panel-actions"><button className="text-button" onClick={bookRoute}>{t.bookRoute} ↗</button><button aria-label={t.overview} className="text-button" onClick={()=>{setBriefingOpen(false);select(null);rotation.current={x:0,y:0}}}>×</button></div>}
    </aside>
    <div className="hero-bottom">
     <div className="network-stat"><span className="live-dot"/><span>{t.active}</span> <strong className="mono" dir="ltr">07</strong></div>
     <div className="quick-cities" aria-label={t.destinations}>{routes.map(({code})=><button key={code} title={t.cities[code][0]} aria-label={t.cities[code][0]} aria-pressed={code===destination} onClick={()=>choose(code,true)}>{code}</button>)}</div>
     <span className="mono hero-concept">{t.concept}</span>
    </div>
   </section>
   <section className="scene-section" id="network">
    <div className="section-heading">
     <div><p className="eyebrow">{t.active}</p><h2>{t.networkTitle}</h2></div>
     <div className="network-intro"><p>{t.networkCopy}</p><p className="mono network-counts"><bdi>05</bdi> {t.domestic} <bdi>02</bdi> {t.international}</p></div>
    </div>
    <div className="network-grid">
     <div className="route-list" aria-label={t.routeList}>{routes.map((route)=><button className="route" key={route.code} onMouseEnter={tick} onClick={()=>choose(route.code)} aria-pressed={route.code===destination}>
      <span className="mono" dir="ltr">THR <span aria-hidden="true">↗</span> {route.code}</span><strong>{t.cities[route.code][0]}</strong><span className={'chip '+route.status}>{t[route.status]}</span>
     </button>)}</div>
     <div className="briefing" aria-live="polite">
      <p className="eyebrow">{t.briefing}</p><span className="brief-code mono" dir="ltr">{city.code}</span><h3>{destinationName}</h3><p>{t.cities[city.code][1]}</p>
      <dl className="brief-details">
       <div><dt>{t.flightTime}</dt><dd><bdi>{city.minutes}</bdi> {t.minutes}</dd></div>
       <div><dt>{t.daily}</dt><dd><bdi>{city.flights}</bdi></dd></div>
       <div><dt>{t.weather}</dt><dd dir="ltr">{city.temp} °C</dd></div>
      </dl>
      <button className="button primary" type="button" onClick={bookRoute}>{t.bookRoute} ↗</button>
     </div>
    </div>
    <div className="alert"><span aria-hidden="true">!</span><div><strong>{t.alert}</strong><p>{t.alertCopy}</p></div></div>
    <p className="keyboard-guide">{t.keys}</p>
   </section>
   <section className="scene-section cabin-section" id="cabin">
    <div className="section-heading"><div><p className="eyebrow">{t.control}</p><h2>{t.cabinTitle}</h2></div><p>{t.cabinCopy}</p></div>
    <div className="cabin-grid">
     <div className="cabin-model" ref={cabinMount} aria-label={t.cabinLabel}>{webgl && cabinVisible && <Cabin lite={lite} reduced={reduced}/>}</div>
     <div className="cabin-brief">
      <div className="class-buttons">{(['business','economy'] as const).map(value=><button key={value} type="button" aria-pressed={cabinClass===value} onClick={()=>setClass(value)}>{t[value]}</button>)}</div>
      <h3>{t[cabinClass]}</h3><p aria-live="polite">{cabinClass==='economy'?t.economyCopy:t.businessCopy}</p>
     </div>
    </div>
   </section>
   <section className="scene-section booking-section" id="booking">
    <div className="section-heading"><div><p className="eyebrow">{t.demoLabel}</p><h2>{t.bookingTitle}</h2></div><p>{t.bookingCopy}</p></div>
    <form className="booking-form" onSubmit={submit} onChange={()=>setNotice('')}>
     <label>{t.from}<select value={from} onChange={e=>setFrom(e.target.value as CityCode)}>{cities.map(({code})=><option key={code} value={code}>{t.cities[code][0]}</option>)}</select></label>
     <label>{t.to}<select value={to} onChange={e=>setTo(e.target.value as CityCode)}>{cities.map(({code})=><option key={code} value={code}>{t.cities[code][0]}</option>)}</select></label>
     <label>{t.date}<input id="booking-date" name="date" type="date" min={today} required/></label>
     <label>{t.passengers}<select name="passengers">{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label>
     <button className="button primary" type="submit">{t.submit} ↗</button>
    </form>
    {notice && <p className={'notice '+notice} role="status">{t[notice]}</p>}
   </section>
  </main>
  <footer><div><strong>{t.footer}</strong><p>{t.design}</p></div><div><a href="mailto:saharpak3@gmail.com">{t.contact} ↗</a><button className="locale" type="button" onClick={()=>setLanguage(language==='fa'?'en':'fa')}>{t.locale}</button></div></footer>
 </>
}
