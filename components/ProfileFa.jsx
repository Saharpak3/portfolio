import ResumeRow from './ResumeRow'
export default function ProfileFa(){return <>
<div className="chapter-slot"><section id="about" className="chapter"><h2>درباره من</h2>
<p>توسعه‌دهندهٔ فرانت‌اند و رابط‌های تعاملی با تمرکز بر <strong>React</strong>، معماری کامپوننت و پیاده‌سازی دقیق تجربه‌های کاربری؛ همراه با تجربهٔ کار در پروژه‌های فول‌استک با <strong>Next.js</strong> و <strong>TypeScript</strong> در فرانت‌اند و <strong>Python</strong> در سمت سرور. این پورتفولیو با الهام از حرکت دوربین در بازی‌های سه‌بعدی ساخته شده؛ در صحنهٔ <strong>Three.js</strong> مسیر دوربین با اسکرول و زاویهٔ دید با حرکت نشانگر کنترل می‌شود.</p>
</section></div>
<div className="chapter-slot"><section id="experience" className="chapter"><h2>سوابق کاری</h2>
<ResumeRow title={<> <strong>توسعه‌دهندهٔ فرانت‌اند — نیک‌اندیش</strong> <small><em>(ژانویه ۲۰۲۵ تا فوریه ۲۰۲۶)</em></small> </>}>
<p>مسئولیت معماری، پیاده‌سازی و نگهداری فرانت‌اند سه محصول را بر عهده داشتم:</p>
<ul className="skills">
<li><strong>فکت‌نگار:</strong> پیاده‌سازی کامل فرانت‌اند با React، احراز هویت و تمدید نشست با Access/Refresh Token، کنترل دسترسی مبتنی بر نقش با Context API و بهینه‌سازی رندر با <code>useMemo</code>؛ همراه با تعریف رفتار رابط برای زمان انتظار، خطای درخواست و تغییر سطح دسترسی.</li>
<li><strong>نیک‌آرا:</strong> تبدیل طرح‌های فیگما به کامپوننت‌های واکنش‌گرا با React و Tailwind CSS و اتصال به سرویس‌های REST با Axios.</li>
<li><strong>سامانهٔ سازمانی:</strong> طراحی فرم‌ساز داینامیک مبتنی بر JSON (فیلدهای وابسته مثل استان/شهر، آپلود فایل و اعتبارسنجی) به‌طوری که افزودن فرم جدید بدون تغییر منطق پایه انجام شود.</li>
</ul>
</ResumeRow>

<ResumeRow title={<> طراحی و توسعهٔ مستقل وب </>}>
<p>طراحی رابط، پیاده‌سازی و استقرار وب‌اپلیکیشن‌ها برای مشتریان با استفاده از <strong>Supabase</strong> و <strong>PostgreSQL</strong> در سمت داده، و انتشار روی <strong>Vercel</strong>، سرور مجازی یا هاست اشتراکی متناسب با نیاز پروژه.</p>
</ResumeRow>

<ResumeRow title={<> نحوهٔ کار و کیفیت مهندسی </>}>
<div className="practice">
<div><h4>توسعه با کمک هوش مصنوعی</h4><p>بهره‌گیری از ابزارهای هوش مصنوعی برای ارزیابی طرح‌های رابط، مقایسهٔ رویکردهای پیاده‌سازی و عیب‌یابی.</p></div>
<div><h4>بازبینی و آماده‌سازی برای انتشار</h4><p>راستی‌آزمایی کد نسبت به قرارداد API و پایش پیش از انتشار شامل اعتبارسنجی فرم، نمایش خطای سطح فیلد و پایداری ورودی در زمان خطا یا قطعی شبکه.</p></div>
<div><h4>علایق حرفه‌ای</h4><p>طراحی رابط‌های تعاملی، کاربرد هوش مصنوعی در مهندسی نرم‌افزار و در بلندمدت، طراحی تعامل انسان و ربات.</p></div>
</div>
</ResumeRow>

<ResumeRow title={<> تحصیلات و زبان </>}>
<ul className="skills">
<li>کارشناسی مهندسی کامپیوتر، دانشگاه آزاد اسلامی واحد تهران غرب — فارغ‌التحصیلی در ۷ ترم با معدل ۱۷٫۸۲ از ۲۰ <em>(اکتبر ۲۰۲۱ تا فوریه ۲۰۲۵)</em></li>
<li>دوره‌های طراحی وب، مجتمع فنی تهران (شعبهٔ نارمک) <em>(۲۰۲۱ و ۲۰۲۲)</em></li>
<li>فارسی (زبان مادری) · انگلیسی (تسلط حرفه‌ای)</li>
</ul>
</ResumeRow>

<ResumeRow title={<> مهارت‌ها و ابزارها </>}>
<p className="tool-list" dir="ltr"><b>React</b> · <b>Next.js</b> · <b>TypeScript</b> · <b>Three.js</b> · JavaScript · HTML · CSS · Tailwind CSS · Bootstrap · Sass · MUI · Axios · Git · Figma · Postman · Supabase · PostgreSQL · Vercel</p>
</ResumeRow>
</section></div>
</>}
