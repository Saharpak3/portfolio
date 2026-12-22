'use client'
import dynamic from 'next/dynamic'

const Experience = dynamic(()=>import('../reference/App'),{
 ssr:false,
 loading:()=> <main className="reference-loading"><strong>وِلارین</strong><span>VELARYN AIRWAYS</span></main>,
})

export default function FlightControl(){
 return <Experience/>
}
