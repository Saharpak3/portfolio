import { profileFa } from './profile-fa.js'
import '@fontsource/lalezar/arabic-400.css'
import '@fontsource/vazirmatn/arabic-400.css'
import '@fontsource/vazirmatn/arabic-700.css'
import '@fontsource/vazirmatn/arabic-900.css'

const en=new URLSearchParams(location.search).get('lang')==='en'
const t=(fa,eng)=>en?eng:fa
document.documentElement.lang=t('fa','en')
document.documentElement.dir=t('rtl','ltr')
const paths={
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
 arrow:'M18 6 6 18M6 7v11h11',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 mail:'M2 5h20v14H2zM2 6l10 8 10-8',
 git:'M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-1-.9-2c4-.5 6.9-2 6.9-7q0-2-2-4l-.1-3q-2 0-4 1a13 13 0 0 0-6 0Q7 2 5 2L5 5Q3 7 3 9c0 5 3 6.5 7 7q-1 1-1 2',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 down:'M12 3v18m-7-7 7 7 7-7',
 menu:'M3 8h18M3 16h18'
}
const icon=k=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const role=t('توسعه‌دهندهٔ فرانت‌اند و وب سه‌بعدی','Frontend Developer · React & 3D Web')
const name=t('سحر پاک','Sahar Pak')
const phone='+989108182616'
const mail='saharpak3@gmail.com',git='https://github.com/Saharpak3'
const menu={home:t('خانه','Home'),work:t('پروژه‌ها','Projects'),about:t('درباره من','About'),experience:t('سوابق کاری','Experience')}
const projects=[
 ['Miad Molaie','miadmolaie.com',t('طراحی سایت آموزش ریاضی برای دسترسی به دوره‌های ویدیویی و کلاس‌ها','Designed a math education website for students to explore video courses and classes')],
 ['Pigchem','pigchem.com',t('طراحی و اجرای وب‌سایت پیگچم','Designed and built the Pigchem website')],
 ['Soraya Bahadori','sorayabahadori.vercel.app',t('طراحی وب‌سایت خانهٔ مد ثریا بهادری · در انتظار تحویل','Fashion house website · Awaiting client handoff')],
 ['Factnegar','factnegar.com',t('توسعهٔ کامل فرانت‌اند با React، مدیریت توکن‌ها، کنترل دسترسی و بهینه‌سازی رندر','Built the React frontend, from token management and role-based access to render optimization')],
 ['Nickara','fnccsm.com',t('تبدیل طرح فیگما به صفحات واکنش‌گرا و اتصال به سرویس‌های وب','Built responsive React and Tailwind interfaces from Figma and integrated REST APIs with Axios')]
]
document.querySelector('main').innerHTML=`
<div id="world" aria-hidden="true"></div><div class="shade"></div>
<section id="home">
<header>
<a href="#home" aria-label="Sahar Pak" class="logo"><svg viewBox="0 0 68 42"><path d="M36 6H18C6 6 4 20 16 20h7C36 20 31 36 19 36H3M32 39 43 6h10C68 6 62 24 50 24H38"/></svg></a>
<nav>${Object.entries(menu).map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
<div class="tools"><a href="?lang=${t('en','fa')}" class="language" dir="ltr">${icon('globe')}${t('EN','فا')}</a><a href="#contact" class="pill">${t('تماس با من','Contact me')}${icon('arrow')}</a>
<button aria-label="${t('فهرست','Menu')}" aria-expanded="false">${icon('menu')}</button></div>
</header>
<div class="hero">
<div class="intro">
<div class="kicker">${role}</div>
<h1>${t("سحر","Sahar")} <span>${t("پاک","Pak")}</span></h1>

<p><strong>${t('طراحی و پیاده‌سازی وب‌سایت‌های اختصاصی، وب‌اپلیکیشن‌ها و تجربه‌های سه‌بعدی تعاملی','Custom websites, web applications and interactive 3D experiences')}</strong><br>${t('شما از ایده‌تان بگویید، من آن را برایتان می‌سازم.','Tell me your idea. I’ll build it and put it in your customers’ hands.')}</p>
<div class="actions"><a class="primary pill" href="#work">${t('مشاهدهٔ پروژه‌ها','View projects')}${icon('arrow')}</a>
<a class="resume" href="./Sahar-Pak-${t('FA','EN')}.pdf" download>${icon('download')}${t('دانلود رزومه','Download CV')}</a></div>
</div>

</div>
<aside dir="ltr"><div class="readout"><i></i> SCENE <strong>01</strong> / 05</div><div class="meter"></div></aside>
<div class="bar">
<div>${icon('pin')}${t('تهران، ایران','Tehran, Iran')}<time dir="ltr"></time></div>
<a href="#work" class="scroll" aria-label="${menu.work}">${icon('down')}${t('مشاهدهٔ پروژه‌ها','Scroll to explore')}</a>
<div dir="ltr"><button class="sound" aria-pressed="false">${t('♪ موسیقی مطالعه','♪ Study music')}</button><a href="${git}" aria-label="GitHub">${icon('git')}</a><a href="mailto:${mail}" aria-label="Email">${icon('mail')}</a></div>
</div>
</section>
<div class="cv">${name} <small>${role}</small><p dir="ltr">${phone} · ${mail} · github.com/Saharpak3 · Tehran, Iran</p></div>
<section id="work" class="chapter"><h2>${t('پروژه‌های منتخب','Selected projects')}</h2>
${projects.map(([title,url,details],i)=>`<article><small>${String(i+1).padStart(2,"0").toLocaleString().replace(/\d/g,d=>en?d:"۰۱۲۳۴۵۶۷۸۹"[d])}</small><h3>${en?title:["میعاد مولایی","پیگچم","ثریا بهادری","فکت‌نگار","نیک‌آرا"][i]}</h3><p>${details}</p>${url?`<a href="https://${url}" target="_blank" rel="noopener" aria-label="${title}"><bdi>${url}</bdi>${icon('arrow')}</a>`:''}</article>`).join('')}
</section>
${en ? `<section id="about" class="chapter"><h2>About</h2>
<p>I specialize in React frontend development, component architecture and interactive interfaces. My full-stack work includes Next.js and TypeScript on the frontend and Python on the backend.</p>
<p class="story">This portfolio takes its cue from camera movement in games. In the Three.js scene, scrolling moves the camera and the pointer shifts the viewing angle.</p></section>
<section id="experience" class="chapter"><h2>Experience</h2>
<h3>Nick Andish · Frontend Developer</h3>
<small>January 2025 – February 2026</small>
<p>I owned frontend architecture, implementation and maintenance across three products at Nick Andish.</p>
<ul class="skills">
<li><strong>Factnegar</strong> — Built the entire React frontend, with access and refresh tokens, role-based views backed by the Context API, and useMemo to avoid repeated computations during rendering. Handled loading, request failures and permission changes throughout the UI.</li>
<li><strong>Nickara</strong> — Built reusable, responsive components from Figma designs with React and Tailwind CSS, and connected the interface to REST APIs with Axios.</li>
<li><strong>Internal business platform</strong> — Added dependent fields such as province and city, file uploads and validation. New create and edit forms reused the same renderer by specifying fields, rules and API endpoints in JSON.</li>
</ul>
<h3>Independent web development</h3>
<p>I design and build websites and web applications for clients. My work includes backend services with Supabase and data storage with PostgreSQL. Deployment varies by project. I’ve shipped sites on Vercel, on virtual private servers and through web hosting providers.</p>

