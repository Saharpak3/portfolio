'use client'
import dynamic from 'next/dynamic'

const Experience = dynamic(()=>import('../reference/App'),{
 ssr:false,
 loading:()=> <main className="reference-loading"><strong>ایرپارسیان</strong><span>AIR PARSIAN</span></main>,
})

export default function FlightControl(){
 return <Experience/>
}
