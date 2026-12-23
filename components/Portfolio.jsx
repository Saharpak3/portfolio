import Head from 'next/head'
import dynamic from 'next/dynamic'

const Board=dynamic(()=>import('./detective/App'),{ssr:false})
const base=process.env.NEXT_PUBLIC_PORTFOLIO_BASE || ''
export function Portfolio({english=false}){
 const lang=english?'en':'fa'
 return <>
  <Head>
   <title>{english?'Sahar Pak | Detective Board Portfolio':'سحر پاک | پورتفولیوی کارآگاهی'}</title>
   <meta name="description" content={english?'Explore Sahar Pak’s projects and experience on an interactive evidence board.':'پروژه‌ها و سوابق سحر پاک روی یک تابلوی کارآگاهی تعاملی.'}/>
   <link rel="icon" type="image/svg+xml" href={`${base}/portfolio-icon.svg`}/>
  </Head>
  <Board lang={lang}/>
 </>
}
