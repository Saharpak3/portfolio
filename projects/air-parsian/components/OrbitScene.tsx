'use client'
import { Suspense, useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard, Line, PerspectiveCamera, useTexture } from '@react-three/drei'
import gsap from 'gsap'
import * as THREE from 'three'
import { cities, hub, routes, type CityCode } from '../data/flights'
import { useFlight } from '../data/store'
import type { Rotation } from './FlightControl'

const base=process.env.NEXT_PUBLIC_AIR_BASE||''
const asset=(name:string)=>base+'/assets/'+name+'.webp'
const radius=1.55
const rad=Math.PI/180
const sun=new THREE.Vector3(-.7,.34,1).normalize()
const palette={gold:'#dbba73',silver:'#b9c2d0'}
function point(lat:number,lon:number,r=radius){
 const phi=lat*rad,theta=lon*rad
 return new THREE.Vector3(r*Math.cos(phi)*Math.sin(theta),r*Math.sin(phi),r*Math.cos(phi)*Math.cos(theta))
}

const vertex=`
varying vec3 sphereNormal;
varying vec3 eyeDirection;
varying vec2 coords;
void main(){
 coords=uv;
 vec4 world=modelMatrix*vec4(position,1.);
 sphereNormal=normalize(mat3(modelMatrix)*normal);
 eyeDirection=normalize(cameraPosition-world.xyz);
 gl_Position=projectionMatrix*viewMatrix*world;
}
`
const earthFragment=`
varying vec3 sphereNormal;
varying vec3 eyeDirection;
varying vec2 coords;
uniform sampler2D day;
uniform sampler2D night;
uniform sampler2D mask;
uniform sampler2D relief;
uniform vec3 sun;
void main(){
 vec3 n=normalize(sphereNormal);
 vec3 view=normalize(eyeDirection);
 float sunlit=dot(n,sun);
 float terminator=smoothstep(-.14,.24,sunlit);
 vec3 color=texture2D(day,coords).rgb;
 vec3 lights=texture2D(night,coords).rgb;
 float spec=texture2D(mask,coords).r*pow(max(dot(reflect(-sun,n),view),0.),38.);
 float detail=texture2D(relief,coords).z;
 vec3 dusk=color*vec3(.39,.57,.83)*.22+vec3(.003,.006,.021)+lights*vec3(1.19,1.05,.69)*1.55;
 vec3 lit=color*(.45+.85*max(sunlit,0.))*(.86+.14*detail)+vec3(.67,.72,.75)*spec*.36;
 float rim=pow(1.-max(dot(n,view),0.),4.);
 vec3 edge=mix(vec3(.084,.19,.45),vec3(.6,.37,.12),smoothstep(-.19,.86,sunlit))*.65;
 gl_FragColor=vec4(mix(dusk,lit,terminator)+edge*rim,1.);
 #include <colorspace_fragment>
}
`
const cloudFragment=`
varying vec3 sphereNormal;
varying vec3 eyeDirection;
varying vec2 coords;
uniform sampler2D map;
uniform vec3 sun;
void main(){
 vec4 samples=texture2D(map,coords);
 float c=samples.a*max(samples.r,max(samples.g,samples.b));
 float light=dot(normalize(sphereNormal),sun);
 float alpha=smoothstep(.24,.92,c)*.44;
 gl_FragColor=vec4(mix(vec3(.11,.15,.24),vec3(.84,.86,.90),smoothstep(-.2,.75,light)),alpha);
 #include <colorspace_fragment>
}
`
const rimFragment=`
varying vec3 sphereNormal;varying vec3 eyeDirection;uniform vec3 sun;
void main(){
 float eye=max(dot(normalize(sphereNormal),normalize(eyeDirection)),0.);
 float rim=pow(1.-eye,4.3)*smoothstep(0.,.26,eye);
 float light=dot(normalize(sphereNormal),sun);
 gl_FragColor=vec4(mix(vec3(.1,.21,.53),vec3(.54,.37,.18),smoothstep(.07,.7,light)),rim*.62);
}
`

