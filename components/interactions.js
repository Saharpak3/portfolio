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
const chapters=[...document.querySelectorAll('section,footer')]
const links=[...document.querySelectorAll('nav a')]
const meter=document.querySelector('.meter')
const count=document.querySelector('.readout strong')
let current=0
function track(){
 current=chapters.findLastIndex(el=>el.getBoundingClientRect().top<=innerHeight*.48)
 links.forEach((a,i)=>a.classList.toggle('active',i===current))
 count.textContent='0'+(current+1)
 meter.style.setProperty('--progress',(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%')
 document.body.classList.toggle('travel',scrollY>innerHeight*.4)
}
window.addEventListener('scroll',track,{passive:true})
track()
function onKey(e){
 if(e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true')button.click()
 if(!['ArrowDown','ArrowUp'].includes(e.key))return
 const next=current+(e.key==='ArrowDown'?1:-1)
 if(chapters[next]&&chapters[current].offsetHeight<=innerHeight+8){
 e.preventDefault()
 chapters[next].scrollIntoView()
 }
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
 sound.textContent=playing?t('Ⅱ توقف موسیقی','Ⅱ Pause music'):t('♪ موسیقی مطالعه','♪ Study music')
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
 window.removeEventListener('scroll',track)
 window.removeEventListener('keydown',onKey)
 observer.disconnect()
 music.pause()
 sound.onclick=null
 document.querySelector('header').onclick=null
}
}


