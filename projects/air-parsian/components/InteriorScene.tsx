'use client'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, PerspectiveCamera, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useFlight } from '../data/store'

export type Hotspot = 'seat'|'screen'|'window'|'bins'
const length=14.4
const silver='#919bad'
const blue='#253653'
const brass='#b69a5b'
const assets=(process.env.NEXT_PUBLIC_AIR_BASE||'')+'/assets/'

function oval(width:number,height:number,radius:number){
 const x=width/2,y=height/2
 const shape=new THREE.Shape()
 shape.moveTo(-x+radius,-y);shape.lineTo(x-radius,-y)
 shape.quadraticCurveTo(x,-y,x,-y+radius);shape.lineTo(x,y-radius)
 shape.quadraticCurveTo(x,y,x-radius,y);shape.lineTo(-x+radius,y)
 shape.quadraticCurveTo(-x,y,-x,y-radius);shape.lineTo(-x,-y+radius)
 shape.quadraticCurveTo(-x,-y,-x+radius,-y)
 return shape
}

function SideWindow({z,side,onSelect}:{z:number;side:number;onSelect:(feature:Hotspot)=>void}){
 const [frame,liner,glass]=useMemo(()=>[oval(.54,.71,.2),oval(.458,.625,.17),oval(.392,.544,.15)],[])
 return <group position={[side*1.429,1.37,z]} rotation={[0,-side*Math.PI/2,0]} onClick={event=>{event.stopPropagation();onSelect('window')}}>
  <mesh><extrudeGeometry args={[frame,{depth:.022,bevelEnabled:true,bevelThickness:.007,bevelSize:.011,bevelSegments:2}]}/><meshStandardMaterial color="#9b9da9" metalness={.52} roughness={.39}/></mesh>
  <mesh position={[0,0,.034]}><shapeGeometry args={[liner]}/><meshStandardMaterial color="#353c52" metalness={.35} roughness={.4}/></mesh>
  <mesh position={[0,0,.037]}><shapeGeometry args={[glass]}/><meshStandardMaterial color="#c4b19a" emissive="#ebc591" emissiveIntensity={.63} roughness={.22}/></mesh>
  <mesh position={[0,-.07,.039]}><planeGeometry args={[.32,.012]}/><meshBasicMaterial transparent opacity={.42} color="#f3eee1"/></mesh>
 </group>
}

function Seat({x,z,premium,lite,onSelect}:{x:number;z:number;premium:boolean;lite:boolean;onSelect:(feature:Hotspot)=>void}){
 const w=premium?.68:.5
 const sm=lite?2:4
 const material=premium?'#25324d':'#344762'
 return <group position={[x,0,z]} onClick={event=>{event.stopPropagation();onSelect('seat')}}>
  <RoundedBox args={[w,.17,.65]} radius={.078} smoothness={sm} position={[0,.51,.03]} castShadow>
   <meshStandardMaterial color={material} roughness={.71}/>
  </RoundedBox>
  <RoundedBox args={[w,.74,.18]} radius={.087} smoothness={sm} position={[0,.89,.28]} rotation={[.13,0,0]} castShadow>
   <meshStandardMaterial color={material} roughness={.58}/>
  </RoundedBox>
  <RoundedBox args={[w*.81,.24,.14]} radius={.065} smoothness={sm} position={[0,1.30,.32]} rotation={[.09,0,0]}>
   <meshStandardMaterial color={premium?'#95979c':'#788297'} roughness={.8}/>
  </RoundedBox>
  <RoundedBox args={[w*.87,.022,.017]} radius={.008} smoothness={2} position={[0,1.16,.405]}><meshStandardMaterial color={brass} metalness={.24} roughness={.8}/></RoundedBox>
  {[-1,1].map(side=><group key={side} position={[side*(w*.52),.67,.08]}>
   <RoundedBox args={[.10,.079,.56]} radius={.034} smoothness={sm}><meshStandardMaterial color={silver} metalness={.64} roughness={.47}/></RoundedBox>
   <RoundedBox args={[.11,.031,.52]} radius={.012} smoothness={2} position={[0,.052,0]}><meshStandardMaterial color={blue}/></RoundedBox>
  </group>)}
  <mesh position={[0,.25,.03]}><boxGeometry args={[w*.59,.47,.33]}/><meshStandardMaterial color="#313b4c" metalness={.36}/></mesh>
  <group position={[0,1,.405]} onClick={event=>{event.stopPropagation();onSelect('screen')}}>
   <RoundedBox args={[w*.65,.29,.07]} radius={.032} smoothness={3}><meshStandardMaterial color="#141b2a" roughness={.27}/></RoundedBox>
   <mesh position={[0,0,.039]}><planeGeometry args={[w*.55,.213]}/><meshStandardMaterial color="#172b53" emissive="#42628a" emissiveIntensity={.63}/></mesh>
   <mesh position={[0,-.043,.04]}><planeGeometry args={[w*.38,.009]}/><meshBasicMaterial color="#b7a078"/></mesh>
  </group>
 </group>
}

