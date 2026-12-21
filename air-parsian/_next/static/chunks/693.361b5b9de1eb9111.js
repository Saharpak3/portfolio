"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[693],{693:(e,r,t)=>{t.r(r),t.d(r,{default:()=>P});var a=t(5155),s=t(2115),o=t(1320),i=t(602),n=t(4273),l=t(4170),c=t(3517),u=t(5911),h=t(5269),m=t(5732),p=t(6842);let d=Math.PI/180,f=new h.Pq0(-.7,.34,1).normalize(),x="#dbba73";function v(e,r,t=1.55){let a=e*d,s=r*d;return new h.Pq0(t*Math.cos(a)*Math.sin(s),t*Math.sin(a),t*Math.cos(a)*Math.cos(s))}let g=`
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
`,y=`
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
`,j=`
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
`,M=`
varying vec3 sphereNormal;varying vec3 eyeDirection;uniform vec3 sun;
void main(){
 float eye=max(dot(normalize(sphereNormal),normalize(eyeDirection)),0.);
 float rim=pow(1.-eye,4.3)*smoothstep(0.,.26,eye);
 float light=dot(normalize(sphereNormal),sun);
 gl_FragColor=vec4(mix(vec3(.1,.21,.53),vec3(.54,.37,.18),smoothstep(.07,.7,light)),rim*.62);
}
`;function b({lite:e,reduced:r}){let[t,n,l,c,u]=(0,i.zo)(["/portfolio/air-parsian/assets/"+(e?"earth-day-lite":"earth-day")+".webp","/portfolio/air-parsian/assets/"+(e?"earth-night-lite":"earth-night")+".webp","/portfolio/air-parsian/assets/earth-clouds.webp","/portfolio/air-parsian/assets/earth-specular.webp","/portfolio/air-parsian/assets/earth-normal.webp"]),m=(0,s.useRef)(null),p=(0,s.useMemo)(()=>({day:{value:t},night:{value:n},mask:{value:c},relief:{value:u},sun:{value:f}}),[t,n,c,u]),d=(0,s.useMemo)(()=>({map:{value:l},sun:{value:f}}),[l]);return(0,s.useEffect)(()=>{t.colorSpace=h.er$,n.colorSpace=h.er$,t.needsUpdate=!0,n.needsUpdate=!0},[t,n]),(0,o.F)((e,t)=>{m.current&&!r&&(m.current.rotation.y+=.006*t)}),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("mesh",{rotation:[0,-Math.PI/2,0],children:[(0,a.jsx)("sphereGeometry",{args:[1.55,e?56:96,e?40:64]}),(0,a.jsx)("shaderMaterial",{vertexShader:g,fragmentShader:y,uniforms:p})]}),(0,a.jsxs)("mesh",{ref:m,rotation:[0,-Math.PI/2,0],children:[(0,a.jsx)("sphereGeometry",{args:[1.5717,64,48]}),(0,a.jsx)("shaderMaterial",{vertexShader:g,fragmentShader:j,uniforms:d,transparent:!0,depthWrite:!1})]}),(0,a.jsxs)("mesh",{children:[(0,a.jsx)("sphereGeometry",{args:[1.037*1.55,56,42]}),(0,a.jsx)("shaderMaterial",{vertexShader:g,fragmentShader:M,uniforms:{sun:{value:f}},transparent:!0,depthWrite:!1,blending:h.EZo})]})]})}function w({lite:e}){let r=(0,s.useMemo)(()=>{let r=7837,t=()=>((r=Math.imul(r,1664525)+0x3c6ef35f|0)>>>0)/0x100000000,a=[],s=[];for(let r=0;r<(e?640:1700);r++){let e=t()*Math.PI*2,o=Math.asin(2*t()-1),i=9+5*t(),n=r%5==0?.84:.23+.31*t();a.push(Math.cos(e)*Math.cos(o)*i,Math.sin(o)*i,Math.sin(e)*Math.cos(o)*i),s.push(.79*n,.86*n,n)}return[new Float32Array(a),new Float32Array(s)]},[e]);return(0,a.jsxs)("points",{children:[(0,a.jsxs)("bufferGeometry",{children:[(0,a.jsx)("bufferAttribute",{attach:"attributes-position",args:[r[0],3]}),(0,a.jsx)("bufferAttribute",{attach:"attributes-color",args:[r[1],3]})]}),(0,a.jsx)("pointsMaterial",{vertexColors:!0,size:.028,transparent:!0,opacity:.9,toneMapped:!1})]})}function S(){let e=(0,i.zo)("/portfolio/air-parsian/assets/stars.webp");return(0,s.useEffect)(()=>{e.colorSpace=h.er$,e.needsUpdate=!0},[e]),(0,a.jsxs)("mesh",{rotation:[.23,.92,-.16],renderOrder:-1,children:[(0,a.jsx)("sphereGeometry",{args:[15,44,30]}),(0,a.jsx)("meshBasicMaterial",{map:e,color:"#65769b",transparent:!0,opacity:.52,blending:h.EZo,depthWrite:!1,side:h.hsX,toneMapped:!1})]})}function D({city:e,active:r,reduced:t}){let i=(0,s.useRef)(null),l=(0,s.useRef)(new h.Pq0),c=(0,s.useMemo)(()=>{let r=v(m.e4.lat,m.e4.lon,1),t=v(e.lat,e.lon,1),a=r.angleTo(t),s=Math.sin(a);return Array.from({length:61},(e,o)=>{let i=o/60;return r.clone().multiplyScalar(Math.sin((1-i)*a)/s).addScaledVector(t,Math.sin(i*a)/s).multiplyScalar(1.577+Math.sin(i*Math.PI)*(.1+.24*a))})},[e]);return(0,o.F)(({clock:r})=>{if(!i.current||t)return;let a=(.11*r.elapsedTime+.021*e.heading)%1*60,s=Math.floor(a);i.current.position.lerpVectors(c[s],c[s+1],a-s),l.current.copy(c[s+1]).add(i.current.position).sub(c[s]),i.current.lookAt(l.current)}),(0,a.jsxs)(a.Fragment,{children:[r&&(0,a.jsx)(n.N,{points:c,color:"#b9c2d0",transparent:!0,opacity:.29,lineWidth:3.2}),(0,a.jsx)(n.N,{points:c,color:x,transparent:!0,opacity:r?.98:.45,lineWidth:r?1.45:.76}),!t&&r&&(0,a.jsxs)("group",{ref:i,position:c[16],children:[(0,a.jsxs)("mesh",{rotation:[Math.PI/2,0,0],children:[(0,a.jsx)("coneGeometry",{args:[.016,.06,4]}),(0,a.jsx)("meshBasicMaterial",{color:"#fff3d7"})]}),(0,a.jsxs)("mesh",{children:[(0,a.jsx)("boxGeometry",{args:[.065,.008,.011]}),(0,a.jsx)("meshBasicMaterial",{color:"#fff3d7"})]})]})]})}function k({city:e,active:r,reduced:t,onSelect:i,onTick:n}){let c=(0,s.useMemo)(()=>v(e.lat,e.lon,1.585),[e]),u=(0,s.useRef)(null);return(0,o.F)(({clock:e})=>{if(!u.current||!r||t)return;let a=e.elapsedTime%2/2;u.current.scale.setScalar(1+a),u.current.material.opacity=.8*(1-a)}),(0,a.jsxs)(l.Q,{position:c,children:[(0,a.jsxs)("mesh",{onClick:r=>{r.stopPropagation(),i(e.code)},onPointerOver:e=>{e.stopPropagation(),n()},children:[(0,a.jsx)("circleGeometry",{args:[.04,20]}),(0,a.jsx)("meshBasicMaterial",{color:"#f6d18b",transparent:!0,opacity:.12,depthWrite:!1})]}),(0,a.jsxs)("mesh",{children:[(0,a.jsx)("circleGeometry",{args:[.011,16]}),(0,a.jsx)("meshBasicMaterial",{color:"#eed497"})]}),(0,a.jsxs)("mesh",{ref:u,children:[(0,a.jsx)("ringGeometry",{args:[.022,.026,24]}),(0,a.jsx)("meshBasicMaterial",{color:x,transparent:!0,opacity:r?.95:.55})]})]})}function P({lite:e,reduced:r,rotation:t,onSelect:i,onTick:n}){let l=(0,p.q)(e=>e.destination),f=m.E8.find(e=>e.code===l),x=(0,s.useRef)(null),v=(0,s.useRef)({lat:23,lon:25,radius:5.4,roll:0}),g=(0,s.useRef)(new h.Pq0);return(0,s.useEffect)(()=>{let e={lat:f?f.lat-6:25,lon:f?f.lon-12:36,radius:f?4.75:5.35,roll:.063*(f?.code==="IST")};if(r)return void Object.assign(v.current,e);let t=u.Ay.to(v.current,{...e,duration:1.3,ease:"power3.inOut",overwrite:!0});return()=>{t.kill()}},[f,r]),(0,o.F)(({pointer:e,size:a,clock:s},o)=>{if(!x.current)return;let i=v.current,n=(i.lon+(r||f?0:8*Math.sin(.17*s.elapsedTime)+3*e.x))*d+t.current.x,l=h.cj9.clamp(i.lat*d+t.current.y,-1.27,1.27),c=a.width/Math.max(a.height,1),u=i.radius*Math.max(1,.89/c);g.current.set(Math.cos(l)*Math.sin(n),Math.sin(l),Math.cos(l)*Math.cos(n)).multiplyScalar(u),x.current.position.lerp(g.current,r?1:1-Math.exp(-(7*o))),x.current.lookAt(0,0,0),r||x.current.rotateZ(i.roll)}),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(c.u,{ref:x,makeDefault:!0,position:[2.3,2.2,5.7],fov:43,near:.1,far:30}),e?(0,a.jsx)(w,{lite:!0}):(0,a.jsx)(s.Suspense,{fallback:(0,a.jsx)(w,{lite:!0}),children:(0,a.jsx)(S,{})}),(0,a.jsx)(s.Suspense,{fallback:(0,a.jsxs)("mesh",{children:[(0,a.jsx)("sphereGeometry",{args:[1.55,40,32]}),(0,a.jsx)("meshBasicMaterial",{color:"#101b45"})]}),children:(0,a.jsx)(b,{lite:e,reduced:r})}),m.JZ.map(e=>(0,a.jsx)(D,{city:e,active:l===e.code||!l&&"IST"===e.code,reduced:r},e.code)),m.E8.map(e=>(0,a.jsx)(k,{city:e,active:l===e.code,reduced:r,onSelect:i,onTick:n},e.code))]})}}}]);