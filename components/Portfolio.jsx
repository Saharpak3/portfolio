import Head from 'next/head'
import dynamic from 'next/dynamic'

const Board=dynamic(()=>import('./detective/App'),{ssr:false})
const base=process.env.NEXT_PUBLIC_PORTFOLIO_BASE || ''
export function Portfolio({english=false}){
 const lang=english?'en':'fa'
 return <>
  <Head>
   <title>{english?'Portfolio':'پورتفولیو'}</title>
   <meta property="og:title" content={english?'Portfolio':'پورتفولیو'}/>
   <meta name="description" content={english?'Selected projects and professional experience by Sahar Pak.':'پورتفولیوی سحر پاک، نمونه‌کارها و سوابق حرفه‌ای.'}/>
   <link rel="icon" type="image/svg+xml" href={`${base}/portfolio-icon.svg`}/>
  </Head>
  <Board lang={lang}/>
 </>
}