function CabinSet({premium,lite,onSelect}:{premium:boolean;lite:boolean;onSelect:(feature:Hotspot)=>void}){
 const profile=useMemo(()=>{
  const section=new THREE.Shape()
  section.moveTo(-1.55,0);section.lineTo(-1.55,1.46)
  section.bezierCurveTo(-1.55,2.27,-1.06,2.63,0,2.63)
  section.bezierCurveTo(1.06,2.63,1.55,2.27,1.55,1.46)
  section.lineTo(1.55,0);section.lineTo(1.45,0);section.lineTo(1.45,1.46)
  section.bezierCurveTo(1.45,2.18,1.01,2.52,0,2.52)
  section.bezierCurveTo(-1.01,2.52,-1.45,2.18,-1.45,1.46)
  section.lineTo(-1.45,0);section.closePath()
  return section
 },[])
 const carpet=useMemo(()=>{
  const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#242c42';ctx.fillRect(0,0,128,128)
  for(let i=0;i<6500;i++){
   const x=(i*73)%128,y=(i*19+Math.floor(i/64)*13)%128
   ctx.fillStyle=i%3?'#3b465e':'#1b2232';ctx.fillRect(x,y,2,1)
  }
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(3,16)
  return texture
 },[])
 useEffect(()=>()=>carpet.dispose(),[carpet])
 const rows=premium?6:8,pitch=premium?1.78:1.29
 return <>
  <mesh position={[0,0,-length/2]} receiveShadow>
   <extrudeGeometry args={[profile,{depth:length,bevelEnabled:false,curveSegments:24}]}/>
   <meshStandardMaterial color="#858b9a" metalness={.12} roughness={.57} side={THREE.DoubleSide}/>
  </mesh>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.017,0]} receiveShadow><planeGeometry args={[2.94,length]}/><meshStandardMaterial map={carpet} roughness={.96}/></mesh>
  {[-1,1].map(side=><group key={side}>
   <RoundedBox args={[.36,.35,length-.48]} radius={.14} smoothness={lite?2:5} position={[side*1.15,2.17,-.02]} onClick={event=>{event.stopPropagation();onSelect('bins')}}>
    <meshStandardMaterial color="#a1a9b8" metalness={.28} roughness={.42}/>
   </RoundedBox>
   <RoundedBox args={[.072,.034,length-.83]} radius={.012} smoothness={2} position={[side*.94,2.035,0]}><meshStandardMaterial color="#ead7ae" emissive="#ffe4ae" emissiveIntensity={1.1}/></RoundedBox>
   <mesh position={[side*.39,.003,0]}><boxGeometry args={[.019,.013,length-.17]}/><meshStandardMaterial color={brass} metalness={.55} roughness={.7}/></mesh>
   {Array.from({length:lite?7:9},(_,i)=><SideWindow key={i} side={side} z={-6.15+i*(lite?1.84:1.48)} onSelect={onSelect}/>)}
   {Array.from({length:rows},(_,i)=>i).map(i=>(premium?[1.02]:[.69,1.14]).map(x=><Seat key={i+':'+x} x={side*x} z={-4.7+i*pitch} premium={premium} lite={lite} onSelect={onSelect}/>))}
  </group>)}
  <RoundedBox position={[0,1.2,-7.05]} args={[2.85,2.38,.19]} radius={.10} smoothness={3}><meshStandardMaterial color="#1d2639" roughness={.4}/></RoundedBox>
  <RoundedBox position={[0,1.15,-6.94]} args={[.72,2.08,.05]} radius={.06} smoothness={3}><meshStandardMaterial color="#526076" metalness={.23} roughness={.42}/></RoundedBox>
  {([-4,0,4] as const).map(z=><pointLight key={z} position={[0,2.04,z]} color="#f3cc93" intensity={5.1} decay={2} distance={7}/>)}
  {(!lite?[-4,0,4]:[0]).map(z=><pointLight key={z} position={[-1.05,1.5,z]} color="#a1b9e8" intensity={1.5} distance={4}/>)}
  {([{key:'seat',x:.91,y:1.26,z:4.68},{key:'screen',x:-.88,y:1.02,z:4.68},{key:'window',x:1.31,y:1.47,z:4.19},{key:'bins',x:-1.06,y:2.04,z:4.06}] as const).map(({key,x,y,z})=>
   <mesh key={key} position={[x,y,z]} onClick={event=>{event.stopPropagation();onSelect(key)}}>
    <sphereGeometry args={[.029,14,10]}/><meshBasicMaterial color="#e6cf9a" toneMapped={false}/>
   </mesh>)}
 </>
}

export default function InteriorScene({lite,reduced,onSelect}:{lite:boolean;reduced:boolean;onSelect:(feature:Hotspot)=>void}){
 const camera=useRef<THREE.PerspectiveCamera>(null)
 const z=useRef(6)
 const cabinClass=useFlight(s=>s.cabinClass)
 useFrame(({clock},delta)=>{
  const section=document.getElementById('cabin')
  if(!camera.current||!section)return
  const bounds=section.getBoundingClientRect()
  const scroll=THREE.MathUtils.clamp((innerHeight*.45-bounds.top)/Math.max(bounds.height,1),0,1)
  z.current=THREE.MathUtils.damp(z.current,reduced?5.8:6.65-scroll*7.9,4,delta)
  camera.current.position.set(0,1.51+(reduced?0:Math.sin(clock.elapsedTime*1.15)*.012),z.current)
  camera.current.lookAt(0,1.38,z.current-5)
 })
 return <>
  <PerspectiveCamera ref={camera} makeDefault position={[0,1.51,6.1]} fov={67} near={.085} far={27}/>
  <color attach="background" args={['#080d1d']}/>
  <fog attach="fog" args={['#141d36',6.8,17]}/>
  <ambientLight color="#aebbd6" intensity={.52}/>
  <hemisphereLight color="#bac4dd" groundColor="#312b31" intensity={.73}/>
  {!lite && <Suspense><Environment files={assets+'studio.hdr'} environmentIntensity={.35}/></Suspense>}
  <CabinSet premium={cabinClass==='business'} lite={lite} onSelect={onSelect}/>
 </>
}

