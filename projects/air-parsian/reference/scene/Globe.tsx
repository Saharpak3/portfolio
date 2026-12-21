import { Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { GLOBE } from '../config/tunables';
import { DEG2RAD } from '../lib/geo';
import { useAppStore } from '../store/useAppStore';
import { rig } from './rig';

const radius=GLOBE.radius;
const base=process.env.NEXT_PUBLIC_AIR_BASE||'';
const asset=(name:string)=>base+'/assets/'+name+'.webp';
const sun=new THREE.Vector3(-.77,.42,1).normalize();
const xAxis=new THREE.Vector3(1,0,0);
const yAxis=new THREE.Vector3(0,1,0);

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

function EarthSurface({lite,reduced,onOver,onOut,block}:{lite:boolean;reduced:boolean;onOver:(event:ThreeEvent<PointerEvent>)=>void;onOut:()=>void;block:(event:ThreeEvent<PointerEvent>|ThreeEvent<MouseEvent>)=>void}){
 const [day,night,map,mask,relief]=useTexture([
  asset(lite?'earth-day-lite':'earth-day'),asset(lite?'earth-night-lite':'earth-night'),asset('earth-clouds'),asset('earth-specular'),asset('earth-normal')
 ])
 const anisotropy=useThree(state=>state.gl.capabilities.getMaxAnisotropy());
 const clouds=useRef<THREE.Mesh>(null)
 const shader=useMemo(()=>({day:{value:day},night:{value:night},mask:{value:mask},relief:{value:relief},sun:{value:sun}}),[day,night,mask,relief])
 const cloud=useMemo(()=>({map:{value:map},sun:{value:sun}}),[map])
 useEffect(()=>{day.colorSpace=THREE.SRGBColorSpace;night.colorSpace=THREE.SRGBColorSpace;for(const texture of [day,night,map,mask,relief]){texture.anisotropy=Math.min(anisotropy,lite?4:12);texture.needsUpdate=true}},[day,night,map,mask,relief,anisotropy,lite])
 useFrame((_,delta)=>{if(clouds.current&&!reduced)clouds.current.rotation.y+=delta*.006})
 return <>
  <mesh rotation={[0,-Math.PI/2,0]} onPointerOver={onOver} onPointerOut={onOut} onPointerMove={block} onClick={block}><sphereGeometry args={[radius,lite?56:96,lite?40:64]}/><shaderMaterial vertexShader={vertex} fragmentShader={earthFragment} uniforms={shader}/></mesh>
  <mesh ref={clouds} rotation={[0,-Math.PI/2,0]}><sphereGeometry args={[radius*1.014,64,48]}/><shaderMaterial vertexShader={vertex} fragmentShader={cloudFragment} uniforms={cloud} transparent depthWrite={false}/></mesh>
  <mesh><sphereGeometry args={[radius*1.037,56,42]}/><shaderMaterial vertexShader={vertex} fragmentShader={rimFragment} uniforms={{sun:{value:sun}}} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></mesh>
 </>
}


export function Globe({children}:{children?:ReactNode}){
 const group=useRef<THREE.Group>(null);
 const canvas=useThree(state=>state.gl.domElement);
 const lite=useAppStore(state=>state.lite);
 const reduced=useAppStore(state=>state.reducedMotion);
 const q=useMemo(()=>({yaw:new THREE.Quaternion(),tilt:new THREE.Quaternion(),spin:new THREE.Quaternion()}),[]);
 useFrame(()=>{
   if(!group.current)return;
   q.yaw.setFromAxisAngle(yAxis,rig.viewYaw);
   q.tilt.setFromAxisAngle(xAxis,rig.cLat*DEG2RAD-rig.viewPitch);
   q.spin.setFromAxisAngle(yAxis,-rig.cLon*DEG2RAD);
   group.current.quaternion.copy(q.yaw).multiply(q.tilt).multiply(q.spin);
   group.current.visible=rig.cabin<.985;
 });
 const onOver=(event:ThreeEvent<PointerEvent>)=>{event.stopPropagation();canvas.dataset.over='1'};
 const onOut=()=>{canvas.dataset.over='0'};
 const block=(event:ThreeEvent<PointerEvent>|ThreeEvent<MouseEvent>)=>event.stopPropagation();
 return <group ref={group}>
   <Suspense fallback={<mesh><sphereGeometry args={[radius,40,32]}/><meshBasicMaterial color="#101b45"/></mesh>}>
     <EarthSurface lite={lite} reduced={reduced} onOver={onOver} onOut={onOut} block={block}/>
   </Suspense>
   {children}
 </group>;
}
