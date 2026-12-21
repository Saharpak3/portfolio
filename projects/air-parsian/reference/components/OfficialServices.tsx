import { useAppStore } from '../store/useAppStore';

const official = 'https://www.airparsiana.com';
const services = [
  ['/page/services/fast-track', 'مسیر سریع فرودگاه', 'Fast Track', 'عبور سریع‌تر از مراحل فرودگاهی با خدمات اختصاصی.', 'Expedited airport formalities with dedicated assistance.'],
  ['/page/services/home-check-in', 'پذیرش در محل', 'Home Check-in', 'هماهنگی پذیرش پرواز و دریافت بار پیش از حضور در فرودگاه.', 'Arrange check-in and baggage collection before heading to the airport.'],
  ['/page/services/airport-transfer', 'ترانسفر فرودگاهی', 'Airport Transfer', 'هماهنگی رفت‌وآمد میان فرودگاه و نشانی مسافر.', 'Arrange transport between the airport and your address.'],
  ['/page/services/seat-selection', 'انتخاب صندلی', 'Seat Selection', 'بررسی گزینه‌های انتخاب صندلی پیش از پرواز.', 'Explore seat selection options before departure.'],
];
const links = [
  ['/page/about', 'دربارهٔ پارسیانا', 'About Air Parsiana'],
  ['/page/schedule', 'برنامهٔ پروازها', 'Flight Schedule'],
  ['/page/skyprime', 'باشگاه اسکای پرایم', 'SkyPrime Club'],
  ['/page/rules', 'قوانین سفر', 'Travel Rules'],
  ['/blog', 'خبرها و مجله', 'News and Magazine'],
  ['/page/careers', 'فرصت‌های شغلی', 'Careers'],
  ['/page/contact-us', 'تماس با پارسیانا', 'Contact Air Parsiana'],
];

export function OfficialServices() {
  const fa = useAppStore(state => state.lang) === 'fa';
  return (
    <section className="official-services pe mx-auto max-w-6xl px-6 py-24" aria-labelledby="official-services-title">
      <h2 className="display mb-5 text-3xl font-bold" id="official-services-title">{fa ? 'خدمات سفر پارسیانا' : 'Air Parsiana Travel Services'}</h2>
      <div className="grid gap-x-10 sm:grid-cols-2">
        {services.map(([path, nameFa, nameEn, descFa, descEn]) => (
          <a key={path} className="border-t border-line py-5" href={official + path} target="_blank" rel="noopener">
            <h3 className="mb-1 text-lg font-bold text-primary-glow">{fa ? nameFa : nameEn} <span aria-hidden="true">↗</span></h3>
            <p className="text-dim">{fa ? descFa : descEn}</p>
          </a>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
        {links.map(([path, nameFa, nameEn]) => (
          <a key={path} className="underline decoration-line underline-offset-4 hover:text-primary-glow" href={official + path} target="_blank" rel="noopener">{fa ? nameFa : nameEn}</a>
        ))}
        <a className="font-bold text-primary-glow" href="https://ebooking.airparsiana.com/" target="_blank" rel="noopener">{fa ? 'رزرو در سایت رسمی' : 'Book on the Official Site'} ↗</a>
      </div>
      <p className="mt-8 text-sm text-dim">{fa ? 'بازطراحی مستقل برای پورتفولیو. پروازها و رزرو داخل این نمونه شبیه‌سازی شده‌اند.' : 'Independent portfolio concept. Flights and bookings within this demo are simulated.'}</p>
    </section>
  );
}
