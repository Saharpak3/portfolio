import ProfileFa from './ProfileFa'
import ProfileEn from './ProfileEn'
export default function PortfolioContent({en,base}){
 const t=(fa,eng)=>en?eng:fa
const paths={
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
 arrow:'M6 18 18 6M7 6h11v11',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 mail:'M2 5h20v14H2zM2 6l10 8 10-8',
 git:'M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-1-.9-2c4-.5 6.9-2 6.9-7q0-2-2-4l-.1-3q-2 0-4 1a13 13 0 0 0-6 0Q7 2 5 2L5 5Q3 7 3 9c0 5 3 6.5 7 7q-1 1-1 2',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 down:'M12 3v18m-7-7 7 7 7-7',
 menu:'M3 8h18M3 16h18'
}
const icon=k=><svg className={k} viewBox="0 0 24 24" aria-hidden="true"><path d={paths[k]}/></svg>
const role=t('توسعه‌دهندهٔ فرانت‌اند و وب سه‌بعدی','Frontend Developer · React & 3D Web')
const name=t('سحر پاک','Sahar Pak')
const phone='+989108182616'
const mail='saharpak3@gmail.com',git='https://github.com/Saharpak3'
const menu={home:t('خانه','Home'),work:t('پروژه‌ها','Projects'),about:t('درباره من','About'),experience:t('سوابق کاری','Experience')}
const projects=[
 ['Miad Molaie','miadmolaie.com',t('طراحی سایت آموزش ریاضی برای دسترسی به دوره‌های ویدیویی و کلاس‌ها','Designed a math education website for students to explore video courses and classes')],
 ['Pigchem','pigchem.com',t('طراحی و اجرای وب‌سایت پیگچم','Designed and built the Pigchem website')],
 ['Soraya Bahadori','sorayabahadori.vercel.app',t('طراحی و پیاده‌سازی وب‌سایت خانهٔ مد ثریا بهادری','Designed and built the website for the Soraya Bahadori fashion house')],
 ['Factnegar (Fact-Checking & News Platform)',null,t('پیاده‌سازی فرانت‌اند سامانهٔ خبری با سطوح دسترسی چندلایه شامل کاربر مهمان، کاربر احراز هویت‌شده، ناشر و سردبیر برای بررسی شایعات، راستی‌آزمایی صحت اخبار و مدیریت انتشار.','Built the frontend for a news and verification system with role-aware workflows across public visitors, authenticated users, publishers, and editors for reviewing rumors, verifying claims, and publishing.')],
 ['Nickara (Election Platform)',null,t('طراحی و پیاده‌سازی کامل فرانت‌اند یک پلتفرم انتخاباتی با چهار نقش (رأی‌دهنده، کاندید، مدیریت و ناظر). پیاده‌سازی جریان‌های سهمیه‌بندی مجامع بر اساس شهر، جنسیت یا گروه‌هایی مثل هیئت‌علمی، انتخابات استانی، محدودیت حداقل و حداکثر رأی (کلی و گروهی)، بازه‌های زمانی رأی‌گیری، ارسال رزومه و اصلاح آن با چت لحظه‌ای مبتنی بر WebSocket، و نمایش نتایج با سطوح دسترسی قابل‌تنظیم (زنده برای ناظر، عمومی یا محدود به مدیریت و ناظر پس از پایان).','Designed and implemented the full frontend for a four-role election system (voter, candidate, admin, observer). Built flows for assembly quotas by city, gender, or cohorts such as faculty, provincial elections, min/max vote rules (overall and per group), voting windows, WebSocket-based candidate resume review and revision messaging, and configurable result visibility (live for observers, public, or restricted to admin and observers after close).')]
]
return <>
<header>
<a href="#home" aria-label="Sahar Pak" className="logo"><svg viewBox="0 0 68 42"><path d="M36 6H18C6 6 4 20 16 20h7C36 20 31 36 19 36H3M32 39 43 6h10C68 6 62 24 50 24H38"/></svg></a>
<nav>{Object.entries(menu).map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</nav>
<div className="tools"><a href={`${base}/${en ? '' : 'en/'}`} className="language" dir="ltr">{icon('globe')}{t('EN','فا')}</a><a href="#contact" className="pill">{t('تماس با من','Contact me')}{icon('arrow')}</a>
<button aria-label={`${t('فهرست','Menu')}`} aria-expanded="false">{icon('menu')}</button></div>
</header>
<div className="chapter-slot"><section id="home">
<div className="hero">
<div className="intro">
<div className="kicker">{role}</div>
<h1>{t("سحر","Sahar")} <span>{t("پاک","Pak")}</span></h1>

<p><strong>{t('طراحی و پیاده‌سازی وب‌سایت‌های اختصاصی، وب‌اپلیکیشن‌ها و تجربه‌های سه‌بعدی تعاملی','Custom websites, web applications and interactive 3D experiences')}</strong>{en && <><br/>From initial concept to a working product in the browser.</>}</p>
<div className="actions"><a className="primary pill" href="#work">{t('مشاهدهٔ پروژه‌ها','View projects')}{icon('arrow')}</a>
<a className="resume" href={`${base}/Sahar-Pak-${t('FA','EN')}.pdf`} download>{icon('download')}{t('دانلود رزومه','Download CV')}</a></div>
</div>
<div className="hero-art" aria-hidden="true"><div id="world"></div></div>
</div>
</section></div>
<aside dir="ltr"><div className="readout"><i></i> SCENE <strong>01</strong> / 05</div><div className="meter"></div></aside>
<div className="bar">
<div>{icon('pin')}{t('تهران، ایران','Tehran, Iran')}<time dir="ltr"></time></div>
<a href="#work" className="scroll" aria-label={`${menu.work}`}>{icon('down')}{t('مشاهدهٔ پروژه‌ها','Scroll to explore')}</a>
<div dir="ltr"><button className="sound" aria-pressed="false">{t('موسیقی','Music')}</button><a href={`${git}`} aria-label="GitHub">{icon('git')}</a><a href={`mailto:${mail}`} aria-label="Email">{icon('mail')}</a></div>
</div>
<div className="cv">{name} <small>{role}</small><p dir="ltr">{phone} · {mail} · github.com/Saharpak3 · Tehran, Iran</p></div>
<div className="chapter-slot"><section id="work" className="chapter"><h2>{t('پروژه‌های منتخب','Selected projects')}</h2>
<div className="project-gallery">
<article className="featured-project">
 <div className="project-visual"><img src={`${base}/velaryn-study.webp`} alt="" loading="lazy" decoding="async" /></div>
 <div className="project-feature-copy">
 <h3>{t('وِلارین','Velaryn Airways')}</h3>
 <p>{t('مرکز کنترل پرواز با Next.js و Three.js، شامل کرهٔ زمین با بافت ماهواره‌ای، مسیرهای متحرک، کابین قابل‌چرخش و رزرو آزمایشی','An interactive flight control center built with Next.js and Three.js, with satellite Earth textures, animated routes, a draggable 3D cabin and demo booking')}</p>
 <a href="https://saharpak3.github.io/portfolio/velaryn/" target="_blank" rel="noopener" aria-label={t('باز کردن پروژهٔ وِلارین','Open the Velaryn Airways project')}>{t('باز کردن پروژه','Open project')}{icon('arrow')}</a>
 </div>
</article>
{projects.map(([title,url,details],i)=><article key={title}>
 <h3>{en?title:["میعاد مولایی","پیگچم","ثریا بهادری","فکت‌نگار (سامانهٔ راستی‌آزمایی و انتشار خبر)","نیک‌آرا (سامانهٔ جامع انتخابات)"][i]}</h3>
 {url ? <p>{details}</p> : <details><summary>{t('جزئیات پروژه','Project details')}</summary><p>{details}</p></details>}
 {url ? <a href={"https://"+url} target="_blank" rel="noopener" aria-label={title}><bdi>{url}</bdi>{icon('arrow')}</a> :
 <small className="mt-auto pt-3">{t('محصول سازمانی · بدون دسترسی عمومی','Internal product · No public access')}</small>}
 </article>)}
</div>
<a className="next-chapter" href="#about">{t('دربارهٔ من','About me')}{icon('arrow')}</a>
</section></div>
{en?<ProfileEn/>:<ProfileFa/>}
<div className="chapter-slot"><footer id="contact">
 <h2>{t('ارتباط و همکاری','Let’s talk')}</h2>
 <p>{t('برای پیشنهاد همکاری یا بررسی یک پروژهٔ طراحی و توسعهٔ وب، می‌توانید از طریق ایمیل یا تلگرام با من در ارتباط باشید.','Have a project in mind, an opening on your team or a question about my work? Send me a note.')}</p>
 <a href={`tel:${phone}`} dir="ltr">{phone}</a>
 <a href={`mailto:${mail}`}>{mail}{icon('arrow')}</a>
 <a href={git}>GitHub{icon('arrow')}</a>
</footer></div>
</>
}