function EarthSurface({lite,reduced}:{lite:boolean;reduced:boolean}){
 const [day,night,map,mask,relief]=useTexture([
  asset(lite?'earth-day-lite':'earth-day'),asset(lite?'earth-night-lite':'earth-night'),asset('earth-clouds'),asset('earth-specular'),asset('earth-normal')
 ])
 const clouds=useRef<THREE.Mesh>(null)
 const shader=useMemo(()=>({day:{value:day},night:{value:night},mask:{value:mask},relief:{value:relief},sun:{value:sun}}),[day,night,mask,relief])
 const cloud=useMemo(()=>({map:{value:map},sun:{value:sun}}),[map])
 useEffect(()=>{day.colorSpace=THREE.SRGBColorSpace;night.colorSpace=THREE.SRGBColorSpace;day.needsUpdate=true;night.needsUpdate=true},[day,night])
 useFrame((_,delta)=>{if(clouds.current&&!reduced)clouds.current.rotation.y+=delta*.006})
 return <>
  <mesh rotation={[0,-Math.PI/2,0]}><sphereGeometry args={[radius,lite?56:96,lite?40:64]}/><shaderMaterial vertexShader={vertex} fragmentShader={earthFragment} uniforms={shader}/></mesh>
  <mesh ref={clouds} rotation={[0,-Math.PI/2,0]}><sphereGeometry args={[radius*1.014,64,48]}/><shaderMaterial vertexShader={vertex} fragmentShader={cloudFragment} uniforms={cloud} transparent depthWrite={false}/></mesh>
  <mesh><sphereGeometry args={[radius*1.037,56,42]}/><shaderMaterial vertexShader={vertex} fragmentShader={rimFragment} uniforms={{sun:{value:sun}}} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></mesh>
 </>
}

function OrbitStars({lite}:{lite:boolean}){
 const stars=useMemo(()=>{
  let state=7837
  const rnd=()=>{state=(Math.imul(state,1664525)+1013904223)|0;return (state>>>0)/4294967296}
  const data:number[]=[],colors:number[]=[]
  for(let i=0;i<(lite?640:1700);i++){
   const a=rnd()*Math.PI*2,b=Math.asin(2*rnd()-1),r=9+rnd()*5
   const v=i%5===0?.84:.23+rnd()*.31
   data.push(Math.cos(a)*Math.cos(b)*r, Math.sin(b)*r, Math.sin(a)*Math.cos(b)*r)
   colors.push(v*.79,v*.86,v)
  }
  return [new Float32Array(data),new Float32Array(colors)]
 },[lite])
 return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars[0],3]}/><bufferAttribute attach="attributes-color" args={[stars[1],3]}/></bufferGeometry><pointsMaterial vertexColors size={.028} transparent opacity={.9} toneMapped={false}/></points>
}

function StarMap(){
 const map=useTexture(asset('stars'))
 useEffect(()=>{map.colorSpace=THREE.SRGBColorSpace;map.needsUpdate=true},[map])
 return <mesh rotation={[.23,.92,-.16]} renderOrder={-1}>
  <sphereGeometry args={[15,44,30]}/>
  <meshBasicMaterial map={map} color="#65769b" transparent opacity={.52} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} toneMapped={false}/>
 </mesh>
}
function Arc({city,active,reduced}:{city:(typeof routes)[number];active:boolean;reduced:boolean}){
 const aircraft=useRef<THREE.Group>(null)
 const direction=useRef(new THREE.Vector3())
 const samples=useMemo(()=>{
  const start=point(hub.lat,hub.lon,1),end=point(city.lat,city.lon,1)
  const arc=start.angleTo(end),sine=Math.sin(arc)
  return Array.from({length:61},(_,i)=>{
   const t=i/60
   return start.clone().multiplyScalar(Math.sin((1-t)*arc)/sine).addScaledVector(end,Math.sin(t*arc)/sine)
    .multiplyScalar(radius+.027+Math.sin(t*Math.PI)*(.1+arc*.24))
  })
 },[city])
 useFrame(({clock})=>{
  if(!aircraft.current||reduced)return
  const t=((clock.elapsedTime*.11+city.heading*.021)%1)*60,index=Math.floor(t)
  aircraft.current.position.lerpVectors(samples[index],samples[index+1],t-index)
  direction.current.copy(samples[index+1]).add(aircraft.current.position).sub(samples[index])
  aircraft.current.lookAt(direction.current)
 })
 return <>
  {active&&<Line points={samples} color={palette.silver} transparent opacity={.29} lineWidth={3.2}/>}
  <Line points={samples} color={palette.gold} transparent opacity={active?.98:.45} lineWidth={active?1.45:.76}/>
  {!reduced && active && <group ref={aircraft} position={samples[16]}>
   <mesh rotation={[Math.PI/2,0,0]}><coneGeometry args={[.016,.06,4]}/><meshBasicMaterial color="#fff3d7"/></mesh>
   <mesh><boxGeometry args={[.065,.008,.011]}/><meshBasicMaterial color="#fff3d7"/></mesh>
  </group>}
 </>
}

