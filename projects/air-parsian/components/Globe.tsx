'use client'
import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Billboard, Line } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import gsap from 'gsap'
import * as THREE from 'three'
import { cities, hub, routes, type CityCode } from '../data/flights'
import { useFlight } from '../data/store'
import points from '../data/land-points.json'
import type { Rotation } from './FlightControl'

const radius=1.55
const radians=Math.PI/180
const teal='#63f0dc'
function surface(lat:number,lon:number,r=radius){
 const phi=lat*radians, theta=lon*radians
 return new THREE.Vector3(r*Math.cos(phi)*Math.sin(theta),r*Math.sin(phi),r*Math.cos(phi)*Math.cos(theta))
}

export class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode;onFail?:()=>void},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error:Error){
  console.warn('Air Parsian could not start the 3D view.',error)
  this.props.onFail?.()
 }
 render(){return this.state.failed?this.props.fallback:this.props.children}
}

const atmosphereMaterial={
 vertexShader:'varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.0); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec3 n; varying vec3 v; void main(){float rim=pow(1.0-abs(dot(normalize(n),normalize(v))),3.0); gl_FragColor=vec4(0.12,0.88,0.76,0.42*rim);}',
}

type Props={lite:boolean;reduced:boolean;boot:boolean;rotation:RefObject<Rotation>;onSelect:(code:CityCode)=>void;onTick:()=>void;onFail:()=>void}
function FlightArc({city,active,reduced}:{city:(typeof routes)[number];active:boolean;reduced:boolean}){
 const particle=useRef<THREE.Mesh>(null)
 const samples=useMemo(()=>{
  const start=surface(hub.lat,hub.lon,1),end=surface(city.lat,city.lon,1)
  const omega=start.angleTo(end), sine=Math.sin(omega)
  return Array.from({length:49},(_,i)=>{
   const t=i/48
   return start.clone().multiplyScalar(Math.sin((1-t)*omega)/sine).addScaledVector(end,Math.sin(t*omega)/sine)
     .multiplyScalar(radius+.025+Math.sin(t*Math.PI)*(.065+omega*.24))
  })
 },[city])
 useFrame(({clock})=>{
  if(!particle.current||reduced)return
  const position=((clock.elapsedTime*.18+city.heading*.019)%1)*48
  const index=Math.floor(position)
  particle.current.position.lerpVectors(samples[index],samples[index+1],position-index)
 })
 return <>
  <Line points={samples} color={active?'#ff547f':'#37c7ba'} transparent opacity={active?.95:.48} lineWidth={active?2.2:1}/>
  {!reduced && <mesh ref={particle} position={samples[13]}><sphereGeometry args={[active?.024:.014,8,6]}/><meshBasicMaterial color={active?'#ffd5df':'#b5fff6'} toneMapped={false}/></mesh>}
 </>
}

function Marker({city,active,reduced,onSelect,onTick}:{city:(typeof cities)[number];active:boolean;reduced:boolean;onSelect:Props['onSelect'];onTick:Props['onTick']}){
 const point=useMemo(()=>surface(city.lat,city.lon,radius+.027),[city])
 const ring=useRef<THREE.Mesh<THREE.RingGeometry,THREE.MeshBasicMaterial>>(null)
 useFrame(({clock})=>{
  if(!active||reduced||!ring.current)return
  const phase=clock.elapsedTime%1.6/1.6
  ring.current.scale.setScalar(1+phase*.65)
  ring.current.material.opacity=.8*(1-phase)
 })
 return <Billboard position={point}>
  <mesh onClick={event=>{event.stopPropagation();onSelect(city.code)}} onPointerOver={event=>{event.stopPropagation();onTick()}}>
   <circleGeometry args={[active?.032:.023,16]}/><meshBasicMaterial color={active?'#ff6b92':teal} toneMapped={false}/>
  </mesh>
  {(active||city.code==='THR')&&<mesh ref={ring}><ringGeometry args={[.047,.055,24]}/><meshBasicMaterial color={active?'#ff6b92':teal} transparent opacity={.65}/></mesh>}
 </Billboard>
}

