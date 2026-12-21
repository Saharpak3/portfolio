import Head from 'next/head'
import {memo,useEffect} from 'react'
import PortfolioContent from './PortfolioContent'
import {activatePortfolio} from './interactions'

const base=process.env.NEXT_PUBLIC_PORTFOLIO_BASE || ''
export const Portfolio=memo(function Portfolio({english=false}){
 useEffect(()=>{
   if(!english && new URLSearchParams(location.search).get('lang')==='en'){
     location.replace(base+'/en/'+location.hash)
     return
   }
   return activatePortfolio(english,base)
 },[english])
 return <>
   <Head><link rel="icon" type="image/svg+xml" href={`${base}/portfolio-icon.svg`}/></Head>
   <Head><title>{english?'Sahar Pak | Frontend & 3D Web':'سحر پاک | توسعه‌دهندهٔ فرانت‌اند و وب سه‌بعدی'}</title><meta name="description" content={english?'Selected projects, skills and experience of Sahar Pak.':'نمونه‌کارها، مهارت‌ها و سوابق کاری سحر پاک'}/></Head>
   <main style={{'--desktop-scene':`url(${base}/corridor-${english?'en':'fa'}.jpg)`,'--mobile-scene':`url(${base}/corridor-mobile.jpg)`}}>
     <PortfolioContent en={english} base={base}/>
   </main>
 </>
})
