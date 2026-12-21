"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[879],{602:(e,t,n)=>{n.d(t,{mK:()=>I,s0:()=>B});var r,i=n(1320),s=n(2115),o=n(5269),a=n(5155),l=n(6926);function u(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}new o.I9Y,new o.I9Y;function f(e,t){if(!(e instanceof t))throw TypeError("Cannot call a class as a function")}var c=function e(t,n,r){var i=this;f(this,e),u(this,"dot2",function(e,t){return i.x*e+i.y*t}),u(this,"dot3",function(e,t,n){return i.x*e+i.y*t+i.z*n}),this.x=t,this.y=n,this.z=r},d=[new c(1,1,0),new c(-1,1,0),new c(1,-1,0),new c(-1,-1,0),new c(1,0,1),new c(-1,0,1),new c(1,0,-1),new c(-1,0,-1),new c(0,1,1),new c(0,-1,1),new c(0,1,-1),new c(0,-1,-1)],p=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180],h=Array(512),m=Array(512),v=0;(v=Math.floor(v))<256&&(v|=v<<8);for(var g,y=0;y<256;y++)g=1&y?p[y]^255&v:p[y]^v>>8&255,h[y]=h[y+256]=g,m[y]=m[y+256]=d[g%12];function w(e){var t=function(e){if("number"==typeof e)e=Math.abs(e);else if("string"==typeof e){var t=e;e=0;for(var n=0;n<t.length;n++)e=(e+(n+1)*(t.charCodeAt(n)%96))%0x7fffffff}return 0===e&&(e=311),e}(e);return function(){var e=48271*t%0x7fffffff;return t=e,e/0x7fffffff}}new function e(t){var n=this;f(this,e),u(this,"seed",0),u(this,"init",function(e){n.seed=e,n.value=w(e)}),u(this,"value",w(this.seed)),this.init(t)}(Math.random());o.LoY;function b(e,t){let n=e;for(let e of t.split("-")){if(null==n)return;n=n[e]}return n}function x(e,t,n){let r=t.split("-"),i=e;for(let e=0;e<r.length-1;e++){if(null==i)return;i=i[r[e]]}null!=i&&(i[r[r.length-1]]=n)}n(521);var S=new WeakMap,_=0,E=["blendMode-blendFunction","blendMode-opacity-value"],O=(0,s.createContext)(null),M=e=>(2&e.getAttributes())==2,A=e=>/mainUv/.test(e.getFragmentShader()??"");function z(e){let t=new WeakMap;return{acquire(n,r){let i=t.get(n);i?(i.count++,i.forcedValue=r):t.set(n,{count:1,original:n[e],forcedValue:r})},release(n){let r=t.get(n);r&&--r.count<=0&&(n[e]===r.forcedValue&&(n[e]=r.original),t.delete(n))}}}var P=z("autoClear"),L=z("toneMapping"),C=new o.I9Y,T=(e,t)=>new l.AH(e,t),U=new WeakSet,j=new WeakSet;function R(e){U.has(e)&&(e instanceof l.Vu&&e.setEffects([]),l.oF.prototype.dispose.call(e))}var B=(0,s.memo)(function({children:e,camera:t,scene:n,resolutionScale:r,enabled:u=!0,renderPriority:f=1,autoClear:c=!0,autoRenderToScreen:d=!0,depthBuffer:p,enableNormalPass:h,stencilBuffer:m,multisampling:v=4,frameBufferType:g=o.ix0,renderPass:y=T,mergeMode:w="auto",ref:b}){let{gl:x,scene:S,camera:_}=(0,i.D)(),E=n||S,z=t||_;x.getSize(C);let[B,D]=(0,s.useState)(null),[,I]=(0,s.useReducer)(e=>e+1,0);(0,s.useEffect)(()=>{P.acquire(x,!1);let e=new l.s0(x,{depthBuffer:p,stencilBuffer:m,multisampling:v,frameBufferType:g});e.autoRenderToScreen=d,e.addPass(y(E,z));let t=null,n=null;h&&((t=new l.Xe(E,z)).enabled=!1,e.addPass(t),void 0!==r&&((n=new l.SP({normalBuffer:t.texture,resolutionScale:r})).enabled=!1,e.addPass(n))),e.setSize(C.width,C.height);let i=new Set(e.passes);return D({composer:e,normalPass:t,downSamplingPass:n}),()=>{for(let t of[...e.passes])i.has(t)||(e.removePass(t),R(t));e.dispose(),P.release(x)}},[z,x,p,m,v,g,d,y,E,h,r]);let k=(0,s.useRef)({width:-1,height:-1,pixelRatio:-1});(0,i.F)((e,t)=>{if(!u||!B)return;let{composer:n}=B;x.getSize(C);let r=x.getPixelRatio(),i=k.current;(C.width!==i.width||C.height!==i.height||r!==i.pixelRatio)&&(n.setSize(C.width,C.height),i.width=C.width,i.height=C.height,i.pixelRatio=r);let s=x.autoClear;x.autoClear=c,m&&!c&&x.clearStencil(),n.render(t),x.autoClear=s},u?f:0);let F=(0,s.useRef)(null),H=(0,s.useRef)([]),[Y,q]=(0,s.useState)(0);(0,s.useLayoutEffect)(()=>{var e,t;let n,r;if(!B)return;let i=(e=F.current,t=e=>e instanceof l.Mj||e instanceof l.oF,(n=e.__r3f)?n.children.map(e=>e.object).filter(t):[]);r=H.current,!(i.length===r.length&&i.every((e,t)=>e===r[t]))&&(H.current=i,1)&&q(e=>e+1)}),(0,s.useLayoutEffect)(()=>{if(!B)return;let{composer:e,normalPass:t,downSamplingPass:n}=B,r=function(e,t,n){let r=[];for(let i=0;i<e.length;i++){let s=e[i];if(s instanceof l.Mj){let o=[s],a=M(s),u=A(s);if("none"!==n){let t;for(;(t=e[i+1])instanceof l.Mj;){let e=M(t),r=A(t);if("auto"===n&&(a&&e||a&&r||u&&e))break;o.push(t),a||=e,u||=r,i++}}let f=new l.Vu(t,...o);U.add(f),r.push(f)}else s instanceof l.oF&&r.push(s)}return r}(H.current,z,w);if(r.some(e=>j.has(e))){let e=new l.nV;U.add(e),r.push(e)}for(let t of r)e.addPass(t);return r.length&&(t&&(t.enabled=!0),n&&(n.enabled=!0)),()=>{for(let t of r)e.removePass(t),R(t);t&&(t.enabled=!1),n&&(n.enabled=!1)}},[B,Y,z,w]),(0,s.useEffect)(()=>(L.acquire(x,o.y_p),x.toneMapping=o.y_p,()=>{L.release(x)}),[x]);let N=(0,s.useMemo)(()=>B?{composer:B.composer,normalPass:B.normalPass,downSamplingPass:B.downSamplingPass,resolutionScale:r,camera:z,scene:E,requestRebuild:I,autoClear:c}:null,[B,r,z,E,I,c]);return((0,s.useImperativeHandle)(b,()=>B?.composer,[B]),N)?(0,a.jsx)(O.Provider,{value:N,children:(0,a.jsx)("group",{ref:F,children:e})}):null});l.Mj;var D=(r=l.bv,function({blendFunction:e,opacity:t,ref:n,...o}){let l=S.get(r);if(!l){let e=`@react-three/postprocessing/${r.name}-${_++}`;(0,i.e)({[e]:r}),S.set(r,l=e)}let u=(0,i.D)(e=>e.camera),f=(0,s.useRef)(null),c=(0,s.useCallback)(e=>{if(f.current=e,"function"!=typeof n){n&&(n.current=e);return}let t=n(e);if("function"==typeof t)return()=>{f.current=null,t()}},[f,n]);return!function(e,t,n,r=b,o=x){let a=(0,s.useRef)(null),l=(0,i.D)(e=>e.invalidate);(0,s.useLayoutEffect)(()=>{let i="object"==typeof e&&null!=e&&"current"in e?e.current:e;if(!i)return;a.current?.instance!==i&&(a.current={instance:i,defaults:new Map,applied:new Map});let{defaults:s,applied:u}=a.current,f=!1;for(let e of n){if(!s.has(e)){let t=r(i,e);s.set(e,t),u.set(e,t)}let n=void 0!==t[e]?t[e]:s.get(e);Object.is(u.get(e),n)||(o(i,e,n),u.set(e,n),f=!0)}f&&l()})}(f,{"blendMode-blendFunction":e,"blendMode-opacity-value":t},E),(0,a.jsx)(l,{ref:c,camera:u,...o})});function I({blendFunction:e=0,luminanceThreshold:t,luminanceSmoothing:n,mipmapBlur:r,radius:i,levels:o,resolutionScale:l,resolutionX:u,resolutionY:f,...c}){let d=(0,s.useMemo)(()=>[{luminanceThreshold:t,luminanceSmoothing:n,mipmapBlur:r,radius:i,levels:o,resolutionScale:l,resolutionX:u,resolutionY:f}],[t,n,r,i,o,l,u,f]);return(0,a.jsx)(D,{blendFunction:e,args:d,...c})}l.Mj;l.Mj;l.Mj;l.Mj;l.Mj;l.Mj;l.Mj;l.Mj},1336:(e,t,n)=>{n.d(t,{o:()=>i});var r=n(5269);class i{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}new r.qUd(-1,1,1,-1,0,1);class s extends r.LoY{constructor(){super(),this.setAttribute("position",new r.qtW([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new r.qtW([0,2,0,0,2,0],2))}}new s},1501:(e,t,n)=>{n.d(t,{h:()=>u});var r=n(2115),i=n(4577),s=n(5867);let{useSyncExternalStoreWithSelector:o}=i,a=e=>e,l=(e,t)=>{let n=(0,s.y)(e),i=(e,i=t)=>(function(e,t=a,n){let i=o(e.subscribe,e.getState,e.getInitialState,t,n);return r.useDebugValue(i),i})(n,e,i);return Object.assign(i,n),i},u=(e,t)=>e?l(e,t):l},3283:(e,t,n)=>{let r,i;n.d(t,{N:()=>U});var s=n(5672),o=n(2115),a=n(5269),l=n(1320);let u=new a.NRn,f=new a.Pq0;class c extends a.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new a.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new a.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new a.LuO(t,6,1);return this.setAttribute("instanceStart",new a.eHs(n,3,0)),this.setAttribute("instanceEnd",new a.eHs(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new a.LuO(n,2*t,1);return this.setAttribute("instanceColorStart",new a.eHs(r,t,0)),this.setAttribute("instanceColorEnd",new a.eHs(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new a.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new a.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),u.setFromBufferAttribute(t),this.boundingBox.union(u))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new a.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,s=e.count;i<s;i++)f.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(f)),f.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(f));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var d=n(9625);let p=parseInt(a.sPf.replace(/\D+/g,""));class h extends a.BKk{constructor(e){super({type:"LineMaterial",uniforms:a.LlO.clone(a.LlO.merge([d.UniformsLib.common,d.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new a.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${p>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let m=p>=125?"uv1":"uv2",v=new a.IUQ,g=new a.Pq0,y=new a.Pq0,w=new a.IUQ,b=new a.IUQ,x=new a.IUQ,S=new a.Pq0,_=new a.kn4,E=new a.cZY,O=new a.Pq0,M=new a.NRn,A=new a.iyt,z=new a.IUQ;function P(e,t,n){return z.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),z.multiplyScalar(1/z.w),z.x=i/n.width,z.y=i/n.height,z.applyMatrix4(e.projectionMatrixInverse),z.multiplyScalar(1/z.w),Math.abs(Math.max(z.x,z.y))}class L extends a.eaF{constructor(e=new c,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,s=t.count;e<s;e++,i+=2)g.fromBufferAttribute(t,e),y.fromBufferAttribute(n,e),r[i]=0===i?0:r[i-1],r[i+1]=r[i]+g.distanceTo(y);let i=new a.LuO(r,2,1);return e.setAttribute("instanceDistanceStart",new a.eHs(i,1,0)),e.setAttribute("instanceDistanceEnd",new a.eHs(i,1,1)),this}raycast(e,t){let n,s,o=this.material.worldUnits,l=e.camera;null!==l||o||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let u=void 0!==e.params.Line2&&e.params.Line2.threshold||0;r=e.ray;let f=this.matrixWorld,c=this.geometry,d=this.material;if(i=d.linewidth+u,null===c.boundingSphere&&c.computeBoundingSphere(),A.copy(c.boundingSphere).applyMatrix4(f),o)n=.5*i;else{let e=Math.max(l.near,A.distanceToPoint(r.origin));n=P(l,e,d.resolution)}if(A.radius+=n,!1!==r.intersectsSphere(A)){if(null===c.boundingBox&&c.computeBoundingBox(),M.copy(c.boundingBox).applyMatrix4(f),o)s=.5*i;else{let e=Math.max(l.near,M.distanceToPoint(r.origin));s=P(l,e,d.resolution)}M.expandByScalar(s),!1!==r.intersectsBox(M)&&(o?function(e,t){let n=e.matrixWorld,s=e.geometry,o=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,o.count);for(let s=0;s<u;s++){E.start.fromBufferAttribute(o,s),E.end.fromBufferAttribute(l,s),E.applyMatrix4(n);let u=new a.Pq0,f=new a.Pq0;r.distanceSqToSegment(E.start,E.end,f,u),f.distanceTo(u)<.5*i&&t.push({point:f,pointOnLine:u,distance:r.origin.distanceTo(f),object:e,face:null,faceIndex:s,uv:null,[m]:null})}}(this,t):function(e,t,n){let s=t.projectionMatrix,o=e.material.resolution,l=e.matrixWorld,u=e.geometry,f=u.attributes.instanceStart,c=u.attributes.instanceEnd,d=Math.min(u.instanceCount,f.count),p=-t.near;r.at(1,x),x.w=1,x.applyMatrix4(t.matrixWorldInverse),x.applyMatrix4(s),x.multiplyScalar(1/x.w),x.x*=o.x/2,x.y*=o.y/2,x.z=0,S.copy(x),_.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<d;t++){if(w.fromBufferAttribute(f,t),b.fromBufferAttribute(c,t),w.w=1,b.w=1,w.applyMatrix4(_),b.applyMatrix4(_),w.z>p&&b.z>p)continue;if(w.z>p){let e=w.z-b.z,t=(w.z-p)/e;w.lerp(b,t)}else if(b.z>p){let e=b.z-w.z,t=(b.z-p)/e;b.lerp(w,t)}w.applyMatrix4(s),b.applyMatrix4(s),w.multiplyScalar(1/w.w),b.multiplyScalar(1/b.w),w.x*=o.x/2,w.y*=o.y/2,b.x*=o.x/2,b.y*=o.y/2,E.start.copy(w),E.start.z=0,E.end.copy(b),E.end.z=0;let u=E.closestPointToPointParameter(S,!0);E.at(u,O);let d=a.cj9.lerp(w.z,b.z,u),h=d>=-1&&d<=1,v=S.distanceTo(O)<.5*i;if(h&&v){E.start.fromBufferAttribute(f,t),E.end.fromBufferAttribute(c,t),E.start.applyMatrix4(l),E.end.applyMatrix4(l);let i=new a.Pq0,s=new a.Pq0;r.distanceSqToSegment(E.start,E.end,s,i),n.push({point:s,pointOnLine:i,distance:r.origin.distanceTo(s),object:e,face:null,faceIndex:t,uv:null,[m]:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(v),this.material.uniforms.resolution.value.set(v.z,v.w))}}class C extends c{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(3===t)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class T extends L{constructor(e=new C,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let U=o.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:u,dashed:f,...d},p){var m,v;let g=(0,l.D)(e=>e.size),y=o.useMemo(()=>u?new L:new T,[u]),[w]=o.useState(()=>new h),b=(null==n||null==(m=n[0])?void 0:m.length)===4?4:3,x=o.useMemo(()=>{let r=u?new c:new C,i=e.map(e=>{let t=Array.isArray(e);return e instanceof a.Pq0||e instanceof a.IUQ?[e.x,e.y,e.z]:e instanceof a.I9Y?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof a.Q1f?e.toArray():e);r.setColors(e.flat(),b)}return r},[e,u,n,b]);return o.useLayoutEffect(()=>{y.computeLineDistances()},[e,y]),o.useLayoutEffect(()=>{f?w.defines.USE_DASH="":delete w.defines.USE_DASH,w.needsUpdate=!0},[f,w]),o.useEffect(()=>()=>{x.dispose(),w.dispose()},[x]),o.createElement("primitive",(0,s.A)({object:y,ref:p},d),o.createElement("primitive",{object:x,attach:"geometry"}),o.createElement("primitive",(0,s.A)({object:w,attach:"material",color:t,vertexColors:!!n,resolution:[g.width,g.height],linewidth:null!=(v=null!=r?r:i)?v:1,dashed:f,transparent:4===b},d)))})},4170:(e,t,n)=>{n.d(t,{Q:()=>a});var r=n(5672),i=n(2115),s=n(5269),o=n(1320);let a=i.forwardRef(function({children:e,follow:t=!0,lockX:n=!1,lockY:a=!1,lockZ:l=!1,...u},f){let c=i.useRef(null),d=i.useRef(null),p=new s.PTz;return(0,o.F)(({camera:e})=>{if(!t||!d.current)return;let r=c.current.rotation.clone();d.current.updateMatrix(),d.current.updateWorldMatrix(!1,!1),d.current.getWorldQuaternion(p),e.getWorldQuaternion(c.current.quaternion).premultiply(p.invert()),n&&(c.current.rotation.x=r.x),a&&(c.current.rotation.y=r.y),l&&(c.current.rotation.z=r.z)}),i.useImperativeHandle(f,()=>d.current,[]),i.createElement("group",(0,r.A)({ref:d},u),i.createElement("group",{ref:c},e))})},4400:(e,t,n)=>{n.d(t,{Af:()=>u,Nz:()=>o,u5:()=>f,y3:()=>p});var r,i,s=n(2115);function o(e,t,n){if(!e)return;if(!0===n(e))return e;let r=t?e.return:e.child;for(;r;){let e=o(r,t,n);if(e)return e;r=t?null:r.sibling}}function a(e){try{return Object.defineProperties(e,{_currentRenderer:{get:()=>null,set(){}},_currentRenderer2:{get:()=>null,set(){}}})}catch(t){return e}}"u">typeof window&&((null==(r=window.document)?void 0:r.createElement)||(null==(i=window.navigator)?void 0:i.product)==="ReactNative")?s.useLayoutEffect:s.useEffect;let l=a(s.createContext(null));class u extends s.Component{render(){return s.createElement(l.Provider,{value:this._reactInternals},this.props.children)}}function f(){let e=s.useContext(l);if(null===e)throw Error("its-fine: useFiber must be called within a <FiberProvider />!");let t=s.useId();return s.useMemo(()=>{for(let n of[e,null==e?void 0:e.alternate]){if(!n)continue;let e=o(n,!1,e=>{let n=e.memoizedState;for(;n;){if(n.memoizedState===t)return!0;n=n.next}});if(e)return e}},[e,t])}let c=Symbol.for("react.context"),d=e=>null!==e&&"object"==typeof e&&"$$typeof"in e&&e.$$typeof===c;function p(){let e=function(){let e=f(),[t]=s.useState(()=>new Map);t.clear();let n=e;for(;n;){let e=n.type;d(e)&&e!==l&&!t.has(e)&&t.set(e,s.use(a(e))),n=n.return}return t}();return s.useMemo(()=>Array.from(e.keys()).reduce((t,n)=>r=>s.createElement(t,null,s.createElement(n.Provider,{...r,value:e.get(n)})),e=>s.createElement(u,{...e})),[e])}},4577:(e,t,n)=>{e.exports=n(9617)},5538:(e,t,n)=>{var r=n(2115),i="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},s=r.useState,o=r.useEffect,a=r.useLayoutEffect,l=r.useDebugValue;function u(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!i(e,n)}catch(e){return!0}}var f="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var n=t(),r=s({inst:{value:n,getSnapshot:t}}),i=r[0].inst,f=r[1];return a(function(){i.value=n,i.getSnapshot=t,u(i)&&f({inst:i})},[e,n,t]),o(function(){return u(i)&&f({inst:i}),e(function(){u(i)&&f({inst:i})})},[e]),l(n),n};t.useSyncExternalStore=void 0!==r.useSyncExternalStore?r.useSyncExternalStore:f},5672:(e,t,n)=>{n.d(t,{A:()=>r});function r(){return(r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(null,arguments)}},5911:(e,t,n)=>{n.d(t,{Ay:()=>e_});var r,i,s,o,a,l,u,f,c,d=n(3888),p={},h=180/Math.PI,m=Math.PI/180,v=Math.atan2,g=/([A-Z])/g,y=/(left|right|width|margin|padding|x)/i,w=/[\s,\(]\S/,b={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},x=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},S=function(e,t){return t.set(t.t,t.p,1===e?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},E=function(e,t){return t.set(t.t,t.p,1===e?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},O=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},M=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},A=function(e,t){return t.set(t.t,t.p,1!==e?t.b:t.e,t)},z=function(e,t,n){return e.style[t]=n},P=function(e,t,n){return e.style.setProperty(t,n)},L=function(e,t,n){return e._gsap[t]=n},C=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},T=function(e,t,n,r,i){var s=e._gsap;s.scaleX=s.scaleY=n,s.renderTransform(i,s)},U=function(e,t,n,r,i){var s=e._gsap;s[t]=n,s.renderTransform(i,s)},j="transform",R=j+"Origin",B=function e(t,n){var r=this,i=this.target,s=i.style,o=i._gsap;if(t in p&&s){if(this.tfm=this.tfm||{},"transform"===t)return b.transform.split(",").forEach(function(t){return e.call(r,t,n)});if(~(t=b[t]||t).indexOf(",")?t.split(",").forEach(function(e){return r.tfm[e]=ee(i,e)}):this.tfm[t]=o.x?o[t]:ee(i,t),t===R&&(this.tfm.zOrigin=o.zOrigin),this.props.indexOf(j)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(R,n,"")),t=j}(s||n)&&this.props.push(t,n,s[t])},D=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},I=function(){var e,t,n=this.props,r=this.target,i=r.style,s=r._gsap;for(e=0;e<n.length;e+=3)n[e+1]?2===n[e+1]?r[n[e]](n[e+2]):r[n[e]]=n[e+2]:n[e+2]?i[n[e]]=n[e+2]:i.removeProperty("--"===n[e].substr(0,2)?n[e]:n[e].replace(g,"-$1").toLowerCase());if(this.tfm){for(t in this.tfm)s[t]=this.tfm[t];s.svg&&(s.renderTransform(),r.setAttribute("data-svg-origin",this.svgo||"")),(e=f())&&e.isStart||i[j]||(D(i),s.zOrigin&&i[R]&&(i[R]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},k=function(e,t){var n={target:e,props:[],revert:I,save:B};return e._gsap||d.os.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(e){return n.save(e)}),n},F=function(e,t){var n=s.createElementNS?s.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):s.createElement(e);return n&&n.style?n:s.createElement(e)},H=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(g,"-$1").toLowerCase())||i.getPropertyValue(n)||!r&&e(t,q(n)||n,1)||""},Y="O,Moz,ms,Ms,Webkit".split(","),q=function(e,t,n){var r=(t||l).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Y[i]+e in r););return i<0?null:(3===i?"ms":i>=0?Y[i]:"")+e},N=function(){"u">typeof window&&window.document&&(o=(s=window.document).documentElement,l=F("div")||{style:{}},F("div"),R=(j=q(j))+"Origin",l.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",c=!!q("perspective"),f=d.os.core.reverting,a=1)},W=function(e){var t,n=e.ownerSVGElement,r=F("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0);i.style.display="block",r.appendChild(i),o.appendChild(r);try{t=i.getBBox()}catch(e){}return r.removeChild(i),o.removeChild(r),t},V=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},X=function(e){var t,n;try{t=e.getBBox()}catch(r){t=W(e),n=1}return t&&(t.width||t.height)||n||(t=W(e)),!t||t.width||t.x||t.y?t:{x:+V(e,["x","cx","x1"])||0,y:+V(e,["y","cy","y1"])||0,width:0,height:0}},G=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&X(e))},Q=function(e,t){if(t){var n,r=e.style;t in p&&t!==R&&(t=j),r.removeProperty?(("ms"===(n=t.substr(0,2))||"webkit"===t.substr(0,6))&&(t="-"+t),r.removeProperty("--"===n?t:t.replace(g,"-$1").toLowerCase())):r.removeAttribute(t)}},J=function(e,t,n,r,i,s){var o=new d.J7(e._pt,t,n,0,1,s?A:M);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},$={deg:1,rad:1,turn:1},Z={grid:1,flex:1},K=function e(t,n,r,i){var o,a,u,f,c=parseFloat(r)||0,h=(r+"").trim().substr((c+"").length)||"px",m=l.style,v=y.test(n),g="svg"===t.tagName.toLowerCase(),w=(g?"client":"offset")+(v?"Width":"Height"),b="px"===i,x="%"===i;if(i===h||!c||$[i]||$[h])return c;if("px"===h||b||(c=e(t,n,r,"px")),f=t.getCTM&&G(t),(x||"%"===h)&&(p[n]||~n.indexOf("adius")))return o=f?t.getBBox()[v?"width":"height"]:t[w],(0,d.E_)(x?c/o*100:c/100*o);if(m[v?"width":"height"]=100+(b?h:i),a="rem"!==i&&~n.indexOf("adius")||"em"===i&&t.appendChild&&!g?t:t.parentNode,f&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==s&&a.appendChild||(a=s.body),(u=a._gsap)&&x&&u.width&&v&&u.time===d.au.time&&!u.uncache)return(0,d.E_)(c/u.width*100);if(x&&("height"===n||"width"===n)){var S=t.style[n];t.style[n]=100+i,o=t[w],S?t.style[n]=S:Q(t,n)}else(x||"%"===h)&&!Z[H(a,"display")]&&(m.position=H(t,"position")),a===t&&(m.position="static"),a.appendChild(l),o=l[w],a.removeChild(l),m.position="absolute";return v&&x&&((u=(0,d.a0)(a)).time=d.au.time,u.width=a[w]),(0,d.E_)(b?o*c/100:o&&c?100/o*c:0)},ee=function(e,t,n,r){var i;return a||N(),t in b&&"transform"!==t&&~(t=b[t]).indexOf(",")&&(t=t.split(",")[0]),p[t]&&"transform"!==t?(i=ed(e,r),i="transformOrigin"!==t?i[t]:i.svg?i.origin:ep(H(e,R))+" "+i.zOrigin+"px"):(!(i=e.style[t])||"auto"===i||r||~(i+"").indexOf("calc("))&&(i=es[t]&&es[t](e,t,n)||H(e,t)||(0,d.n)(e,t)||+("opacity"===t)),n&&!~(i+"").trim().indexOf(" ")?K(e,t,i,n)+n:i},et=function(e,t,n,r){if(!n||"none"===n){var i=q(t,e,1),s=i&&H(e,i,1);s&&s!==n?(t=i,n=s):"borderColor"===t&&(n=H(e,"borderTopColor"))}var o,a,l,u,f,c,p,h,m,v,g,y=new d.J7(this._pt,e.style,t,0,1,d.l1),w=0,b=0;if(y.b=n,y.e=r,n+="","var(--"===(r+="").substring(0,6)&&(r=H(e,r.substring(4,r.indexOf(")")))),"auto"===r&&(c=e.style[t],e.style[t]=r,r=H(e,t)||r,c?e.style[t]=c:Q(e,t)),o=[n,r],(0,d.Uc)(o),n=o[0],r=o[1],l=n.match(d.vM)||[],(r.match(d.vM)||[]).length){for(;a=d.vM.exec(r);)p=a[0],m=r.substring(w,a.index),f?f=(f+1)%5:("rgba("===m.substr(-5)||"hsla("===m.substr(-5))&&(f=1),p!==(c=l[b++]||"")&&(u=parseFloat(c)||0,g=c.substr((u+"").length),"="===p.charAt(1)&&(p=(0,d.B0)(u,p)+g),h=parseFloat(p),v=p.substr((h+"").length),w=d.vM.lastIndex-v.length,v||(v=v||d.Yz.units[t]||g,w===r.length&&(r+=v,y.e+=v)),g!==v&&(u=K(e,t,c,v)||0),y._pt={_next:y._pt,p:m||1===b?m:",",s:u,c:h-u,m:f&&f<4||"zIndex"===t?Math.round:0});y.c=w<r.length?r.substring(w,r.length):""}else y.r="display"===t&&"none"===r?A:M;return d.Ks.test(r)&&(y.e=0),this._pt=y,y},en={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},er=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return("top"===n||"bottom"===n||"left"===r||"right"===r)&&(e=n,n=r,r=e),t[0]=en[n]||n,t[1]=en[r]||r,t.join(" ")},ei=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n,r,i,s=t.t,o=s.style,a=t.u,l=s._gsap;if("all"===a||!0===a)o.cssText="",r=1;else for(i=(a=a.split(",")).length;--i>-1;)p[n=a[i]]&&(r=1,n="transformOrigin"===n?R:j),Q(s,n);r&&(Q(s,j),l&&(l.svg&&s.removeAttribute("transform"),o.scale=o.rotate=o.translate="none",ed(s,1),l.uncache=1,D(o)))}},es={clearProps:function(e,t,n,r,i){if("isFromStart"!==i.data){var s=e._pt=new d.J7(e._pt,t,n,0,0,ei);return s.u=r,s.pr=-10,s.tween=i,e._props.push(n),1}}},eo=[1,0,0,1,0,0],ea={},el=function(e){return"matrix(1, 0, 0, 1, 0, 0)"===e||"none"===e||!e},eu=function(e){var t=H(e,j);return el(t)?eo:t.substr(7).match(d.vX).map(d.E_)},ef=function(e,t){var n,r,i,s,a=e._gsap||(0,d.a0)(e),l=e.style,u=eu(e);return a.svg&&e.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(i=e.transform.baseVal.consolidate().matrix).a,i.b,i.c,i.d,i.e,i.f]).join(",")?eo:u:(u!==eo||e.offsetParent||e===o||a.svg||(i=l.display,l.display="block",(n=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(s=1,r=e.nextElementSibling,o.appendChild(e)),u=eu(e),i?l.display=i:Q(e,"display"),s&&(r?n.insertBefore(e,r):n?n.appendChild(e):o.removeChild(e))),t&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},ec=function(e,t,n,r,i,s){var o,a,l,u,f=e._gsap,c=i||ef(e,!0),d=f.xOrigin||0,p=f.yOrigin||0,h=f.xOffset||0,m=f.yOffset||0,v=c[0],g=c[1],y=c[2],w=c[3],b=c[4],x=c[5],S=t.split(" "),_=parseFloat(S[0])||0,E=parseFloat(S[1])||0;n?c!==eo&&(a=v*w-g*y)&&(l=w/a*_+-y/a*E+(y*x-w*b)/a,u=-g/a*_+v/a*E-(v*x-g*b)/a,_=l,E=u):(_=(o=X(e)).x+(~S[0].indexOf("%")?_/100*o.width:_),E=o.y+(~(S[1]||S[0]).indexOf("%")?E/100*o.height:E)),r||!1!==r&&f.smooth?(f.xOffset=h+((b=_-d)*v+(x=E-p)*y)-b,f.yOffset=m+(b*g+x*w)-x):f.xOffset=f.yOffset=0,f.xOrigin=_,f.yOrigin=E,f.smooth=!!r,f.origin=t,f.originIsAbsolute=!!n,e.style[R]="0px 0px",s&&(J(s,f,"xOrigin",d,_),J(s,f,"yOrigin",p,E),J(s,f,"xOffset",h,f.xOffset),J(s,f,"yOffset",m,f.yOffset)),e.setAttribute("data-svg-origin",_+" "+E)},ed=function(e,t){var n=e._gsap||new d.n6(e);if("x"in n&&!t&&!n.uncache)return n;var r,i,s,o,a,l,u,f,p,g,y,w,b,x,S,_,E,O,M,A,z,P,L,C,T,U,B,D,I,k,F,Y,q=e.style,N=n.scaleX<0,W=getComputedStyle(e),V=H(e,R)||"0";return r=i=s=l=u=f=p=g=y=0,o=a=1,n.svg=!!(e.getCTM&&G(e)),W.translate&&(("none"!==W.translate||"none"!==W.scale||"none"!==W.rotate)&&(q[j]=("none"!==W.translate?"translate3d("+(W.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==W.rotate?"rotate("+W.rotate+") ":"")+("none"!==W.scale?"scale("+W.scale.split(" ").join(",")+") ":"")+("none"!==W[j]?W[j]:"")),q.scale=q.rotate=q.translate="none"),x=ef(e,n.svg),n.svg&&(n.uncache?(T=e.getBBox(),V=n.xOrigin-T.x+"px "+(n.yOrigin-T.y)+"px",C=""):C=!t&&e.getAttribute("data-svg-origin"),ec(e,C||V,!!C||n.originIsAbsolute,!1!==n.smooth,x)),w=n.xOrigin||0,b=n.yOrigin||0,x!==eo&&(O=x[0],M=x[1],A=x[2],z=x[3],r=P=x[4],i=L=x[5],6===x.length?(o=Math.sqrt(O*O+M*M),a=Math.sqrt(z*z+A*A),l=O||M?v(M,O)*h:0,(p=A||z?v(A,z)*h+l:0)&&(a*=Math.abs(Math.cos(p*m))),n.svg&&(r-=w-(w*O+b*A),i-=b-(w*M+b*z))):(Y=x[6],k=x[7],B=x[8],D=x[9],I=x[10],F=x[11],r=x[12],i=x[13],s=x[14],u=(S=v(Y,I))*h,S&&(C=P*(_=Math.cos(-S))+B*(E=Math.sin(-S)),T=L*_+D*E,U=Y*_+I*E,B=-(P*E)+B*_,D=-(L*E)+D*_,I=-(Y*E)+I*_,F=-(k*E)+F*_,P=C,L=T,Y=U),f=(S=v(-A,I))*h,S&&(C=O*(_=Math.cos(-S))-B*(E=Math.sin(-S)),T=M*_-D*E,U=A*_-I*E,F=z*E+F*_,O=C,M=T,A=U),l=(S=v(M,O))*h,S&&(C=O*(_=Math.cos(S))+M*(E=Math.sin(S)),T=P*_+L*E,M=M*_-O*E,L=L*_-P*E,O=C,P=T),u&&Math.abs(u)+Math.abs(l)>359.9&&(u=l=0,f=180-f),o=(0,d.E_)(Math.sqrt(O*O+M*M+A*A)),a=(0,d.E_)(Math.sqrt(L*L+Y*Y)),p=Math.abs(S=v(P,L))>2e-4?S*h:0,y=F?1/(F<0?-F:F):0),n.svg&&(C=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!el(H(e,j)),C&&e.setAttribute("transform",C))),Math.abs(p)>90&&270>Math.abs(p)&&(N?(o*=-1,p+=l<=0?180:-180,l+=l<=0?180:-180):(a*=-1,p+=p<=0?180:-180)),t=t||n.uncache,n.x=r-((n.xPercent=r&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-r)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+"px",n.y=i-((n.yPercent=i&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-i)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+"px",n.z=s+"px",n.scaleX=(0,d.E_)(o),n.scaleY=(0,d.E_)(a),n.rotation=(0,d.E_)(l)+"deg",n.rotationX=(0,d.E_)(u)+"deg",n.rotationY=(0,d.E_)(f)+"deg",n.skewX=p+"deg",n.skewY=g+"deg",n.transformPerspective=y+"px",(n.zOrigin=parseFloat(V.split(" ")[2])||!t&&n.zOrigin||0)&&(q[R]=ep(V)),n.xOffset=n.yOffset=0,n.force3D=d.Yz.force3D,n.renderTransform=n.svg?ey:c?eg:em,n.uncache=0,n},ep=function(e){return(e=e.split(" "))[0]+" "+e[1]},eh=function(e,t,n){var r=(0,d.l_)(t);return(0,d.E_)(parseFloat(t)+parseFloat(K(e,"x",n+"px",r)))+r},em=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,eg(e,t)},ev="0deg",eg=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,s=n.x,o=n.y,a=n.z,l=n.rotation,u=n.rotationY,f=n.rotationX,c=n.skewX,d=n.skewY,p=n.scaleX,h=n.scaleY,v=n.transformPerspective,g=n.force3D,y=n.target,w=n.zOrigin,b="",x="auto"===g&&e&&1!==e||!0===g;if(w&&(f!==ev||u!==ev)){var S,_=parseFloat(u)*m,E=Math.sin(_),O=Math.cos(_);s=eh(y,s,-(E*(S=Math.cos(_=parseFloat(f)*m))*w)),o=eh(y,o,-(-Math.sin(_)*w)),a=eh(y,a,-(O*S*w)+w)}"0px"!==v&&(b+="perspective("+v+") "),(r||i)&&(b+="translate("+r+"%, "+i+"%) "),(x||"0px"!==s||"0px"!==o||"0px"!==a)&&(b+="0px"!==a||x?"translate3d("+s+", "+o+", "+a+") ":"translate("+s+", "+o+") "),l!==ev&&(b+="rotate("+l+") "),u!==ev&&(b+="rotateY("+u+") "),f!==ev&&(b+="rotateX("+f+") "),(c!==ev||d!==ev)&&(b+="skew("+c+", "+d+") "),(1!==p||1!==h)&&(b+="scale("+p+", "+h+") "),y.style[j]=b||"translate(0, 0)"},ey=function(e,t){var n,r,i,s,o,a=t||this,l=a.xPercent,u=a.yPercent,f=a.x,c=a.y,p=a.rotation,h=a.skewX,v=a.skewY,g=a.scaleX,y=a.scaleY,w=a.target,b=a.xOrigin,x=a.yOrigin,S=a.xOffset,_=a.yOffset,E=a.forceCSS,O=parseFloat(f),M=parseFloat(c);p=parseFloat(p),h=parseFloat(h),(v=parseFloat(v))&&(h+=v=parseFloat(v),p+=v),p||h?(p*=m,h*=m,n=Math.cos(p)*g,r=Math.sin(p)*g,i=-(Math.sin(p-h)*y),s=Math.cos(p-h)*y,h&&(v*=m,i*=o=Math.sqrt(1+(o=Math.tan(h-v))*o),s*=o,v&&(n*=o=Math.sqrt(1+(o=Math.tan(v))*o),r*=o)),n=(0,d.E_)(n),r=(0,d.E_)(r),i=(0,d.E_)(i),s=(0,d.E_)(s)):(n=g,s=y,r=i=0),(O&&!~(f+"").indexOf("px")||M&&!~(c+"").indexOf("px"))&&(O=K(w,"x",f,"px"),M=K(w,"y",c,"px")),(b||x||S||_)&&(O=(0,d.E_)(O+b-(b*n+x*i)+S),M=(0,d.E_)(M+x-(b*r+x*s)+_)),(l||u)&&(o=w.getBBox(),O=(0,d.E_)(O+l/100*o.width),M=(0,d.E_)(M+u/100*o.height)),o="matrix("+n+","+r+","+i+","+s+","+O+","+M+")",w.setAttribute("transform",o),E&&(w.style[j]=o)},ew=function(e,t,n,r,i){var s,o,a=(0,d.vQ)(i),l=parseFloat(i)*(a&&~i.indexOf("rad")?h:1)-r,u=r+l+"deg";return a&&("short"===(s=i.split("_")[1])&&(l%=360)!=l%180&&(l+=l<0?360:-360),"cw"===s&&l<0?l=(l+36e9)%360-360*~~(l/360):"ccw"===s&&l>0&&(l=(l-36e9)%360-360*~~(l/360))),e._pt=o=new d.J7(e._pt,t,n,r,l,S),o.e=u,o.u="deg",e._props.push(n),o},eb=function(e,t){for(var n in t)e[n]=t[n];return e},ex=function(e,t,n){var r,i,s,o,a,l,u,f=eb({},n._gsap),c=n.style;for(i in f.svg?(s=n.getAttribute("transform"),n.setAttribute("transform",""),c[j]=t,r=ed(n,1),Q(n,j),n.setAttribute("transform",s)):(s=getComputedStyle(n)[j],c[j]=t,r=ed(n,1),c[j]=s),p)(s=f[i])!==(o=r[i])&&0>"perspective,force3D,transformOrigin,svgOrigin".indexOf(i)&&(a=(0,d.l_)(s)!==(u=(0,d.l_)(o))?K(n,i,s,u):parseFloat(s),l=parseFloat(o),e._pt=new d.J7(e._pt,r,i,a,l-a,x),e._pt.u=u||0,e._props.push(i));eb(r,f)};(0,d.fA)("padding,margin,Width,Radius",function(e,t){var n="Right",r="Bottom",i="Left",s=(t<3?["Top",n,r,i]:["Top"+i,"Top"+n,r+n,r+i]).map(function(n){return t<2?e+n:"border"+n+e});es[t>1?"border"+e:e]=function(e,t,n,r,i){var o,a;if(arguments.length<4)return 5===(a=(o=s.map(function(t){return ee(e,t,n)})).join(" ")).split(o[0]).length?o[0]:a;o=(r+"").split(" "),a={},s.forEach(function(e,t){return a[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,a,i)}});var eS={name:"css",register:N,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var s,o,l,u,f,c,h,m,v,g,y,S,M,A,z,P,L,C=this._props,T=e.style,U=n.vars.startAt;for(h in a||N(),this.styles=this.styles||k(e),P=this.styles.props,this.tween=n,t)if("autoRound"!==h&&(o=t[h],!(d.wU[h]&&(0,d.Zm)(h,t,n,r,e,i)))){if(f=typeof o,c=es[h],"function"===f&&(f=typeof(o=o.call(n,r,e,i))),"string"===f&&~o.indexOf("random(")&&(o=(0,d.Vy)(o)),c)c(this,e,h,o,n)&&(z=1);else if("--"===h.substr(0,2))s=(getComputedStyle(e).getPropertyValue(h)+"").trim(),o+="",d.qA.lastIndex=0,!d.qA.test(s)&&(m=(0,d.l_)(s),(v=(0,d.l_)(o))?m!==v&&(s=K(e,h,s,v)+v):m&&(o+=m)),this.add(T,"setProperty",s,o,r,i,0,0,h),C.push(h),P.push(h,0,T[h]);else if("undefined"!==f){if(U&&h in U?(s="function"==typeof U[h]?U[h].call(n,r,e,i):U[h],(0,d.vQ)(s)&&~s.indexOf("random(")&&(s=(0,d.Vy)(s)),(0,d.l_)(s+"")||"auto"===s||(s+=d.Yz.units[h]||(0,d.l_)(ee(e,h))||""),"="===(s+"").charAt(1)&&(s=ee(e,h))):s=ee(e,h),u=parseFloat(s),(g="string"===f&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),l=parseFloat(o),h in b&&("autoAlpha"===h&&(1===u&&"hidden"===ee(e,"visibility")&&l&&(u=0),P.push("visibility",0,T.visibility),J(this,T,"visibility",u?"inherit":"hidden",l?"inherit":"hidden",!l)),"scale"!==h&&"transform"!==h&&~(h=b[h]).indexOf(",")&&(h=h.split(",")[0])),y=h in p){if(this.styles.save(h),L=o,"string"===f&&"var(--"===o.substring(0,6)){if("calc("===(o=H(e,o.substring(4,o.indexOf(")")))).substring(0,5)){var B=e.style.perspective;e.style.perspective=o,o=H(e,"perspective"),B?e.style.perspective=B:Q(e,"perspective")}l=parseFloat(o)}if(S||((M=e._gsap).renderTransform&&!t.parseTransform||ed(e,t.parseTransform),A=!1!==t.smoothOrigin&&M.smooth,(S=this._pt=new d.J7(this._pt,T,j,0,1,M.renderTransform,M,0,-1)).dep=1),"scale"===h)this._pt=new d.J7(this._pt,M,"scaleY",M.scaleY,(g?(0,d.B0)(M.scaleY,g+l):l)-M.scaleY||0,x),this._pt.u=0,C.push("scaleY",h),h+="X";else if("transformOrigin"===h){P.push(R,0,T[R]),o=er(o),M.svg?ec(e,o,0,A,0,this):((v=parseFloat(o.split(" ")[2])||0)!==M.zOrigin&&J(this,M,"zOrigin",M.zOrigin,v),J(this,T,h,ep(s),ep(o)));continue}else if("svgOrigin"===h){ec(e,o,1,A,0,this);continue}else if(h in ea){ew(this,M,h,u,g?(0,d.B0)(u,g+o):o);continue}else if("smoothOrigin"===h){J(this,M,"smooth",M.smooth,o);continue}else if("force3D"===h){M[h]=o;continue}else if("transform"===h){ex(this,o,e);continue}}else h in T||(h=q(h)||h);if(y||(l||0===l)&&(u||0===u)&&!w.test(o)&&h in T)m=(s+"").substr((u+"").length),l||(l=0),v=(0,d.l_)(o)||(h in d.Yz.units?d.Yz.units[h]:m),m!==v&&(u=K(e,h,s,v)),this._pt=new d.J7(this._pt,y?M:T,h,u,(g?(0,d.B0)(u,g+l):l)-u,!y&&("px"===v||"zIndex"===h)&&!1!==t.autoRound?O:x),this._pt.u=v||0,y&&L!==o?(this._pt.b=s,this._pt.e=L,this._pt.r=E):m!==v&&"%"!==v&&(this._pt.b=s,this._pt.r=_);else if(h in T)et.call(this,e,h,s,g?g+o:o);else if(h in e)this.add(e,h,s||e[h],g?g+o:o,r,i);else if("parseTransform"!==h){(0,d.dg)(h,o);continue}y||(h in T?P.push(h,0,T[h]):"function"==typeof e[h]?P.push(h,2,e[h]()):P.push(h,1,s||e[h])),C.push(h)}}z&&(0,d.St)(this)},render:function(e,t){if(t.tween._time||!f())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ee,aliases:b,getSetter:function(e,t,n){var r=b[t];return r&&0>r.indexOf(",")&&(t=r),t in p&&t!==R&&(e._gsap.x||ee(e,"x"))?n&&u===n?"scale"===t?C:L:(u=n||{},"scale"===t?T:U):e.style&&!(0,d.OF)(e.style[t])?z:~t.indexOf("-")?P:(0,d.Dx)(e,t)},core:{_removeProperty:Q,_getMatrix:ef}};d.os.utils.checkPrefix=q,d.os.core.getStyleSaver=k,r="rotation,rotationX,rotationY,skewX,skewY",i=(0,d.fA)("x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+r+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(e){p[e]=1}),(0,d.fA)(r,function(e){d.Yz.units[e]="deg",ea[e]=1}),b[i[13]]="x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+r,(0,d.fA)("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(e){var t=e.split(":");b[t[1]]=i[t[0]]}),(0,d.fA)("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){d.Yz.units[e]="px"}),d.os.registerPlugin(eS);var e_=d.os.registerPlugin(eS)||d.os;e_.core.Tween},6275:(e,t,n)=>{n.d(t,{Hl:()=>c});var r=n(1320),i=n(2115),s=n(9625);function o(e,t){let n;return(...r)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...r),t)}}let a=["x","y","top","bottom","left","right","width","height"];var l=n(4400),u=n(5155);function f({ref:e,children:t,fallback:n,resize:l,style:c,gl:d,events:p=r.g,eventSource:h,eventPrefix:m,shadows:v,linear:g,flat:y,legacy:w,orthographic:b,frameloop:x,dpr:S,performance:_,raycaster:E,camera:O,scene:M,onPointerMissed:A,onCreated:z,...P}){i.useMemo(()=>(0,r.e)(s),[]);let L=(0,r.u)(),[C,T]=function({debounce:e,scroll:t,polyfill:n,offsetSize:r}={debounce:0,scroll:!1,offsetSize:!1}){var s,l,u;let f=n||("u"<typeof window?class{}:window.ResizeObserver);if(!f)throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");let[c,d]=(0,i.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),p=(0,i.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:c,orientationHandler:null}),h=e?"number"==typeof e?e:e.scroll:null,m=e?"number"==typeof e?e:e.resize:null,v=(0,i.useRef)(!1);(0,i.useEffect)(()=>(v.current=!0,()=>void(v.current=!1)));let[g,y,w]=(0,i.useMemo)(()=>{let e=()=>{let e,t;if(!p.current.element)return;let{left:n,top:i,width:s,height:o,bottom:l,right:u,x:f,y:c}=p.current.element.getBoundingClientRect(),h={left:n,top:i,width:s,height:o,bottom:l,right:u,x:f,y:c};p.current.element instanceof HTMLElement&&r&&(h.height=p.current.element.offsetHeight,h.width=p.current.element.offsetWidth),Object.freeze(h),v.current&&(e=p.current.lastBounds,t=h,!a.every(n=>e[n]===t[n]))&&d(p.current.lastBounds=h)};return[e,m?o(e,m):e,h?o(e,h):e]},[d,r,h,m]);function b(){p.current.scrollContainers&&(p.current.scrollContainers.forEach(e=>e.removeEventListener("scroll",w,!0)),p.current.scrollContainers=null),p.current.resizeObserver&&(p.current.resizeObserver.disconnect(),p.current.resizeObserver=null),p.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",p.current.orientationHandler))}function x(){p.current.element&&(p.current.resizeObserver=new f(w),p.current.resizeObserver.observe(p.current.element),t&&p.current.scrollContainers&&p.current.scrollContainers.forEach(e=>e.addEventListener("scroll",w,{capture:!0,passive:!0})),p.current.orientationHandler=()=>{w()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",p.current.orientationHandler))}return s=w,l=!!t,(0,i.useEffect)(()=>{if(l)return window.addEventListener("scroll",s,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",s,!0)},[s,l]),u=y,(0,i.useEffect)(()=>(window.addEventListener("resize",u),()=>void window.removeEventListener("resize",u)),[u]),(0,i.useEffect)(()=>{b(),x()},[t,w,y]),(0,i.useEffect)(()=>b,[]),[e=>{e&&e!==p.current.element&&(b(),p.current.element=e,p.current.scrollContainers=function e(t){let n=[];if(!t||t===document.body)return n;let{overflow:r,overflowX:i,overflowY:s}=window.getComputedStyle(t);return[r,i,s].some(e=>"auto"===e||"scroll"===e)&&n.push(t),[...n,...e(t.parentElement)]}(e),x())},c,g]}({scroll:!0,debounce:{scroll:50,resize:0},...l}),U=i.useRef(null),j=i.useRef(null);i.useImperativeHandle(e,()=>U.current);let R=(0,r.a)(A),[B,D]=i.useState(!1),[I,k]=i.useState(!1);if(B)throw B;if(I)throw I;let F=i.useRef(null),[H,Y]=(0,r.b)(),q=i.useRef(null),N=()=>h?(0,r.i)(h)?h.current:h:j.current;(0,r.c)(()=>{let e=U.current;T.width>0&&T.height>0&&e&&(F.current||(F.current=(0,r.d)(e)),F.current.configure({gl:d,scene:M,events:p,shadows:v,linear:g,flat:y,legacy:w,orthographic:b,frameloop:x,dpr:S,performance:_,raycaster:E,camera:O,size:T,onPointerMissed:(...e)=>null==R.current?void 0:R.current(...e),onCreated:e=>{var t;q.current=e,null==e.events.connect||e.events.connect(null!=(t=N())?t:j.current),m&&e.setEvents({compute:(e,t)=>{let n=e[m+"X"],r=e[m+"Y"];t.pointer.set(n/t.size.width*2-1,-(2*(r/t.size.height))+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),null==z||z(e)}}).catch(k),"fulfilled"===F.current.ready.status?F.current.render((0,u.jsx)(L,{children:(0,u.jsx)(r.E,{set:k,children:(0,u.jsx)(i.Suspense,{fallback:(0,u.jsx)(r.B,{set:D}),children:null!=t?t:null})})})):"pending"===F.current.ready.status&&Y(F.current.ready))}),i.useEffect(()=>{var e;let t=null==(e=q.current)?void 0:e.get(),n=N();t&&n&&t.events.connected!==n&&(null==t.events.connect||t.events.connect(n))}),i.useEffect(()=>{let e=U.current;if(e)return()=>(0,r.f)(e)},[]);let W=h?"none":"auto";return(0,u.jsxs)("div",{ref:j,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:W,...c},...P,children:[(0,u.jsx)("div",{ref:C,style:{width:"100%",height:"100%"},children:(0,u.jsx)("canvas",{ref:U,style:{display:"block"},children:n})}),H]})}function c(e){return(0,u.jsx)(l.Af,{children:(0,u.jsx)(f,{...e})})}n(8745)},7930:(e,t)=>{function n(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,i=e[r];if(0<s(i,t))e[r]=t,e[n]=i,n=r;else break}}function r(e){return 0===e.length?null:e[0]}function i(e){if(0===e.length)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,i=e.length,o=i>>>1;r<o;){var a=2*(r+1)-1,l=e[a],u=a+1,f=e[u];if(0>s(l,n))u<i&&0>s(f,l)?(e[r]=f,e[u]=n,r=u):(e[r]=l,e[a]=n,r=a);else if(u<i&&0>s(f,n))e[r]=f,e[u]=n,r=u;else break}}return t}function s(e,t){var n=e.sortIndex-t.sortIndex;return 0!==n?n:e.id-t.id}if(t.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var o,a=performance;t.unstable_now=function(){return a.now()}}else{var l=Date,u=l.now();t.unstable_now=function(){return l.now()-u}}var f=[],c=[],d=1,p=null,h=3,m=!1,v=!1,g=!1,y=!1,w="function"==typeof setTimeout?setTimeout:null,b="function"==typeof clearTimeout?clearTimeout:null,x="u">typeof setImmediate?setImmediate:null;function S(e){for(var t=r(c);null!==t;){if(null===t.callback)i(c);else if(t.startTime<=e)i(c),t.sortIndex=t.expirationTime,n(f,t);else break;t=r(c)}}function _(e){if(g=!1,S(e),!v)if(null!==r(f))v=!0,E||(E=!0,o());else{var t=r(c);null!==t&&T(_,t.startTime-e)}}var E=!1,O=-1,M=5,A=-1;function z(){return!!y||!(t.unstable_now()-A<M)}function P(){if(y=!1,E){var e=t.unstable_now();A=e;var n=!0;try{e:{v=!1,g&&(g=!1,b(O),O=-1),m=!0;var s=h;try{t:{for(S(e),p=r(f);null!==p&&!(p.expirationTime>e&&z());){var a=p.callback;if("function"==typeof a){p.callback=null,h=p.priorityLevel;var l=a(p.expirationTime<=e);if(e=t.unstable_now(),"function"==typeof l){p.callback=l,S(e),n=!0;break t}p===r(f)&&i(f),S(e)}else i(f);p=r(f)}if(null!==p)n=!0;else{var u=r(c);null!==u&&T(_,u.startTime-e),n=!1}}break e}finally{p=null,h=s,m=!1}}}finally{n?o():E=!1}}}if("function"==typeof x)o=function(){x(P)};else if("u">typeof MessageChannel){var L=new MessageChannel,C=L.port2;L.port1.onmessage=P,o=function(){C.postMessage(null)}}else o=function(){w(P,0)};function T(e,n){O=w(function(){e(t.unstable_now())},n)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_next=function(e){switch(h){case 1:case 2:case 3:var t=3;break;default:t=h}var n=h;h=t;try{return e()}finally{h=n}},t.unstable_requestPaint=function(){y=!0},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=h;h=e;try{return t()}finally{h=n}},t.unstable_scheduleCallback=function(e,i,s){var a=t.unstable_now();switch(s="object"==typeof s&&null!==s&&"number"==typeof(s=s.delay)&&0<s?a+s:a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=0x3fffffff;break;case 4:l=1e4;break;default:l=5e3}return l=s+l,e={id:d++,callback:i,priorityLevel:e,startTime:s,expirationTime:l,sortIndex:-1},s>a?(e.sortIndex=s,n(c,e),null===r(f)&&e===r(c)&&(g?(b(O),O=-1):g=!0,T(_,s-a))):(e.sortIndex=l,n(f,e),v||m||(v=!0,E||(E=!0,o()))),e},t.unstable_shouldYield=z,t.unstable_wrapCallback=function(e){var t=h;return function(){var n=h;h=t;try{return e.apply(this,arguments)}finally{h=n}}}},8039:(e,t,n)=>{e.exports=n(5538)},8745:(e,t,n)=>{e.exports=n(7930)},9326:(e,t,n)=>{n.d(t,{DY:()=>o,IU:()=>l,uv:()=>a});let r=[];function i(e,t,n=(e,t)=>e===t){if(e===t)return!0;if(!e||!t)return!1;let r=e.length;if(t.length!==r)return!1;for(let i=0;i<r;i++)if(!n(e[i],t[i]))return!1;return!0}function s(e,t=null,n=!1,o={}){for(let s of(null===t&&(t=[e]),r))if(i(t,s.keys,s.equal)){if(n)return;if(Object.prototype.hasOwnProperty.call(s,"error"))throw s.error;if(Object.prototype.hasOwnProperty.call(s,"response"))return o.lifespan&&o.lifespan>0&&(s.timeout&&clearTimeout(s.timeout),s.timeout=setTimeout(s.remove,o.lifespan)),s.response;if(!n)throw s.promise}let a={keys:t,equal:o.equal,remove:()=>{let e=r.indexOf(a);-1!==e&&r.splice(e,1)},promise:("object"==typeof e&&"function"==typeof e.then?e:e(...t)).then(e=>{a.response=e,o.lifespan&&o.lifespan>0&&(a.timeout=setTimeout(a.remove,o.lifespan))}).catch(e=>a.error=e)};if(r.push(a),!n)throw a.promise}let o=(e,t,n)=>s(e,t,!1,n),a=(e,t,n)=>void s(e,t,!0,n),l=e=>{if(void 0===e||0===e.length)r.splice(0,r.length);else{let t=r.find(t=>i(e,t.keys,t.equal));t&&t.remove()}}},9617:(e,t,n)=>{var r=n(2115),i=n(8039),s="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},o=i.useSyncExternalStore,a=r.useRef,l=r.useEffect,u=r.useMemo,f=r.useDebugValue;t.useSyncExternalStoreWithSelector=function(e,t,n,r,i){var c=a(null);if(null===c.current){var d={hasValue:!1,value:null};c.current=d}else d=c.current;var p=o(e,(c=u(function(){function e(e){if(!l){if(l=!0,o=e,e=r(e),void 0!==i&&d.hasValue){var t=d.value;if(i(t,e))return a=t}return a=e}if(t=a,s(o,e))return t;var n=r(e);return void 0!==i&&i(t,n)?(o=e,t):(o=e,a=n)}var o,a,l=!1,u=void 0===n?null:n;return[function(){return e(t())},null===u?void 0:function(){return e(u())}]},[t,n,r,i]))[0],c[1]);return l(function(){d.hasValue=!0,d.value=p},[p]),f(p),p}}}]);