function World({lite,reduced,boot,rotation,onSelect,onTick}:Omit<Props,'onFail'>){
 const selected=useFlight(s=>s.destination)
 const focus=cities.find(city=>city.code===selected)
 const pose=useRef({lat:24,lon:33,dist:5.9})

 const eye=useRef(new THREE.Vector3())
 const distanceOffset=useRef(0)
 const scroll=useRef(0)
 const land=useMemo(()=>{
  const positions:number[]=[],colors:number[]=[]
  const cold=new THREE.Color('#1e7b78'),hot=new THREE.Color('#83eed9')
  for(let i=0;i<points.length;i+=lite?6:2){
   const lat=points[i]/10,lon=points[i+1]/10
   const vec=surface(lat,lon,radius+.009)
   const bright=.25+.5*Math.max(0,1-Math.hypot((lon-46)/115,(lat-33)/78))
   const color=cold.clone().lerp(hot,bright)
   positions.push(vec.x,vec.y,vec.z);colors.push(color.r,color.g,color.b)
  }
  return [new Float32Array(positions),new Float32Array(colors)]
 },[lite])
 const grid=useMemo(()=>Array.from({length:11},(_,i)=>Array.from({length:97},(_,j)=>i<5
  ?surface((i-2)*30,j*3.75,radius+.006)
  :surface(j*3.75,(i-5)*30,radius+.006))),[])
 useEffect(()=>{
  const move=()=>{scroll.current=Math.min(1,window.scrollY/Math.max(1,window.innerHeight))}
  move()
  window.addEventListener('scroll',move,{passive:true})
  return ()=>window.removeEventListener('scroll',move)
 },[])
 useEffect(()=>{
  // Narrow city framing uses a restrained zoom so route context stays visible.
  const look={lat:focus?focus.lat-7:24,lon:focus?focus.lon-7:33,dist:boot&&!reduced?6.5:focus?4.1:4.85}
  if(reduced){Object.assign(pose.current,look);return}
  const tween=gsap.to(pose.current,{...look,duration:1.25,ease:'power3.inOut',overwrite:true})
  return ()=>{tween.kill()}
 },[boot,focus,reduced])
 useFrame(({camera,pointer,clock,size},dt)=>{
  const now=pose.current
  const smooth=1-Math.exp(-dt*5)

  const idle=reduced||selected?0:Math.sin(clock.elapsedTime*.23)*6
  const longitude=now.lon+rotation.current.x/radians+idle+(!reduced?pointer.x*3.4:0)
  const latitude=Math.max(-73,Math.min(73,now.lat+rotation.current.y/radians+(!reduced?pointer.y*2:0)))
  distanceOffset.current+=(scroll.current-distanceOffset.current)*smooth
  const distance=now.dist+(size.width<550?.33:0)+(!reduced?distanceOffset.current*.55:0)
  const phi=latitude*radians,theta=longitude*radians
  eye.current.set(Math.cos(phi)*Math.sin(theta),Math.sin(phi),Math.cos(phi)*Math.cos(theta)).multiplyScalar(distance)
  if(reduced)camera.position.copy(eye.current);else camera.position.lerp(eye.current,smooth)
  camera.lookAt(0,0,0)
 })
 return <>
  <mesh><sphereGeometry args={[radius,48,36]}/><meshBasicMaterial color="#09171f"/></mesh>
  {grid.map((line,index)=><Line key={index} points={line} color="#2dbbaf" transparent opacity={.11} lineWidth={.65}/>)}
  <points><bufferGeometry>
   <bufferAttribute attach="attributes-position" args={[land[0],3]}/>
   <bufferAttribute attach="attributes-color" args={[land[1],3]}/>
  </bufferGeometry><pointsMaterial size={lite?.021:.013} vertexColors sizeAttenuation toneMapped={false}/></points>
  <mesh><sphereGeometry args={[radius*1.032,48,32]}/><shaderMaterial {...atmosphereMaterial} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.FrontSide}/></mesh>
  {routes.map(city=><FlightArc key={city.code} city={city} active={selected===city.code||(!selected&&city.code==='SYZ')} reduced={reduced}/>)}
  {cities.map(city=><Marker key={city.code} city={city} active={selected===city.code} reduced={reduced} onSelect={onSelect} onTick={onTick}/>)}
  {!lite && <EffectComposer multisampling={0}><Bloom luminanceThreshold={.72} intensity={.35} mipmapBlur/></EffectComposer>}
 </>
}

export default function Globe(props:Props){
 const mount=useRef<HTMLDivElement>(null)
 const drag=useRef<{x:number;y:number}|null>(null)
 const [visible,setVisible]=useState(true)
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
  if(mount.current)observer.observe(mount.current)
  return ()=>observer.disconnect()
 },[])
 return <div className="globe-canvas" ref={mount}
  onPointerDown={event=>{drag.current={x:event.clientX,y:event.clientY}}}
  onPointerMove={event=>{
   if(!drag.current||!event.buttons)return
   const current=props.rotation.current
   current.x+=(event.clientX-drag.current.x)*.007
   current.y=Math.max(-.7,Math.min(.7,current.y+(event.clientY-drag.current.y)*.007))
   drag.current={x:event.clientX,y:event.clientY}
  }}
  onPointerUp={()=>{drag.current=null}} onPointerLeave={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
  <SceneBoundary fallback={null} onFail={props.onFail}>
   <Canvas camera={{position:[2.3,1.9,4.9],fov:43,near:.1,far:30}} dpr={props.lite?1:[1,1.5]} frameloop={visible?'always':'never'} gl={{antialias:!props.lite,alpha:true,powerPreference:'low-power'}}>
    <World {...props}/>
   </Canvas>
  </SceneBoundary>
 </div>
}

