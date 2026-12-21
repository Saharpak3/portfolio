import { useEffect, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { BackSide, SRGBColorSpace } from 'three';

const path=(process.env.NEXT_PUBLIC_AIR_BASE||'')+'/assets/stars.webp';
export function SpaceBackground(){
 const map=useTexture(path);
 useEffect(()=>{map.colorSpace=SRGBColorSpace;map.needsUpdate=true},[map]);
 const uniforms=useMemo(()=>({starMap:{value:map}}),[map]);
 return <mesh rotation={[.23,.92,-.16]} renderOrder={-10} raycast={()=>null}>
  <sphereGeometry args={[110,40,30]}/>
  <shaderMaterial uniforms={uniforms} side={BackSide} depthWrite={false} toneMapped={false}
   vertexShader="varying vec2 coords;void main(){coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
   fragmentShader={`varying vec2 coords;
    uniform sampler2D starMap;
    void main(){
      vec3 stars=texture2D(starMap,coords).rgb;
      gl_FragColor=vec4(vec3(.009,.010,.011)+smoothstep(vec3(.06),vec3(.75),stars)*vec3(.43,.44,.46),1.);
      #include <colorspace_fragment>
    }`}/>
 </mesh>;
}
