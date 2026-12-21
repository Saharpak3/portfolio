import type { Metadata } from 'next'
import '@fontsource/vazirmatn/arabic-400.css'
import '@fontsource/vazirmatn/arabic-700.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import 'lenis/dist/lenis.css'
import './globals.css'

export const metadata: Metadata={
 title:'Air Parsian | مرکز کنترل پرواز',
 description:'An interactive, bilingual flight control center. An Air Parsian portfolio concept with simulated data.',
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="fa" dir="rtl" suppressHydrationWarning><body>{children}</body></html>
}