<h3>Engineering practice</h3>
<div class="practice">
<div><h4>AI-assisted development</h4><p>I use AI tools to explore interface designs, compare implementation options and debug code.</p></div>
<div><h4>Review and release</h4><p>I review code against API contracts. For forms, I check validation, field-level errors and whether a failed request preserves user input.</p></div>
<div><h4>Professional interests</h4><p>My interests include interactive interfaces and AI in software development. Longer term, I am interested in human–robot interaction.</p></div>
</div>
<h3>Education & languages</h3>
<p>BSc in Computer Engineering, Islamic Azad University, West Tehran. Graduated in seven semesters with a GPA of 17.82/20.</p>

<small>October 2021 – February 2025</small>
<p>Web design courses at Tehran Institute of Technology, Narmak · 2021–2022<br>Persian · Native | English · Professional working proficiency</p>
` : profileFa}
<h3>${t('مهارت‌ها و ابزارها','Skills & tools')}</h3>
<p class="tool-list" dir="ltr"><b>React</b> · <b>Next.js</b> · <b>TypeScript</b> · <b>Three.js</b> · JavaScript · HTML · CSS · Tailwind CSS · Bootstrap · Sass · MUI · Axios · Git · Figma · Postman · Supabase · PostgreSQL · Vercel</p>

</section>
<footer id="contact"><h2>${t('ارتباط و همکاری','Let’s talk')}</h2><p>${t('برای پیشنهاد همکاری یا بررسی یک پروژهٔ طراحی و توسعهٔ وب، می‌توانید از طریق ایمیل یا تلفن با من در ارتباط باشید.','Have a project in mind, an opening on your team or a question about my work? Send me a note.')}</p><a href="tel:${phone}" dir="ltr">${phone}</a><a href="mailto:${mail}">${mail} ${icon('arrow')}</a><a href="${git}">GitHub ${icon('arrow')}</a></footer>`
const button=document.querySelector('header button')
document.querySelector('header').onclick=e=>{
 const open=e.target.closest('button')&&button.getAttribute('aria-expanded')==='false'
 button.setAttribute('aria-expanded',!!open)
 document.querySelector('nav').classList.toggle('open',!!open)
}
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tehran'})}
clock()
setInterval(clock,10000)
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
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true')button.click()
 if(!['ArrowDown','ArrowUp'].includes(e.key))return
 const next=current+(e.key==='ArrowDown'?1:-1)
 if(chapters[next]&&chapters[current].offsetHeight<=innerHeight+8){
 e.preventDefault()
 chapters[next].scrollIntoView()
 }
})
const sound=document.querySelector('.sound')
const music=new Audio()
music.preload='none'
music.src='./study-piano.wav'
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
import('./scene.ts').then(({default:scene})=>scene(document.querySelector('#world')))

