function Pin({city,active,reduced,onSelect,onTick}:{city:(typeof cities)[number];active:boolean;reduced:boolean;onSelect:(code:CityCode)=>void;onTick:()=>void}){
 const position=useMemo(()=>point(city.lat,city.lon,radius+.035),[city])
 const pulse=useRef<THREE.Mesh<THREE.RingGeometry,THREE.MeshBasicMaterial>>(null)
 useFrame(({clock})=>{
  if(!pulse.current||!active||reduced)return
  const t=clock.elapsedTime%2/2
  pulse.current.scale.setScalar(1+t)
  pulse.current.material.opacity=.8*(1-t)
 })
 return <Billboard position={position}>
  <mesh onClick={event=>{event.stopPropagation();onSelect(city.code)}} onPointerOver={event=>{event.stopPropagation();onTick()}}>
   <circleGeometry args={[.04,20]}/><meshBasicMaterial color="#f6d18b" transparent opacity={.12} depthWrite={false}/>
  </mesh>
  <mesh><circleGeometry args={[.011,16]}/><meshBasicMaterial color="#eed497"/></mesh>
  <mesh ref={pulse}><ringGeometry args={[.022,.026,24]}/><meshBasicMaterial color={palette.gold} transparent opacity={active?.95:.55}/></mesh>
 </Billboard>
}

type Props={lite:boolean;reduced:boolean;rotation:RefObject<Rotation>;onSelect:(code:CityCode)=>void;onTick:()=>void}
export default function OrbitScene({lite,reduced,rotation,onSelect,onTick}:Props){
 const selected=useFlight(s=>s.destination)
 const focus=cities.find(city=>city.code===selected)
 const camera=useRef<THREE.PerspectiveCamera>(null)
 const pose=useRef({lat:23,lon:25,radius:5.4,roll:0})
 const desired=useRef(new THREE.Vector3())
 useEffect(()=>{
  const next={lat:focus?focus.lat-6:25,lon:focus?focus.lon-12:36,radius:focus?4.75:5.35,roll:focus?.code==='IST'?.063:0}
  if(reduced){Object.assign(pose.current,next);return}
  const tween=gsap.to(pose.current,{...next,duration:1.3,ease:'power3.inOut',overwrite:true})
  return ()=>{tween.kill()}
 },[focus,reduced])
 useFrame(({pointer,size,clock},delta)=>{
  if(!camera.current)return
  const frame=pose.current
  const lon=(frame.lon+(!reduced&&!focus?Math.sin(clock.elapsedTime*.17)*8+pointer.x*3:0))*rad+rotation.current.x
  const lat=THREE.MathUtils.clamp(frame.lat*rad+rotation.current.y,-1.27,1.27)
  const aspect=size.width/Math.max(size.height,1)
  const distance=frame.radius*Math.max(1,.89/aspect)
  desired.current.set(Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)).multiplyScalar(distance)
  camera.current.position.lerp(desired.current,reduced?1:1-Math.exp(-delta*7))
  camera.current.lookAt(0,0,0)
  if(!reduced)camera.current.rotateZ(frame.roll)
 })
 return <>
  <PerspectiveCamera ref={camera} makeDefault position={[2.3,2.2,5.7]} fov={43} near={.1} far={30}/>
  {lite?<OrbitStars lite/>:<Suspense fallback={<OrbitStars lite/>}><StarMap/></Suspense>}
  <Suspense fallback={<mesh><sphereGeometry args={[radius,40,32]}/><meshBasicMaterial color="#101b45"/></mesh>}>
   <EarthSurface lite={lite} reduced={reduced}/>
  </Suspense>
  {routes.map(city=><Arc key={city.code} city={city} active={selected===city.code||(!selected&&city.code==='IST')} reduced={reduced}/>)}
  {cities.map(city=><Pin key={city.code} city={city} active={selected===city.code} reduced={reduced} onSelect={onSelect} onTick={onTick}/>)}
 </>
}
