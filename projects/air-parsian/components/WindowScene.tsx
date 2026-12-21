'use client'
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const skyVertex = `
varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`
const skyFragment = `
varying vec2 vUv;
uniform float t;
uniform vec2 drift;
uniform float shade;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 v=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),v.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),v.x),v.y);}
float fbm(vec2 p){float f=0.,a=.55;for(int i=0;i<5;i++){f+=a*noise(p);p=p*2.11+13.8;a*=.5;}return f;}
void main(){
 vec2 uv=vUv+drift*.02;
 float horizon=.54+drift.y*.01;
 vec2 sun=vec2(.65,horizon+.035);
 float d=length((uv-sun)*vec2(1.04,1.12));
 vec3 sky=mix(vec3(.10,.15,.28),vec3(.018,.042,.115),smoothstep(horizon,.95,uv.y));
 sky+=vec3(1.07,.46,.15)*exp(-d*5.)*exp(-max(uv.y-horizon,0.)*3.);
 sky+=vec3(1.0,.66,.34)*exp(-d*13.);
 sky=mix(sky,vec3(1.0,.94,.74),1.-smoothstep(.014,.019,d));
 float depth=max(.025,horizon-uv.y);
 vec2 ground=vec2((uv.x-.52)*2.5/(.2+depth),.44/(.16+depth)-t*.034);
 float cloud=fbm(ground*6.4+vec2(t*.012,2.0));
 float billow=fbm((ground+vec2(.018,.058))*6.4)-cloud;
 vec3 low=vec3(.115,.16,.28);
 vec3 top=vec3(.62,.48,.47)+vec3(.7,.32,.11)*exp(-d*3.1);
 vec3 clouds=mix(low,top,smoothstep(.28,.77,cloud)+billow*.78);
 float fog=exp(-depth*16.)*.91;
 clouds=mix(clouds,sky,fog);
 sky=mix(sky,clouds,1.-smoothstep(horizon-.014,horizon+.005,uv.y));
 vec2 w=uv-vec2(.5);
 sky*=1.-.2*dot(w,w);
 float cover=smoothstep(shade-.012,shade+.013,vUv.y);
 sky=mix(sky,vec3(.14,.17,.24)+noise(vUv*640.)*.014,cover);
 gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
}
`
function ring(outer:[number,number],inner:[number,number],depth:number){
 const frame=new THREE.Shape()
 frame.absellipse(0,0,...outer,0,Math.PI*2,false,0)
 const opening=new THREE.Path()
 opening.absellipse(0,0,...inner,0,Math.PI*2,true,0)
 frame.holes.push(opening)
 return new THREE.ExtrudeGeometry(frame,{steps:1,depth,bevelEnabled:true,bevelSegments:3,bevelSize:.026,bevelThickness:.028,curveSegments:60})
}

export default function WindowScene({reduced=false,intro}:{reduced:boolean;intro:boolean}){
 const camera=useRef<THREE.PerspectiveCamera>(null)
 const group=useRef<THREE.Group>(null)
 const glass=useRef<THREE.ShaderMaterial>(null)
 const frame=useMemo(()=>[ring([1.27,1.62],[1.01,1.37],.09),ring([1.055,1.42],[.975,1.33],.055),ring([1.32,1.67],[1.26,1.61],.045)],[])
 const uniforms=useMemo(()=>({t:{value:0},drift:{value:new THREE.Vector2()},shade:{value:1.05}}),[])
 const wing=useMemo(()=>{
  const wingShape=new THREE.Shape().moveTo(.86,-.57).lineTo(-1.29,-1.14).lineTo(-.41,-.53).lineTo(-.51,-.35).lineTo(-.45,-.31).lineTo(-.34,-.46).lineTo(.96,-.45).closePath()
  return new THREE.ShapeGeometry(wingShape)
 },[])
 useEffect(()=>()=>{frame.forEach(geometry=>geometry.dispose());wing.dispose()},[frame,wing])
 useFrame(({clock,pointer,size},delta)=>{
  if(camera.current){
   const aspect=size.width/Math.max(size.height,1)
   const offset=reduced?0:Math.min(.45,window.scrollY/Math.max(innerHeight,1)*.48)
   camera.current.position.z=5.05*Math.max(1,.84/aspect)+offset
   camera.current.position.x=THREE.MathUtils.damp(camera.current.position.x,reduced?0:pointer.x*.085,3,delta)
   camera.current.position.y=THREE.MathUtils.damp(camera.current.position.y,reduced?0:pointer.y*.06,3,delta)
   camera.current.lookAt(0,0,0)
  }
  if(group.current&&!reduced)group.current.rotation.z=Math.sin(clock.elapsedTime*.72)*.009
  if(glass.current){
   const values=glass.current.uniforms
   values.t.value=reduced?0:clock.elapsedTime
   values.shade.value=reduced?1.05:THREE.MathUtils.damp(values.shade.value,intro?.18:1.05,3.9,delta)
   if(!reduced)values.drift.value.lerp(pointer,Math.min(1,delta*2.5))
  }
 })
 return <>
  <PerspectiveCamera ref={camera} makeDefault position={[0,0,5.1]} fov={41} near={.1} far={26}/>
  <ambientLight color="#a4aece" intensity={2.8}/>
  <directionalLight position={[2,4,5]} color="#ffe2a4" intensity={3.0}/>
  <directionalLight position={[-4,-2,2]} color="#6081bc" intensity={1.4}/>
  <group ref={group}>
   <mesh position={[0,0,-.33]} scale={[1.1,1.47,1]}><circleGeometry args={[1,100]}/><shaderMaterial ref={glass} uniforms={uniforms} vertexShader={skyVertex} fragmentShader={skyFragment}/></mesh>
   {(reduced||!intro) && <mesh geometry={wing} position={[0,0,-.24]}><meshStandardMaterial color="#343d57" metalness={.7} roughness={.42}/></mesh>}
   <mesh geometry={frame[2]} position={[0,0,-.08]}><meshStandardMaterial color="#343a55" metalness={.6} roughness={.42}/></mesh>
   <mesh geometry={frame[0]}><meshStandardMaterial color="#434e6b" metalness={.42} roughness={.42}/></mesh>
   <mesh geometry={frame[1]} position={[0,0,.095]}><meshStandardMaterial color="#776947" metalness={.67} roughness={.31}/></mesh>
   <mesh position={[-.38,.37,.004]} rotation={[0,0,-.22]} scale={[.03,.91,1]}>
    <circleGeometry args={[1,32]}/><meshBasicMaterial color="#fff1ce" opacity={.11} transparent depthWrite={false}/>
   </mesh>
   <mesh position={[.34,.16,.009]} rotation={[0,0,-.24]} scale={[.12,.91,1]}>
    <circleGeometry args={[1,32]}/><meshBasicMaterial color="#fff1da" opacity={.045} transparent depthWrite={false}/>
   </mesh>
   <RoundedBox args={[.42,.075,.045]} radius={.025} smoothness={3} position={[0,1.49,.135]}>
    <meshStandardMaterial color="#a9a9ad" metalness={.62} roughness={.37}/>
   </RoundedBox>
  </group>
 </>
}
