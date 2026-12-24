export function activatePortfolio(en,base){
const t=(fa,eng)=>en?eng:fa
const button=document.querySelector('header button')
document.querySelector('header').onclick=e=>{
 const open=e.target.closest('button')&&button.getAttribute('aria-expanded')==='false'
 button.setAttribute('aria-expanded',!!open)
 document.querySelector('nav').classList.toggle('open',!!open)
}
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tehran'})}
clock()
const timer=setInterval(clock,10000)
const main=document.querySelector('main')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const narrow=matchMedia('(max-width: 760px)')
const slots=[...main.querySelectorAll('.chapter-slot')]
const chapters=slots.map(slot=>slot.firstElementChild)
const links=[...document.querySelectorAll('nav a')]
const meter=document.querySelector('.meter')
const count=document.querySelector('.readout strong')
let current=0
let frame=0
let tail=1
const clamp=n=>Math.min(1,Math.max(0,n))
function measure(){
 main.classList.toggle('chapter-motion',!motion.matches&&!narrow.matches)
 tail=parseFloat(getComputedStyle(slots[0],'::after').height)||1
 chapters.forEach(panel=>panel.style.setProperty('--chapter-top',Math.min(0,innerHeight-panel.offsetHeight)+'px'))
 scheduleTrack()
}
function track(){
 frame=0
 const tops=slots.map(slot=>slot.getBoundingClientRect().top)
 const staged=!motion.matches&&!narrow.matches
 const settled=Math.max(0,tops.findLastIndex(top=>top<=(staged?1:innerHeight*.48)))
 current=settled
 if(staged){
   const remaining=(tops[settled+1]??Infinity)/tail
   const outgoing=clamp((remaining-.50)/.35)
   const incoming=clamp((.50-remaining)/.50)
   if(incoming>outgoing)current=settled+1
   chapters.forEach((panel,index)=>{
     const alpha=index===settled?outgoing:index===settled+1?incoming:0
     panel.style.setProperty('--chapter-alpha',alpha)
     panel.style.setProperty('--chapter-scale',index===settled+1 ? .94+incoming*.06 : 1)
     panel.classList.toggle('chapter-hidden',alpha===0)
   })
 }
 links.forEach(a=>a.classList.toggle('active',a.hash==='#'+chapters[current].id))
 count.textContent='0'+(current+1)
 meter.style.setProperty('--progress',(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%')
 document.body.classList.toggle('travel',current!==0||scrollY>innerHeight*.4)
}
function scheduleTrack(){if(!frame)frame=requestAnimationFrame(track)}
function goTo(hash,behavior){
 const index=chapters.findIndex(panel=>'#'+panel.id===hash)
 if(index<0)return false
 scrollTo({top:scrollY+slots[index].getBoundingClientRect().top,behavior})
 return true
}
function onAnchor(e){
 const anchor=e.target.closest('a[href^="#"]')
 if(!anchor||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return
 if(!goTo(anchor.hash,motion.matches?'instant':'smooth'))return
 e.preventDefault()
 if(location.hash!==anchor.hash)history.pushState(null,'',anchor.hash)
}
function onHash(){goTo(location.hash,'instant')}
const sizes=new ResizeObserver(measure)
chapters.forEach(panel=>sizes.observe(panel))
window.addEventListener('resize',measure)
window.addEventListener('scroll',scheduleTrack,{passive:true})
window.addEventListener('hashchange',onHash)
motion.addEventListener('change',measure)
main.addEventListener('click',onAnchor)
measure()
if(location.hash)onHash()
function onKey(e){
 if(e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true')button.click()
}
window.addEventListener('keydown',onKey)
const sound=document.querySelector('.sound')
const music=new Audio()
music.preload='none'
music.src=base+'/study-piano.wav'
music.loop=true
music.volume=.42
function updateMusicButton(){
 const playing=!music.paused
 sound.setAttribute('aria-pressed',String(playing))
 sound.textContent=playing?t('Ⅱ توقف موسیقی','Ⅱ Pause music'):t('موسیقی','Music')
}
music.addEventListener('play',updateMusicButton)
music.addEventListener('pause',updateMusicButton)
sound.onclick=async()=>{
 if(!music.paused){music.pause();return}
 try{await music.play()}catch{sound.textContent=t('تلاش دوباره','Retry music')}
}

const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('in-view',entry.isIntersecting)
},{rootMargin:'-8% 0px -12% 0px'})
document.querySelectorAll('.resume-row').forEach(row=>observer.observe(row))
let disposed=false,stopScene
import('../scene.ts').then(({default:scene})=>{
 if(!disposed)stopScene=scene(document.querySelector('#world'))
})
return ()=>{
 disposed=true
 stopScene?.()
 clearInterval(timer)
 cancelAnimationFrame(frame)
 sizes.disconnect()
 window.removeEventListener('resize',measure)
 window.removeEventListener('scroll',scheduleTrack)
 window.removeEventListener('hashchange',onHash)
 motion.removeEventListener('change',measure)
 main.removeEventListener('click',onAnchor)
 window.removeEventListener('keydown',onKey)
 observer.disconnect()
 music.pause()
 sound.onclick=null
 document.querySelector('header').onclick=null
}
}


