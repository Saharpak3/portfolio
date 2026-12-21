"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[439],{5439:(e,o,s)=>{s.r(o),s.d(o,{default:()=>d});var t=s(5155),i=s(2115),r=s(1320),a=s(3517),n=s(1667),l=s(5269);let c=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,h=`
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
`;function v(e,o,s){let t=new l.ypk;t.absellipse(0,0,...e,0,2*Math.PI,!1,0);let i=new l.wAk;return i.absellipse(0,0,...o,0,2*Math.PI,!0,0),t.holes.push(i),new l.QCA(t,{steps:1,depth:s,bevelEnabled:!0,bevelSegments:3,bevelSize:.026,bevelThickness:.028,curveSegments:60})}function d({reduced:e=!1,intro:o}){let s=(0,i.useRef)(null),u=(0,i.useRef)(null),m=(0,i.useRef)(null),f=(0,i.useMemo)(()=>[v([1.27,1.62],[1.01,1.37],.09),v([1.055,1.42],[.975,1.33],.055),v([1.32,1.67],[1.26,1.61],.045)],[]),p=(0,i.useMemo)(()=>({t:{value:0},drift:{value:new l.I9Y},shade:{value:1.05}}),[]),x=(0,i.useMemo)(()=>{let e=new l.ypk().moveTo(.86,-.57).lineTo(-1.29,-1.14).lineTo(-.41,-.53).lineTo(-.51,-.35).lineTo(-.45,-.31).lineTo(-.34,-.46).lineTo(.96,-.45).closePath();return new l.MSw(e)},[]);return(0,i.useEffect)(()=>()=>{f.forEach(e=>e.dispose()),x.dispose()},[f,x]),(0,r.F)(({clock:t,pointer:i,size:r},a)=>{if(s.current){let o=r.width/Math.max(r.height,1),t=e?0:Math.min(.45,window.scrollY/Math.max(innerHeight,1)*.48);s.current.position.z=5.05*Math.max(1,.84/o)+t,s.current.position.x=l.cj9.damp(s.current.position.x,e?0:.085*i.x,3,a),s.current.position.y=l.cj9.damp(s.current.position.y,e?0:.06*i.y,3,a),s.current.lookAt(0,0,0)}if(u.current&&!e&&(u.current.rotation.z=.009*Math.sin(.72*t.elapsedTime)),m.current){let s=m.current.uniforms;s.t.value=e?0:t.elapsedTime,s.shade.value=e?1.05:l.cj9.damp(s.shade.value,o?.18:1.05,3.9,a),e||s.drift.value.lerp(i,Math.min(1,2.5*a))}}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(a.u,{ref:s,makeDefault:!0,position:[0,0,5.1],fov:41,near:.1,far:26}),(0,t.jsx)("ambientLight",{color:"#a4aece",intensity:2.8}),(0,t.jsx)("directionalLight",{position:[2,4,5],color:"#ffe2a4",intensity:3}),(0,t.jsx)("directionalLight",{position:[-4,-2,2],color:"#6081bc",intensity:1.4}),(0,t.jsxs)("group",{ref:u,children:[(0,t.jsxs)("mesh",{position:[0,0,-.33],scale:[1.1,1.47,1],children:[(0,t.jsx)("circleGeometry",{args:[1,100]}),(0,t.jsx)("shaderMaterial",{ref:m,uniforms:p,vertexShader:c,fragmentShader:h})]}),(e||!o)&&(0,t.jsx)("mesh",{geometry:x,position:[0,0,-.24],children:(0,t.jsx)("meshStandardMaterial",{color:"#343d57",metalness:.7,roughness:.42})}),(0,t.jsx)("mesh",{geometry:f[2],position:[0,0,-.08],children:(0,t.jsx)("meshStandardMaterial",{color:"#343a55",metalness:.6,roughness:.42})}),(0,t.jsx)("mesh",{geometry:f[0],children:(0,t.jsx)("meshStandardMaterial",{color:"#434e6b",metalness:.42,roughness:.42})}),(0,t.jsx)("mesh",{geometry:f[1],position:[0,0,.095],children:(0,t.jsx)("meshStandardMaterial",{color:"#776947",metalness:.67,roughness:.31})}),(0,t.jsxs)("mesh",{position:[-.38,.37,.004],rotation:[0,0,-.22],scale:[.03,.91,1],children:[(0,t.jsx)("circleGeometry",{args:[1,32]}),(0,t.jsx)("meshBasicMaterial",{color:"#fff1ce",opacity:.11,transparent:!0,depthWrite:!1})]}),(0,t.jsxs)("mesh",{position:[.34,.16,.009],rotation:[0,0,-.24],scale:[.12,.91,1],children:[(0,t.jsx)("circleGeometry",{args:[1,32]}),(0,t.jsx)("meshBasicMaterial",{color:"#fff1da",opacity:.045,transparent:!0,depthWrite:!1})]}),(0,t.jsx)(n.b,{args:[.42,.075,.045],radius:.025,smoothness:3,position:[0,1.49,.135],children:(0,t.jsx)("meshStandardMaterial",{color:"#a9a9ad",metalness:.62,roughness:.37})})]})]})}}}]);