(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))d(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&d(s)}).observe(document,{childList:!0,subtree:!0});function h(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function d(r){if(r.ep)return;r.ep=!0;const o=h(r);fetch(r.href,o)}})();const q="modulepreload",C=function(e,n){return new URL(e,n).href},P={},N=function(n,h,d){let r=Promise.resolve();if(h&&h.length>0){let R=function(i){return Promise.all(i.map(p=>Promise.resolve(p).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const s=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),A=l?.nonce||l?.getAttribute("nonce");r=R(h.map(i=>{if(i=C(i,d),i in P)return;P[i]=!0;const p=i.endsWith(".css"),m=p?'[rel="stylesheet"]':"";if(d)for(let g=s.length-1;g>=0;g--){const v=s[g];if(v.href===i&&(!p||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${i}"]${m}`))return;const u=document.createElement("link");if(u.rel=p?"stylesheet":q,p||(u.as="script"),u.crossOrigin="",u.href=i,A&&u.setAttribute("nonce",A),document.head.appendChild(u),p)return new Promise((g,v)=>{u.addEventListener("load",g),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${i}`)))})}))}function o(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return r.then(s=>{for(const l of s||[])l.status==="rejected"&&o(l.reason);return n().catch(o)})},j=`
<section id="about" class="chapter"><h2>درباره من</h2>
<p>توسعه‌دهندهٔ فرانت‌اند و رابط‌های تعاملی با تمرکز بر <strong>React</strong>، معماری کامپوننت و پیاده‌سازی دقیق تجربه‌های کاربری. در پروژه‌های فول‌استک نیز تجربهٔ کار با <strong>Next.js</strong> و <strong>TypeScript</strong> در فرانت‌اند و <strong>Python</strong> در بک‌اند را دارم. این پورتفولیو با الهام از حرکت دوربین در بازی‌های سه‌بعدی ساخته شده؛ در صحنهٔ <strong>Three.js</strong> مسیر دوربین با اسکرول و زاویهٔ دید با حرکت نشانگر کنترل می‌شود.</p>
</section>
<section id="experience" class="chapter"><h2>سوابق کاری</h2>
<h3><strong>توسعه‌دهندهٔ فرانت‌اند — نیک‌اندیش</strong> <small><em>(ژانویه ۲۰۲۵ تا فوریه ۲۰۲۶)</em></small></h3>
<p>مسئولیت معماری، پیاده‌سازی و نگهداری فرانت‌اند سه محصول را بر عهده داشتم:</p>
<ul class="skills">
<li><strong>فکت‌نگار:</strong> پیاده‌سازی کامل فرانت‌اند با React، احراز هویت و تمدید نشست با Access/Refresh Token، کنترل دسترسی مبتنی بر نقش با Context API و بهینه‌سازی رندر با <code>useMemo</code>؛ همراه با تعریف رفتار رابط برای زمان انتظار، خطای درخواست و تغییر سطح دسترسی.</li>
<li><strong>نیک‌آرا:</strong> تبدیل طرح‌های فیگما به کامپوننت‌های واکنش‌گرا با React و Tailwind CSS و اتصال به سرویس‌های REST با Axios.</li>
<li><strong>سامانهٔ سازمانی:</strong> طراحی فرم‌ساز داینامیک مبتنی بر JSON (فیلدهای وابسته مثل استان/شهر، آپلود فایل و اعتبارسنجی) به‌طوری که افزودن فرم جدید بدون تغییر منطق پایه انجام شود.</li>
</ul>
<h3>طراحی و توسعهٔ مستقل وب</h3>
<p>طراحی رابط، پیاده‌سازی و استقرار وب‌اپلیکیشن‌ها برای مشتریان با استفاده از <strong>Supabase</strong> و <strong>PostgreSQL</strong> در سمت داده، و انتشار روی <strong>Vercel</strong>، سرور مجازی یا هاست اشتراکی متناسب با نیاز پروژه.</p>
<h3>نحوهٔ کار و کیفیت مهندسی</h3>
<ul class="skills">
<li><strong>بهره‌گیری هدفمند از هوش مصنوعی:</strong> استفاده از ابزارهای AI برای بررسی طرح‌های UI، مقایسهٔ گزینه‌ها و عیب‌یابی سریع؛ با بازبینی دستی خروجی بر اساس قرارداد API و معیارهای تحویل (اعتبارسنجی، نمایش خطای فیلد و حفظ داده‌ها هنگام قطع ارتباط).</li>
<li><strong>علایق و افق کاری:</strong> طراحی رابط‌های تعاملی، کاربرد هوش مصنوعی در مهندسی نرم‌افزار و پژوهش بلندمدت در رابط‌های تعاملیِ انسان و ربات.</li>
</ul>
<h3>تحصیلات و زبان</h3>
<ul class="skills">
<li>کارشناسی مهندسی کامپیوتر، دانشگاه آزاد اسلامی واحد تهران غرب — فارغ‌التحصیلی در ۷ ترم با معدل ۱۷٫۸۲ از ۲۰ <em>(اکتبر ۲۰۲۱ تا فوریه ۲۰۲۵)</em></li>
<li>دوره‌های طراحی وب، مجتمع فنی تهران (شعبهٔ نارمک) <em>(۲۰۲۱ و ۲۰۲۲)</em></li>
<li>فارسی (زبان مادری) · انگلیسی (تسلط حرفه‌ای)</li>
</ul>`,w=new URLSearchParams(location.search).get("lang")==="en",t=(e,n)=>w?n:e;document.documentElement.lang=t("fa","en");document.documentElement.dir=t("rtl","ltr");const H={globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",arrow:"M18 6 6 18M6 7v11h11",download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",mail:"M2 5h20v14H2zM2 6l10 8 10-8",git:"M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-1-.9-2c4-.5 6.9-2 6.9-7q0-2-2-4l-.1-3q-2 0-4 1a13 13 0 0 0-6 0Q7 2 5 2L5 5Q3 7 3 9c0 5 3 6.5 7 7q-1 1-1 2",pin:"M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",down:"M12 3v18m-7-7 7 7 7-7",menu:"M3 8h18M3 16h18"},a=e=>`<svg class="${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${H[e]}"/></svg>`,E=t("توسعه‌دهندهٔ فرانت‌اند و وب سه‌بعدی","Frontend Developer · React & 3D Web"),F=t("سحر پاک","Sahar Pak"),k="+989108182616",b="saharpak3@gmail.com",I="https://github.com/Saharpak3",M={home:t("خانه","Home"),work:t("پروژه‌ها","Projects"),about:t("درباره من","About"),experience:t("سوابق کاری","Experience")},B=[["Miad Molaie","miadmolaie.com",t("طراحی سایت آموزش ریاضی برای دسترسی به دوره‌های ویدیویی و کلاس‌ها","Designed a math education website for students to explore video courses and classes")],["Pigchem","pigchem.com",t("طراحی و اجرای وب‌سایت پیگچم","Designed and built the Pigchem website")],["Soraya Bahadori","sorayabahadori.vercel.app",t("طراحی وب‌سایت خانهٔ مد ثریا بهادری · در انتظار تحویل","Fashion house website · Awaiting client handoff")],["Factnegar","factnegar.com",t("توسعهٔ کامل فرانت‌اند با React، مدیریت توکن‌ها، کنترل دسترسی و بهینه‌سازی رندر","Built the React frontend, from token management and role-based access to render optimization")],["Nickara","fnccsm.com",t("تبدیل طرح فیگما به صفحات واکنش‌گرا و اتصال به سرویس‌های وب","Built responsive React and Tailwind interfaces from Figma and integrated REST APIs with Axios")]];document.querySelector("main").innerHTML=`
<div id="world" aria-hidden="true"></div><div class="shade"></div>
<section id="home">
<header>
<a href="#home" aria-label="Sahar Pak" class="logo"><svg viewBox="0 0 68 42"><path d="M36 6H18C6 6 4 20 16 20h7C36 20 31 36 19 36H3M32 39 43 6h10C68 6 62 24 50 24H38"/></svg></a>
<nav>${Object.entries(M).map(([e,n])=>`<a href="#${e}">${n}</a>`).join("")}</nav>
<div class="tools"><a href="?lang=${t("en","fa")}" class="language" dir="ltr">${a("globe")}${t("EN","فا")}</a><a href="#contact" class="pill">${t("تماس با من","Contact me")}${a("arrow")}</a>
<button aria-label="${t("فهرست","Menu")}" aria-expanded="false">${a("menu")}</button></div>
</header>
<div class="hero">
<div class="intro">
<div class="kicker">${E}</div>
<h1>${t("سحر","Sahar")} <span>${t("پاک","Pak")}</span></h1>

<p><strong>${t("طراحی و پیاده‌سازی وب‌سایت‌های اختصاصی، وب‌اپلیکیشن‌ها و تجربه‌های سه‌بعدی تعاملی","Custom websites, web applications and interactive 3D experiences")}</strong><br>${t("شما از ایده‌تان بگویید، من آن را برایتان می‌سازم.","Tell me your idea. I’ll build it and put it in your customers’ hands.")}</p>
<div class="actions"><a class="primary pill" href="#work">${t("مشاهدهٔ پروژه‌ها","View projects")}${a("arrow")}</a>
<a class="resume" href="./Sahar-Pak-${t("FA","EN")}.pdf" download>${a("download")}${t("دانلود رزومه","Download CV")}</a></div>
</div>

</div>
<aside dir="ltr"><div class="readout"><i></i> SCENE <strong>01</strong> / 05</div><div class="meter"></div></aside>
<div class="bar">
<div>${a("pin")}${t("تهران، ایران","Tehran, Iran")}<time dir="ltr"></time></div>
<a href="#work" class="scroll" aria-label="${M.work}">${a("down")}${t("مشاهدهٔ پروژه‌ها","Scroll to explore")}</a>
<div dir="ltr"><button class="sound" aria-pressed="false">${t("♪ موسیقی مطالعه","♪ Study music")}</button><a href="${I}" aria-label="GitHub">${a("git")}</a><a href="mailto:${b}" aria-label="Email">${a("mail")}</a></div>
</div>
</section>
<div class="cv">${F} <small>${E}</small><p dir="ltr">${k} · ${b} · github.com/Saharpak3 · Tehran, Iran</p></div>
<section id="work" class="chapter"><h2>${t("پروژه‌های منتخب","Selected projects")}</h2>
${B.map(([e,n,h],d)=>`<article><small>${String(d+1).padStart(2,"0").toLocaleString().replace(/\d/g,r=>w?r:"۰۱۲۳۴۵۶۷۸۹"[r])}</small><h3>${w?e:["میعاد مولایی","پیگچم","ثریا بهادری","فکت‌نگار","نیک‌آرا"][d]}</h3><p>${h}</p>${n?`<a href="https://${n}" target="_blank" rel="noopener" aria-label="${e}"><bdi>${n}</bdi>${a("arrow")}</a>`:""}</article>`).join("")}
</section>
${w?`<section id="about" class="chapter"><h2>About</h2>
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
`:j}
<h3>${t("مهارت‌ها و ابزارها","Skills & tools")}</h3>
<p class="tool-list" dir="ltr"><b>React</b> · <b>Next.js</b> · <b>TypeScript</b> · <b>Three.js</b> · JavaScript · HTML · CSS · Tailwind CSS · Bootstrap · Sass · MUI · Axios · Git · Figma · Postman · Supabase · PostgreSQL · Vercel</p>

</section>
<footer id="contact"><h2>${t("ارتباط و همکاری","Let’s talk")}</h2><p>${t("برای پیشنهاد همکاری یا بررسی یک پروژهٔ طراحی و توسعهٔ وب، می‌توانید از طریق ایمیل یا تلفن با من در ارتباط باشید.","Have a project in mind, an opening on your team or a question about my work? Send me a note.")}</p><a href="tel:${k}" dir="ltr">${k}</a><a href="mailto:${b}">${b} ${a("arrow")}</a><a href="${I}">GitHub ${a("arrow")}</a></footer>`;const S=document.querySelector("header button");document.querySelector("header").onclick=e=>{const n=e.target.closest("button")&&S.getAttribute("aria-expanded")==="false";S.setAttribute("aria-expanded",!!n),document.querySelector("nav").classList.toggle("open",!!n)};function x(){document.querySelector("time").textContent=new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Tehran"})}x();setInterval(x,1e4);const y=[...document.querySelectorAll("section,footer")],D=[...document.querySelectorAll("nav a")],O=document.querySelector(".meter"),Q=document.querySelector(".readout strong");let f=0;function L(){f=y.findLastIndex(e=>e.getBoundingClientRect().top<=innerHeight*.48),D.forEach((e,n)=>e.classList.toggle("active",n===f)),Q.textContent="0"+(f+1),O.style.setProperty("--progress",scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+"%"),document.body.classList.toggle("travel",scrollY>innerHeight*.4)}window.addEventListener("scroll",L,{passive:!0});L();window.addEventListener("keydown",e=>{if(e.altKey||e.metaKey||e.ctrlKey||(e.key==="Escape"&&S.getAttribute("aria-expanded")==="true"&&S.click(),!["ArrowDown","ArrowUp"].includes(e.key)))return;const n=f+(e.key==="ArrowDown"?1:-1);y[n]&&y[f].offsetHeight<=innerHeight+8&&(e.preventDefault(),y[n].scrollIntoView())});const $=document.querySelector(".sound"),c=new Audio;c.preload="none";c.src="./study-piano.wav";c.loop=!0;c.volume=.42;function T(){const e=!c.paused;$.setAttribute("aria-pressed",String(e)),$.textContent=e?t("Ⅱ توقف موسیقی","Ⅱ Pause music"):t("♪ موسیقی مطالعه","♪ Study music")}c.addEventListener("play",T);c.addEventListener("pause",T);$.onclick=async()=>{if(!c.paused){c.pause();return}try{await c.play()}catch{$.textContent=t("تلاش دوباره","Retry music")}};N(async()=>{const{default:e}=await import("./scene-DEuer-au.js");return{default:e}},[],import.meta.url).then(({default:e})=>e(document.querySelector("#world")));
