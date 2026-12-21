'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFlight } from '../data/store'
import { SceneBoundary } from './Globe'

const floorLength=8.6
function Seat({position,business}:{position:[number,number,number];business:boolean}){
 const active=useFlight(s=>s.cabinClass)===(business?'business':'economy')
 const color=business?(active?'#cc365d':'#77314c'):(active?'#2abaae':'#316468')
 const width=business?.46:.33
 return <group position={position} onClick={(event)=>{event.stopPropagation();useFlight.getState().setClass(business?'business':'economy')}}>
  <mesh position={[0,.13,0]} castShadow><boxGeometry args={[width,.2,.48]}/><meshStandardMaterial color={color} roughness={.48}/></mesh>
  <mesh position={[0,.36,.19]} rotation={[-.15,0,0]} castShadow><boxGeometry args={[width,.53,.12]}/><meshStandardMaterial color={color} roughness={.48}/></mesh>
  <mesh position={[0,.27,-.03]}><boxGeometry args={[width+.07,.05,.32]}/><meshStandardMaterial color="#283544"/></mesh>
 </group>
}
function CabinModel({reduced}:{reduced:boolean}){
 const plane=useRef<THREE.Group>(null)
 const classes=useFlight(s=>s.cabinClass)
 const shell=useMemo(()=>{
  const shape=new THREE.Shape()
  shape.moveTo(-1.5,-.06);shape.lineTo(1.5,-.06);shape.lineTo(1.5,.7)
  shape.quadraticCurveTo(1.5,1.28,1.08,1.64)
  shape.lineTo(1.03,1.58);shape.quadraticCurveTo(1.42,1.22,1.42,.7)
  shape.lineTo(1.42,.02);shape.lineTo(-1.42,.02);shape.lineTo(-1.42,.65);shape.lineTo(-1.5,.65);shape.closePath()
  return shape
 },[])
 useFrame(({clock},delta)=>{
  if(!plane.current||reduced)return
  const target=-.16+Math.sin(clock.elapsedTime*.32)*.075
  plane.current.rotation.y=THREE.MathUtils.damp(plane.current.rotation.y,target,3,delta)
 })
 return <group ref={plane} position={[0,0,0]}>
  <mesh position={[0,-.085,0]} receiveShadow><boxGeometry args={[3.05,.16,floorLength]}/><meshStandardMaterial color="#222e3a" roughness={.56}/></mesh>
  <mesh position={[0,.006,0]}><boxGeometry args={[.65,.018,floorLength-.28]}/><meshStandardMaterial color="#3e333e"/></mesh>
  <mesh position={[0,0,-floorLength/2]}><extrudeGeometry args={[shell,{depth:floorLength,bevelEnabled:false,curveSegments:12}]}/><meshStandardMaterial color="#3d4e61" metalness={.58} roughness={.44} side={THREE.DoubleSide}/></mesh>
  {Array.from({length:12},(_,i)=><mesh key={i} position={[1.465,.6,-3.95+i*.69]}><boxGeometry args={[.055,.26,.36]}/><meshStandardMaterial color="#549f9d" emissive="#4bc0b5" emissiveIntensity={.55}/></mesh>)}
  {[[-2.8,false],[-2.1,false],[-1.4,false],[-.7,false],[0,false],[1.1,true],[2.13,true],[3.16,true]].map(([position,business])=>{
   const row=Number(position),premium=Boolean(business)
   return (premium?[-1.12,-.61,.61,1.12]:[-1.21,-.82,-.44,.44,.82,1.21]).map(x=><Seat key={row+':'+x} position={[x,0,row]} business={premium}/>)
  })}
  <mesh position={[-1.46,.22,classes==='business'?2.1:-1.55]}><boxGeometry args={[.055,.08,classes==='business'?3.4:4.35]}/><meshBasicMaterial color={classes==='business'?'#ff648c':'#60e5d4'}/></mesh>
  <mesh position={[0,.08,4.5]} rotation={[Math.PI/2,0,0]}><coneGeometry args={[1.05,.6,4]}/><meshStandardMaterial color="#222e3a"/></mesh>
 </group>
}

export default function Cabin({lite,reduced}:{lite:boolean;reduced:boolean}){
 return <SceneBoundary fallback={null}><Canvas camera={{position:[-9,8.6,11.2],fov:38}} dpr={lite?1:[1,1.5]} frameloop={reduced?'demand':'always'} fallback={null}>
  <ambientLight intensity={1.6} color="#92bfcf"/>
  <directionalLight position={[2,5,3]} intensity={3.7} color="#ffcbde"/>
  <directionalLight position={[-5,2,-4]} intensity={2.3} color="#45d2c1"/>
  <CabinModel reduced={reduced}/>
  {!lite && <ContactShadows position={[0,-.28,0]} frames={1} scale={12} opacity={.45} blur={2.8} resolution={256}/>}
  <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={.48} maxPolarAngle={1.34}/>
 </Canvas></SceneBoundary>
}
