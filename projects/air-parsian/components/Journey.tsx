'use client'
import { Component, Suspense, lazy, useEffect, useState, type ReactNode, type RefObject } from 'react'
import { Canvas } from '@react-three/fiber'
import { View, useProgress } from '@react-three/drei'
import * as THREE from 'three'
import type { CityCode } from '../data/flights'
import type { Rotation } from './FlightControl'
import type { Hotspot } from './InteriorScene'

const WindowScene=lazy(()=>import('./WindowScene'))
const OrbitScene=lazy(()=>import('./OrbitScene'))
const InteriorScene=lazy(()=>import('./InteriorScene'))

type Mount=RefObject<HTMLDivElement|null>
type Props={
 root:Mount; windowMount:Mount; orbitMount:Mount; cabinMount:Mount;
 rotation:RefObject<Rotation>; lite:boolean; reduced:boolean; intro:boolean;
 onFail:()=>void; onCity:(code:CityCode)=>void; onTick:()=>void; onFeature:(feature:Hotspot)=>void; loadingLabel:string;
}

class Boundary extends Component<{children:ReactNode;onFail:()=>void},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.onFail()}
 render(){return this.state.failed?null:this.props.children}
}
function useVisible(ref:Mount){
 const [visible,setVisible]=useState(false)
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'130px'})
  if(ref.current)observer.observe(ref.current)
  return ()=>observer.disconnect()
 },[ref])
 return visible
}

export default function Journey({root,windowMount,orbitMount,cabinMount,rotation,lite,reduced,intro,onFail,onCity,onTick,onFeature,loadingLabel}:Props){
 const {active,progress}=useProgress()
 const windowVisible=useVisible(windowMount)
 const orbitVisible=useVisible(orbitMount)
 const cabinVisible=useVisible(cabinMount)
 return <div className="canvas-layer">
   {active && <div className="scene-progress" role="status"><span>{loadingLabel}</span><progress max={100} value={progress}/></div>}
  <Boundary onFail={onFail}>
   <Canvas aria-hidden="true" dpr={lite?1:[1,1.5]} eventSource={root as RefObject<HTMLDivElement>} eventPrefix="client"
    frameloop={windowVisible||orbitVisible||cabinVisible?'always':'never'}
    gl={{alpha:true,antialias:!lite,powerPreference:'low-power',toneMapping:THREE.ACESFilmicToneMapping,toneMappingExposure:1.1}}
    onCreated={({gl})=>{gl.domElement.addEventListener('webglcontextlost',onFail,{once:true})}}>
    {windowVisible && <View track={windowMount as RefObject<HTMLElement>} index={1}><Suspense><WindowScene reduced={reduced} intro={intro}/></Suspense></View>}
    {orbitVisible && <View track={orbitMount as RefObject<HTMLElement>} index={2}><Suspense><OrbitScene lite={lite} reduced={reduced} rotation={rotation} onSelect={onCity} onTick={onTick}/></Suspense></View>}
    {cabinVisible && <View track={cabinMount as RefObject<HTMLElement>} index={3}><Suspense><InteriorScene lite={lite} reduced={reduced} onSelect={onFeature}/></Suspense></View>}
   </Canvas>
  </Boundary>
 </div>
}
