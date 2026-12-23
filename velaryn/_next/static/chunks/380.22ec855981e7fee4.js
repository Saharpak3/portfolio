"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[380],{602:(e,t,r)=>{r.d(t,{zo:()=>a});var n=r(2115),i=r(5269),o=r(1320);let s=e=>e===Object(e)&&!Array.isArray(e)&&"function"!=typeof e;function a(e,t){let r=(0,o.D)(e=>e.gl),a=(0,o.H)(i.Tap,s(e)?Object.values(e):e);return(0,n.useLayoutEffect)(()=>{null==t||t(a)},[t]),(0,n.useEffect)(()=>{if("initTexture"in r){let e=[];Array.isArray(a)?e=a:a instanceof i.gPd?e=[a]:s(a)&&(e=Object.values(a)),e.forEach(e=>{e instanceof i.gPd&&r.initTexture(e)})}},[r,a]),(0,n.useMemo)(()=>{if(!s(e))return a;{let t={},r=0;for(let n in e)t[n]=a[r++];return t}},[e,a])}a.preload=e=>o.H.preload(i.Tap,e),a.clear=e=>o.H.clear(i.Tap,e)},1501:(e,t,r)=>{r.d(t,{h:()=>u});var n=r(2115),i=r(4577),o=r(5867);let{useSyncExternalStoreWithSelector:s}=i,a=e=>e,l=(e,t)=>{let r=(0,o.y)(e),i=(e,i=t)=>(function(e,t=a,r){let i=s(e.subscribe,e.getState,e.getInitialState,t,r);return n.useDebugValue(i),i})(r,e,i);return Object.assign(i,r),i},u=(e,t)=>e?l(e,t):l},3283:(e,t,r)=>{let n,i;r.d(t,{N:()=>U});var o=r(5672),s=r(2115),a=r(5269),l=r(1320);let u=new a.NRn,c=new a.Pq0;class f extends a.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new a.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new a.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let r=new a.LuO(t,6,1);return this.setAttribute("instanceStart",new a.eHs(r,3,0)),this.setAttribute("instanceEnd",new a.eHs(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let r;e instanceof Float32Array?r=e:Array.isArray(e)&&(r=new Float32Array(e));let n=new a.LuO(r,2*t,1);return this.setAttribute("instanceColorStart",new a.eHs(n,t,0)),this.setAttribute("instanceColorEnd",new a.eHs(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new a.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new a.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),u.setFromBufferAttribute(t),this.boundingBox.union(u))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new a.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let r=this.boundingSphere.center;this.boundingBox.getCenter(r);let n=0;for(let i=0,o=e.count;i<o;i++)c.fromBufferAttribute(e,i),n=Math.max(n,r.distanceToSquared(c)),c.fromBufferAttribute(t,i),n=Math.max(n,r.distanceToSquared(c));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var d=r(9625);let p=parseInt(a.sPf.replace(/\D+/g,""));class h extends a.BKk{constructor(e){super({type:"LineMaterial",uniforms:a.LlO.clone(a.LlO.merge([d.UniformsLib.common,d.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new a.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let m=p>=125?"uv1":"uv2",v=new a.IUQ,g=new a.Pq0,y=new a.Pq0,b=new a.IUQ,x=new a.IUQ,w=new a.IUQ,E=new a.Pq0,S=new a.kn4,_=new a.cZY,O=new a.Pq0,M=new a.NRn,A=new a.iyt,P=new a.IUQ;function z(e,t,r){return P.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),P.multiplyScalar(1/P.w),P.x=i/r.width,P.y=i/r.height,P.applyMatrix4(e.projectionMatrixInverse),P.multiplyScalar(1/P.w),Math.abs(Math.max(P.x,P.y))}class T extends a.eaF{constructor(e=new f,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,i=0,o=t.count;e<o;e++,i+=2)g.fromBufferAttribute(t,e),y.fromBufferAttribute(r,e),n[i]=0===i?0:n[i-1],n[i+1]=n[i]+g.distanceTo(y);let i=new a.LuO(n,2,1);return e.setAttribute("instanceDistanceStart",new a.eHs(i,1,0)),e.setAttribute("instanceDistanceEnd",new a.eHs(i,1,1)),this}raycast(e,t){let r,o,s=this.material.worldUnits,l=e.camera;null!==l||s||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let u=void 0!==e.params.Line2&&e.params.Line2.threshold||0;n=e.ray;let c=this.matrixWorld,f=this.geometry,d=this.material;if(i=d.linewidth+u,null===f.boundingSphere&&f.computeBoundingSphere(),A.copy(f.boundingSphere).applyMatrix4(c),s)r=.5*i;else{let e=Math.max(l.near,A.distanceToPoint(n.origin));r=z(l,e,d.resolution)}if(A.radius+=r,!1!==n.intersectsSphere(A)){if(null===f.boundingBox&&f.computeBoundingBox(),M.copy(f.boundingBox).applyMatrix4(c),s)o=.5*i;else{let e=Math.max(l.near,M.distanceToPoint(n.origin));o=z(l,e,d.resolution)}M.expandByScalar(o),!1!==n.intersectsBox(M)&&(s?function(e,t){let r=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,l=o.attributes.instanceEnd,u=Math.min(o.instanceCount,s.count);for(let o=0;o<u;o++){_.start.fromBufferAttribute(s,o),_.end.fromBufferAttribute(l,o),_.applyMatrix4(r);let u=new a.Pq0,c=new a.Pq0;n.distanceSqToSegment(_.start,_.end,c,u),c.distanceTo(u)<.5*i&&t.push({point:c,pointOnLine:u,distance:n.origin.distanceTo(c),object:e,face:null,faceIndex:o,uv:null,[m]:null})}}(this,t):function(e,t,r){let o=t.projectionMatrix,s=e.material.resolution,l=e.matrixWorld,u=e.geometry,c=u.attributes.instanceStart,f=u.attributes.instanceEnd,d=Math.min(u.instanceCount,c.count),p=-t.near;n.at(1,w),w.w=1,w.applyMatrix4(t.matrixWorldInverse),w.applyMatrix4(o),w.multiplyScalar(1/w.w),w.x*=s.x/2,w.y*=s.y/2,w.z=0,E.copy(w),S.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<d;t++){if(b.fromBufferAttribute(c,t),x.fromBufferAttribute(f,t),b.w=1,x.w=1,b.applyMatrix4(S),x.applyMatrix4(S),b.z>p&&x.z>p)continue;if(b.z>p){let e=b.z-x.z,t=(b.z-p)/e;b.lerp(x,t)}else if(x.z>p){let e=x.z-b.z,t=(x.z-p)/e;x.lerp(b,t)}b.applyMatrix4(o),x.applyMatrix4(o),b.multiplyScalar(1/b.w),x.multiplyScalar(1/x.w),b.x*=s.x/2,b.y*=s.y/2,x.x*=s.x/2,x.y*=s.y/2,_.start.copy(b),_.start.z=0,_.end.copy(x),_.end.z=0;let u=_.closestPointToPointParameter(E,!0);_.at(u,O);let d=a.cj9.lerp(b.z,x.z,u),h=d>=-1&&d<=1,v=E.distanceTo(O)<.5*i;if(h&&v){_.start.fromBufferAttribute(c,t),_.end.fromBufferAttribute(f,t),_.start.applyMatrix4(l),_.end.applyMatrix4(l);let i=new a.Pq0,o=new a.Pq0;n.distanceSqToSegment(_.start,_.end,o,i),r.push({point:o,pointOnLine:i,distance:n.origin.distanceTo(o),object:e,face:null,faceIndex:t,uv:null,[m]:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(v),this.material.uniforms.resolution.value.set(v.z,v.w))}}class L extends f{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,r=new Float32Array(2*t);for(let n=0;n<t;n+=3)r[2*n]=e[n],r[2*n+1]=e[n+1],r[2*n+2]=e[n+2],r[2*n+3]=e[n+3],r[2*n+4]=e[n+4],r[2*n+5]=e[n+5];return super.setPositions(r),this}setColors(e,t=3){let r=e.length-t,n=new Float32Array(2*r);if(3===t)for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];else for(let i=0;i<r;i+=t)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5],n[2*i+6]=e[i+6],n[2*i+7]=e[i+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class C extends T{constructor(e=new L,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let U=s.forwardRef(function({points:e,color:t=0xffffff,vertexColors:r,linewidth:n,lineWidth:i,segments:u,dashed:c,...d},p){var m,v;let g=(0,l.D)(e=>e.size),y=s.useMemo(()=>u?new T:new C,[u]),[b]=s.useState(()=>new h),x=(null==r||null==(m=r[0])?void 0:m.length)===4?4:3,w=s.useMemo(()=>{let n=u?new f:new L,i=e.map(e=>{let t=Array.isArray(e);return e instanceof a.Pq0||e instanceof a.IUQ?[e.x,e.y,e.z]:e instanceof a.I9Y?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(i.flat()),r){t=0xffffff;let e=r.map(e=>e instanceof a.Q1f?e.toArray():e);n.setColors(e.flat(),x)}return n},[e,u,r,x]);return s.useLayoutEffect(()=>{y.computeLineDistances()},[e,y]),s.useLayoutEffect(()=>{c?b.defines.USE_DASH="":delete b.defines.USE_DASH,b.needsUpdate=!0},[c,b]),s.useEffect(()=>()=>{w.dispose(),b.dispose()},[w]),s.createElement("primitive",(0,o.A)({object:y,ref:p},d),s.createElement("primitive",{object:w,attach:"geometry"}),s.createElement("primitive",(0,o.A)({object:b,attach:"material",color:t,vertexColors:!!r,resolution:[g.width,g.height],linewidth:null!=(v=null!=n?n:i)?v:1,dashed:c,transparent:4===x},d)))})},4400:(e,t,r)=>{r.d(t,{Af:()=>u,Nz:()=>s,u5:()=>c,y3:()=>p});var n,i,o=r(2115);function s(e,t,r){if(!e)return;if(!0===r(e))return e;let n=t?e.return:e.child;for(;n;){let e=s(n,t,r);if(e)return e;n=t?null:n.sibling}}function a(e){try{return Object.defineProperties(e,{_currentRenderer:{get:()=>null,set(){}},_currentRenderer2:{get:()=>null,set(){}}})}catch(t){return e}}"u">typeof window&&((null==(n=window.document)?void 0:n.createElement)||(null==(i=window.navigator)?void 0:i.product)==="ReactNative")?o.useLayoutEffect:o.useEffect;let l=a(o.createContext(null));class u extends o.Component{render(){return o.createElement(l.Provider,{value:this._reactInternals},this.props.children)}}function c(){let e=o.useContext(l);if(null===e)throw Error("its-fine: useFiber must be called within a <FiberProvider />!");let t=o.useId();return o.useMemo(()=>{for(let r of[e,null==e?void 0:e.alternate]){if(!r)continue;let e=s(r,!1,e=>{let r=e.memoizedState;for(;r;){if(r.memoizedState===t)return!0;r=r.next}});if(e)return e}},[e,t])}let f=Symbol.for("react.context"),d=e=>null!==e&&"object"==typeof e&&"$$typeof"in e&&e.$$typeof===f;function p(){let e=function(){let e=c(),[t]=o.useState(()=>new Map);t.clear();let r=e;for(;r;){let e=r.type;d(e)&&e!==l&&!t.has(e)&&t.set(e,o.use(a(e))),r=r.return}return t}();return o.useMemo(()=>Array.from(e.keys()).reduce((t,r)=>n=>o.createElement(t,null,o.createElement(r.Provider,{...n,value:e.get(r)})),e=>o.createElement(u,{...e})),[e])}},4577:(e,t,r)=>{e.exports=r(9617)},5538:(e,t,r)=>{var n=r(2115),i="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},o=n.useState,s=n.useEffect,a=n.useLayoutEffect,l=n.useDebugValue;function u(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!i(e,r)}catch(e){return!0}}var c="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var r=t(),n=o({inst:{value:r,getSnapshot:t}}),i=n[0].inst,c=n[1];return a(function(){i.value=r,i.getSnapshot=t,u(i)&&c({inst:i})},[e,r,t]),s(function(){return u(i)&&c({inst:i}),e(function(){u(i)&&c({inst:i})})},[e]),l(r),r};t.useSyncExternalStore=void 0!==n.useSyncExternalStore?n.useSyncExternalStore:c},5672:(e,t,r)=>{r.d(t,{A:()=>n});function n(){return(n=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(null,arguments)}},5911:(e,t,r)=>{r.d(t,{Ay:()=>eS});var n,i,o,s,a,l,u,c,f,d=r(3888),p={},h=180/Math.PI,m=Math.PI/180,v=Math.atan2,g=/([A-Z])/g,y=/(left|right|width|margin|padding|x)/i,b=/[\s,\(]\S/,x={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},w=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},E=function(e,t){return t.set(t.t,t.p,1===e?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},S=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_=function(e,t){return t.set(t.t,t.p,1===e?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},O=function(e,t){var r=t.s+t.c*e;t.set(t.t,t.p,~~(r+(r<0?-.5:.5))+t.u,t)},M=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},A=function(e,t){return t.set(t.t,t.p,1!==e?t.b:t.e,t)},P=function(e,t,r){return e.style[t]=r},z=function(e,t,r){return e.style.setProperty(t,r)},T=function(e,t,r){return e._gsap[t]=r},L=function(e,t,r){return e._gsap.scaleX=e._gsap.scaleY=r},C=function(e,t,r,n,i){var o=e._gsap;o.scaleX=o.scaleY=r,o.renderTransform(i,o)},U=function(e,t,r,n,i){var o=e._gsap;o[t]=r,o.renderTransform(i,o)},B="transform",R=B+"Origin",H=function e(t,r){var n=this,i=this.target,o=i.style,s=i._gsap;if(t in p&&o){if(this.tfm=this.tfm||{},"transform"===t)return x.transform.split(",").forEach(function(t){return e.call(n,t,r)});if(~(t=x[t]||t).indexOf(",")?t.split(",").forEach(function(e){return n.tfm[e]=ee(i,e)}):this.tfm[t]=s.x?s[t]:ee(i,t),t===R&&(this.tfm.zOrigin=s.zOrigin),this.props.indexOf(B)>=0)return;s.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(R,r,"")),t=B}(o||r)&&this.props.push(t,r,o[t])},j=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},I=function(){var e,t,r=this.props,n=this.target,i=n.style,o=n._gsap;for(e=0;e<r.length;e+=3)r[e+1]?2===r[e+1]?n[r[e]](r[e+2]):n[r[e]]=r[e+2]:r[e+2]?i[r[e]]=r[e+2]:i.removeProperty("--"===r[e].substr(0,2)?r[e]:r[e].replace(g,"-$1").toLowerCase());if(this.tfm){for(t in this.tfm)o[t]=this.tfm[t];o.svg&&(o.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),(e=c())&&e.isStart||i[B]||(j(i),o.zOrigin&&i[R]&&(i[R]+=" "+o.zOrigin+"px",o.zOrigin=0,o.renderTransform()),o.uncache=1)}},k=function(e,t){var r={target:e,props:[],revert:I,save:H};return e._gsap||d.os.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(e){return r.save(e)}),r},D=function(e,t){var r=o.createElementNS?o.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):o.createElement(e);return r&&r.style?r:o.createElement(e)},F=function e(t,r,n){var i=getComputedStyle(t);return i[r]||i.getPropertyValue(r.replace(g,"-$1").toLowerCase())||i.getPropertyValue(r)||!n&&e(t,N(r)||r,1)||""},W="O,Moz,ms,Ms,Webkit".split(","),N=function(e,t,r){var n=(t||l).style,i=5;if(e in n&&!r)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(W[i]+e in n););return i<0?null:(3===i?"ms":i>=0?W[i]:"")+e},G=function(){"u">typeof window&&window.document&&(s=(o=window.document).documentElement,l=D("div")||{style:{}},D("div"),R=(B=N(B))+"Origin",l.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",f=!!N("perspective"),c=d.os.core.reverting,a=1)},Y=function(e){var t,r=e.ownerSVGElement,n=D("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0);i.style.display="block",n.appendChild(i),s.appendChild(n);try{t=i.getBBox()}catch(e){}return n.removeChild(i),s.removeChild(n),t},q=function(e,t){for(var r=t.length;r--;)if(e.hasAttribute(t[r]))return e.getAttribute(t[r])},X=function(e){var t,r;try{t=e.getBBox()}catch(n){t=Y(e),r=1}return t&&(t.width||t.height)||r||(t=Y(e)),!t||t.width||t.x||t.y?t:{x:+q(e,["x","cx","x1"])||0,y:+q(e,["y","cy","y1"])||0,width:0,height:0}},V=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&X(e))},$=function(e,t){if(t){var r,n=e.style;t in p&&t!==R&&(t=B),n.removeProperty?(("ms"===(r=t.substr(0,2))||"webkit"===t.substr(0,6))&&(t="-"+t),n.removeProperty("--"===r?t:t.replace(g,"-$1").toLowerCase())):n.removeAttribute(t)}},J=function(e,t,r,n,i,o){var s=new d.J7(e._pt,t,r,0,1,o?A:M);return e._pt=s,s.b=n,s.e=i,e._props.push(r),s},Q={deg:1,rad:1,turn:1},Z={grid:1,flex:1},K=function e(t,r,n,i){var s,a,u,c,f=parseFloat(n)||0,h=(n+"").trim().substr((f+"").length)||"px",m=l.style,v=y.test(r),g="svg"===t.tagName.toLowerCase(),b=(g?"client":"offset")+(v?"Width":"Height"),x="px"===i,w="%"===i;if(i===h||!f||Q[i]||Q[h])return f;if("px"===h||x||(f=e(t,r,n,"px")),c=t.getCTM&&V(t),(w||"%"===h)&&(p[r]||~r.indexOf("adius")))return s=c?t.getBBox()[v?"width":"height"]:t[b],(0,d.E_)(w?f/s*100:f/100*s);if(m[v?"width":"height"]=100+(x?h:i),a="rem"!==i&&~r.indexOf("adius")||"em"===i&&t.appendChild&&!g?t:t.parentNode,c&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==o&&a.appendChild||(a=o.body),(u=a._gsap)&&w&&u.width&&v&&u.time===d.au.time&&!u.uncache)return(0,d.E_)(f/u.width*100);if(w&&("height"===r||"width"===r)){var E=t.style[r];t.style[r]=100+i,s=t[b],E?t.style[r]=E:$(t,r)}else(w||"%"===h)&&!Z[F(a,"display")]&&(m.position=F(t,"position")),a===t&&(m.position="static"),a.appendChild(l),s=l[b],a.removeChild(l),m.position="absolute";return v&&w&&((u=(0,d.a0)(a)).time=d.au.time,u.width=a[b]),(0,d.E_)(x?s*f/100:s&&f?100/s*f:0)},ee=function(e,t,r,n){var i;return a||G(),t in x&&"transform"!==t&&~(t=x[t]).indexOf(",")&&(t=t.split(",")[0]),p[t]&&"transform"!==t?(i=ed(e,n),i="transformOrigin"!==t?i[t]:i.svg?i.origin:ep(F(e,R))+" "+i.zOrigin+"px"):(!(i=e.style[t])||"auto"===i||n||~(i+"").indexOf("calc("))&&(i=eo[t]&&eo[t](e,t,r)||F(e,t)||(0,d.n)(e,t)||+("opacity"===t)),r&&!~(i+"").trim().indexOf(" ")?K(e,t,i,r)+r:i},et=function(e,t,r,n){if(!r||"none"===r){var i=N(t,e,1),o=i&&F(e,i,1);o&&o!==r?(t=i,r=o):"borderColor"===t&&(r=F(e,"borderTopColor"))}var s,a,l,u,c,f,p,h,m,v,g,y=new d.J7(this._pt,e.style,t,0,1,d.l1),b=0,x=0;if(y.b=r,y.e=n,r+="","var(--"===(n+="").substring(0,6)&&(n=F(e,n.substring(4,n.indexOf(")")))),"auto"===n&&(f=e.style[t],e.style[t]=n,n=F(e,t)||n,f?e.style[t]=f:$(e,t)),s=[r,n],(0,d.Uc)(s),r=s[0],n=s[1],l=r.match(d.vM)||[],(n.match(d.vM)||[]).length){for(;a=d.vM.exec(n);)p=a[0],m=n.substring(b,a.index),c?c=(c+1)%5:("rgba("===m.substr(-5)||"hsla("===m.substr(-5))&&(c=1),p!==(f=l[x++]||"")&&(u=parseFloat(f)||0,g=f.substr((u+"").length),"="===p.charAt(1)&&(p=(0,d.B0)(u,p)+g),h=parseFloat(p),v=p.substr((h+"").length),b=d.vM.lastIndex-v.length,v||(v=v||d.Yz.units[t]||g,b===n.length&&(n+=v,y.e+=v)),g!==v&&(u=K(e,t,f,v)||0),y._pt={_next:y._pt,p:m||1===x?m:",",s:u,c:h-u,m:c&&c<4||"zIndex"===t?Math.round:0});y.c=b<n.length?n.substring(b,n.length):""}else y.r="display"===t&&"none"===n?A:M;return d.Ks.test(n)&&(y.e=0),this._pt=y,y},er={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},en=function(e){var t=e.split(" "),r=t[0],n=t[1]||"50%";return("top"===r||"bottom"===r||"left"===n||"right"===n)&&(e=r,r=n,n=e),t[0]=er[r]||r,t[1]=er[n]||n,t.join(" ")},ei=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var r,n,i,o=t.t,s=o.style,a=t.u,l=o._gsap;if("all"===a||!0===a)s.cssText="",n=1;else for(i=(a=a.split(",")).length;--i>-1;)p[r=a[i]]&&(n=1,r="transformOrigin"===r?R:B),$(o,r);n&&($(o,B),l&&(l.svg&&o.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",ed(o,1),l.uncache=1,j(s)))}},eo={clearProps:function(e,t,r,n,i){if("isFromStart"!==i.data){var o=e._pt=new d.J7(e._pt,t,r,0,0,ei);return o.u=n,o.pr=-10,o.tween=i,e._props.push(r),1}}},es=[1,0,0,1,0,0],ea={},el=function(e){return"matrix(1, 0, 0, 1, 0, 0)"===e||"none"===e||!e},eu=function(e){var t=F(e,B);return el(t)?es:t.substr(7).match(d.vX).map(d.E_)},ec=function(e,t){var r,n,i,o,a=e._gsap||(0,d.a0)(e),l=e.style,u=eu(e);return a.svg&&e.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(i=e.transform.baseVal.consolidate().matrix).a,i.b,i.c,i.d,i.e,i.f]).join(",")?es:u:(u!==es||e.offsetParent||e===s||a.svg||(i=l.display,l.display="block",(r=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(o=1,n=e.nextElementSibling,s.appendChild(e)),u=eu(e),i?l.display=i:$(e,"display"),o&&(n?r.insertBefore(e,n):r?r.appendChild(e):s.removeChild(e))),t&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},ef=function(e,t,r,n,i,o){var s,a,l,u,c=e._gsap,f=i||ec(e,!0),d=c.xOrigin||0,p=c.yOrigin||0,h=c.xOffset||0,m=c.yOffset||0,v=f[0],g=f[1],y=f[2],b=f[3],x=f[4],w=f[5],E=t.split(" "),S=parseFloat(E[0])||0,_=parseFloat(E[1])||0;r?f!==es&&(a=v*b-g*y)&&(l=b/a*S+-y/a*_+(y*w-b*x)/a,u=-g/a*S+v/a*_-(v*w-g*x)/a,S=l,_=u):(S=(s=X(e)).x+(~E[0].indexOf("%")?S/100*s.width:S),_=s.y+(~(E[1]||E[0]).indexOf("%")?_/100*s.height:_)),n||!1!==n&&c.smooth?(c.xOffset=h+((x=S-d)*v+(w=_-p)*y)-x,c.yOffset=m+(x*g+w*b)-w):c.xOffset=c.yOffset=0,c.xOrigin=S,c.yOrigin=_,c.smooth=!!n,c.origin=t,c.originIsAbsolute=!!r,e.style[R]="0px 0px",o&&(J(o,c,"xOrigin",d,S),J(o,c,"yOrigin",p,_),J(o,c,"xOffset",h,c.xOffset),J(o,c,"yOffset",m,c.yOffset)),e.setAttribute("data-svg-origin",S+" "+_)},ed=function(e,t){var r=e._gsap||new d.n6(e);if("x"in r&&!t&&!r.uncache)return r;var n,i,o,s,a,l,u,c,p,g,y,b,x,w,E,S,_,O,M,A,P,z,T,L,C,U,H,j,I,k,D,W,N=e.style,G=r.scaleX<0,Y=getComputedStyle(e),q=F(e,R)||"0";return n=i=o=l=u=c=p=g=y=0,s=a=1,r.svg=!!(e.getCTM&&V(e)),Y.translate&&(("none"!==Y.translate||"none"!==Y.scale||"none"!==Y.rotate)&&(N[B]=("none"!==Y.translate?"translate3d("+(Y.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==Y.rotate?"rotate("+Y.rotate+") ":"")+("none"!==Y.scale?"scale("+Y.scale.split(" ").join(",")+") ":"")+("none"!==Y[B]?Y[B]:"")),N.scale=N.rotate=N.translate="none"),w=ec(e,r.svg),r.svg&&(r.uncache?(C=e.getBBox(),q=r.xOrigin-C.x+"px "+(r.yOrigin-C.y)+"px",L=""):L=!t&&e.getAttribute("data-svg-origin"),ef(e,L||q,!!L||r.originIsAbsolute,!1!==r.smooth,w)),b=r.xOrigin||0,x=r.yOrigin||0,w!==es&&(O=w[0],M=w[1],A=w[2],P=w[3],n=z=w[4],i=T=w[5],6===w.length?(s=Math.sqrt(O*O+M*M),a=Math.sqrt(P*P+A*A),l=O||M?v(M,O)*h:0,(p=A||P?v(A,P)*h+l:0)&&(a*=Math.abs(Math.cos(p*m))),r.svg&&(n-=b-(b*O+x*A),i-=x-(b*M+x*P))):(W=w[6],k=w[7],H=w[8],j=w[9],I=w[10],D=w[11],n=w[12],i=w[13],o=w[14],u=(E=v(W,I))*h,E&&(L=z*(S=Math.cos(-E))+H*(_=Math.sin(-E)),C=T*S+j*_,U=W*S+I*_,H=-(z*_)+H*S,j=-(T*_)+j*S,I=-(W*_)+I*S,D=-(k*_)+D*S,z=L,T=C,W=U),c=(E=v(-A,I))*h,E&&(L=O*(S=Math.cos(-E))-H*(_=Math.sin(-E)),C=M*S-j*_,U=A*S-I*_,D=P*_+D*S,O=L,M=C,A=U),l=(E=v(M,O))*h,E&&(L=O*(S=Math.cos(E))+M*(_=Math.sin(E)),C=z*S+T*_,M=M*S-O*_,T=T*S-z*_,O=L,z=C),u&&Math.abs(u)+Math.abs(l)>359.9&&(u=l=0,c=180-c),s=(0,d.E_)(Math.sqrt(O*O+M*M+A*A)),a=(0,d.E_)(Math.sqrt(T*T+W*W)),p=Math.abs(E=v(z,T))>2e-4?E*h:0,y=D?1/(D<0?-D:D):0),r.svg&&(L=e.getAttribute("transform"),r.forceCSS=e.setAttribute("transform","")||!el(F(e,B)),L&&e.setAttribute("transform",L))),Math.abs(p)>90&&270>Math.abs(p)&&(G?(s*=-1,p+=l<=0?180:-180,l+=l<=0?180:-180):(a*=-1,p+=p<=0?180:-180)),t=t||r.uncache,r.x=n-((r.xPercent=n&&(!t&&r.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-n)?-50:0)))?e.offsetWidth*r.xPercent/100:0)+"px",r.y=i-((r.yPercent=i&&(!t&&r.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-i)?-50:0)))?e.offsetHeight*r.yPercent/100:0)+"px",r.z=o+"px",r.scaleX=(0,d.E_)(s),r.scaleY=(0,d.E_)(a),r.rotation=(0,d.E_)(l)+"deg",r.rotationX=(0,d.E_)(u)+"deg",r.rotationY=(0,d.E_)(c)+"deg",r.skewX=p+"deg",r.skewY=g+"deg",r.transformPerspective=y+"px",(r.zOrigin=parseFloat(q.split(" ")[2])||!t&&r.zOrigin||0)&&(N[R]=ep(q)),r.xOffset=r.yOffset=0,r.force3D=d.Yz.force3D,r.renderTransform=r.svg?ey:f?eg:em,r.uncache=0,r},ep=function(e){return(e=e.split(" "))[0]+" "+e[1]},eh=function(e,t,r){var n=(0,d.l_)(t);return(0,d.E_)(parseFloat(t)+parseFloat(K(e,"x",r+"px",n)))+n},em=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,eg(e,t)},ev="0deg",eg=function(e,t){var r=t||this,n=r.xPercent,i=r.yPercent,o=r.x,s=r.y,a=r.z,l=r.rotation,u=r.rotationY,c=r.rotationX,f=r.skewX,d=r.skewY,p=r.scaleX,h=r.scaleY,v=r.transformPerspective,g=r.force3D,y=r.target,b=r.zOrigin,x="",w="auto"===g&&e&&1!==e||!0===g;if(b&&(c!==ev||u!==ev)){var E,S=parseFloat(u)*m,_=Math.sin(S),O=Math.cos(S);o=eh(y,o,-(_*(E=Math.cos(S=parseFloat(c)*m))*b)),s=eh(y,s,-(-Math.sin(S)*b)),a=eh(y,a,-(O*E*b)+b)}"0px"!==v&&(x+="perspective("+v+") "),(n||i)&&(x+="translate("+n+"%, "+i+"%) "),(w||"0px"!==o||"0px"!==s||"0px"!==a)&&(x+="0px"!==a||w?"translate3d("+o+", "+s+", "+a+") ":"translate("+o+", "+s+") "),l!==ev&&(x+="rotate("+l+") "),u!==ev&&(x+="rotateY("+u+") "),c!==ev&&(x+="rotateX("+c+") "),(f!==ev||d!==ev)&&(x+="skew("+f+", "+d+") "),(1!==p||1!==h)&&(x+="scale("+p+", "+h+") "),y.style[B]=x||"translate(0, 0)"},ey=function(e,t){var r,n,i,o,s,a=t||this,l=a.xPercent,u=a.yPercent,c=a.x,f=a.y,p=a.rotation,h=a.skewX,v=a.skewY,g=a.scaleX,y=a.scaleY,b=a.target,x=a.xOrigin,w=a.yOrigin,E=a.xOffset,S=a.yOffset,_=a.forceCSS,O=parseFloat(c),M=parseFloat(f);p=parseFloat(p),h=parseFloat(h),(v=parseFloat(v))&&(h+=v=parseFloat(v),p+=v),p||h?(p*=m,h*=m,r=Math.cos(p)*g,n=Math.sin(p)*g,i=-(Math.sin(p-h)*y),o=Math.cos(p-h)*y,h&&(v*=m,i*=s=Math.sqrt(1+(s=Math.tan(h-v))*s),o*=s,v&&(r*=s=Math.sqrt(1+(s=Math.tan(v))*s),n*=s)),r=(0,d.E_)(r),n=(0,d.E_)(n),i=(0,d.E_)(i),o=(0,d.E_)(o)):(r=g,o=y,n=i=0),(O&&!~(c+"").indexOf("px")||M&&!~(f+"").indexOf("px"))&&(O=K(b,"x",c,"px"),M=K(b,"y",f,"px")),(x||w||E||S)&&(O=(0,d.E_)(O+x-(x*r+w*i)+E),M=(0,d.E_)(M+w-(x*n+w*o)+S)),(l||u)&&(s=b.getBBox(),O=(0,d.E_)(O+l/100*s.width),M=(0,d.E_)(M+u/100*s.height)),s="matrix("+r+","+n+","+i+","+o+","+O+","+M+")",b.setAttribute("transform",s),_&&(b.style[B]=s)},eb=function(e,t,r,n,i){var o,s,a=(0,d.vQ)(i),l=parseFloat(i)*(a&&~i.indexOf("rad")?h:1)-n,u=n+l+"deg";return a&&("short"===(o=i.split("_")[1])&&(l%=360)!=l%180&&(l+=l<0?360:-360),"cw"===o&&l<0?l=(l+36e9)%360-360*~~(l/360):"ccw"===o&&l>0&&(l=(l-36e9)%360-360*~~(l/360))),e._pt=s=new d.J7(e._pt,t,r,n,l,E),s.e=u,s.u="deg",e._props.push(r),s},ex=function(e,t){for(var r in t)e[r]=t[r];return e},ew=function(e,t,r){var n,i,o,s,a,l,u,c=ex({},r._gsap),f=r.style;for(i in c.svg?(o=r.getAttribute("transform"),r.setAttribute("transform",""),f[B]=t,n=ed(r,1),$(r,B),r.setAttribute("transform",o)):(o=getComputedStyle(r)[B],f[B]=t,n=ed(r,1),f[B]=o),p)(o=c[i])!==(s=n[i])&&0>"perspective,force3D,transformOrigin,svgOrigin".indexOf(i)&&(a=(0,d.l_)(o)!==(u=(0,d.l_)(s))?K(r,i,o,u):parseFloat(o),l=parseFloat(s),e._pt=new d.J7(e._pt,n,i,a,l-a,w),e._pt.u=u||0,e._props.push(i));ex(n,c)};(0,d.fA)("padding,margin,Width,Radius",function(e,t){var r="Right",n="Bottom",i="Left",o=(t<3?["Top",r,n,i]:["Top"+i,"Top"+r,n+r,n+i]).map(function(r){return t<2?e+r:"border"+r+e});eo[t>1?"border"+e:e]=function(e,t,r,n,i){var s,a;if(arguments.length<4)return 5===(a=(s=o.map(function(t){return ee(e,t,r)})).join(" ")).split(s[0]).length?s[0]:a;s=(n+"").split(" "),a={},o.forEach(function(e,t){return a[e]=s[t]=s[t]||s[(t-1)/2|0]}),e.init(t,a,i)}});var eE={name:"css",register:G,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,r,n,i){var o,s,l,u,c,f,h,m,v,g,y,E,M,A,P,z,T,L=this._props,C=e.style,U=r.vars.startAt;for(h in a||G(),this.styles=this.styles||k(e),z=this.styles.props,this.tween=r,t)if("autoRound"!==h&&(s=t[h],!(d.wU[h]&&(0,d.Zm)(h,t,r,n,e,i)))){if(c=typeof s,f=eo[h],"function"===c&&(c=typeof(s=s.call(r,n,e,i))),"string"===c&&~s.indexOf("random(")&&(s=(0,d.Vy)(s)),f)f(this,e,h,s,r)&&(P=1);else if("--"===h.substr(0,2))o=(getComputedStyle(e).getPropertyValue(h)+"").trim(),s+="",d.qA.lastIndex=0,!d.qA.test(o)&&(m=(0,d.l_)(o),(v=(0,d.l_)(s))?m!==v&&(o=K(e,h,o,v)+v):m&&(s+=m)),this.add(C,"setProperty",o,s,n,i,0,0,h),L.push(h),z.push(h,0,C[h]);else if("undefined"!==c){if(U&&h in U?(o="function"==typeof U[h]?U[h].call(r,n,e,i):U[h],(0,d.vQ)(o)&&~o.indexOf("random(")&&(o=(0,d.Vy)(o)),(0,d.l_)(o+"")||"auto"===o||(o+=d.Yz.units[h]||(0,d.l_)(ee(e,h))||""),"="===(o+"").charAt(1)&&(o=ee(e,h))):o=ee(e,h),u=parseFloat(o),(g="string"===c&&"="===s.charAt(1)&&s.substr(0,2))&&(s=s.substr(2)),l=parseFloat(s),h in x&&("autoAlpha"===h&&(1===u&&"hidden"===ee(e,"visibility")&&l&&(u=0),z.push("visibility",0,C.visibility),J(this,C,"visibility",u?"inherit":"hidden",l?"inherit":"hidden",!l)),"scale"!==h&&"transform"!==h&&~(h=x[h]).indexOf(",")&&(h=h.split(",")[0])),y=h in p){if(this.styles.save(h),T=s,"string"===c&&"var(--"===s.substring(0,6)){if("calc("===(s=F(e,s.substring(4,s.indexOf(")")))).substring(0,5)){var H=e.style.perspective;e.style.perspective=s,s=F(e,"perspective"),H?e.style.perspective=H:$(e,"perspective")}l=parseFloat(s)}if(E||((M=e._gsap).renderTransform&&!t.parseTransform||ed(e,t.parseTransform),A=!1!==t.smoothOrigin&&M.smooth,(E=this._pt=new d.J7(this._pt,C,B,0,1,M.renderTransform,M,0,-1)).dep=1),"scale"===h)this._pt=new d.J7(this._pt,M,"scaleY",M.scaleY,(g?(0,d.B0)(M.scaleY,g+l):l)-M.scaleY||0,w),this._pt.u=0,L.push("scaleY",h),h+="X";else if("transformOrigin"===h){z.push(R,0,C[R]),s=en(s),M.svg?ef(e,s,0,A,0,this):((v=parseFloat(s.split(" ")[2])||0)!==M.zOrigin&&J(this,M,"zOrigin",M.zOrigin,v),J(this,C,h,ep(o),ep(s)));continue}else if("svgOrigin"===h){ef(e,s,1,A,0,this);continue}else if(h in ea){eb(this,M,h,u,g?(0,d.B0)(u,g+s):s);continue}else if("smoothOrigin"===h){J(this,M,"smooth",M.smooth,s);continue}else if("force3D"===h){M[h]=s;continue}else if("transform"===h){ew(this,s,e);continue}}else h in C||(h=N(h)||h);if(y||(l||0===l)&&(u||0===u)&&!b.test(s)&&h in C)m=(o+"").substr((u+"").length),l||(l=0),v=(0,d.l_)(s)||(h in d.Yz.units?d.Yz.units[h]:m),m!==v&&(u=K(e,h,o,v)),this._pt=new d.J7(this._pt,y?M:C,h,u,(g?(0,d.B0)(u,g+l):l)-u,!y&&("px"===v||"zIndex"===h)&&!1!==t.autoRound?O:w),this._pt.u=v||0,y&&T!==s?(this._pt.b=o,this._pt.e=T,this._pt.r=_):m!==v&&"%"!==v&&(this._pt.b=o,this._pt.r=S);else if(h in C)et.call(this,e,h,o,g?g+s:s);else if(h in e)this.add(e,h,o||e[h],g?g+s:s,n,i);else if("parseTransform"!==h){(0,d.dg)(h,s);continue}y||(h in C?z.push(h,0,C[h]):"function"==typeof e[h]?z.push(h,2,e[h]()):z.push(h,1,o||e[h])),L.push(h)}}P&&(0,d.St)(this)},render:function(e,t){if(t.tween._time||!c())for(var r=t._pt;r;)r.r(e,r.d),r=r._next;else t.styles.revert()},get:ee,aliases:x,getSetter:function(e,t,r){var n=x[t];return n&&0>n.indexOf(",")&&(t=n),t in p&&t!==R&&(e._gsap.x||ee(e,"x"))?r&&u===r?"scale"===t?L:T:(u=r||{},"scale"===t?C:U):e.style&&!(0,d.OF)(e.style[t])?P:~t.indexOf("-")?z:(0,d.Dx)(e,t)},core:{_removeProperty:$,_getMatrix:ec}};d.os.utils.checkPrefix=N,d.os.core.getStyleSaver=k,n="rotation,rotationX,rotationY,skewX,skewY",i=(0,d.fA)("x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+n+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(e){p[e]=1}),(0,d.fA)(n,function(e){d.Yz.units[e]="deg",ea[e]=1}),x[i[13]]="x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+n,(0,d.fA)("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(e){var t=e.split(":");x[t[1]]=i[t[0]]}),(0,d.fA)("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){d.Yz.units[e]="px"}),d.os.registerPlugin(eE);var eS=d.os.registerPlugin(eE)||d.os;eS.core.Tween},6275:(e,t,r)=>{r.d(t,{Hl:()=>f});var n=r(1320),i=r(2115),o=r(9625);function s(e,t){let r;return(...n)=>{window.clearTimeout(r),r=window.setTimeout(()=>e(...n),t)}}let a=["x","y","top","bottom","left","right","width","height"];var l=r(4400),u=r(5155);function c({ref:e,children:t,fallback:r,resize:l,style:f,gl:d,events:p=n.g,eventSource:h,eventPrefix:m,shadows:v,linear:g,flat:y,legacy:b,orthographic:x,frameloop:w,dpr:E,performance:S,raycaster:_,camera:O,scene:M,onPointerMissed:A,onCreated:P,...z}){i.useMemo(()=>(0,n.e)(o),[]);let T=(0,n.u)(),[L,C]=function({debounce:e,scroll:t,polyfill:r,offsetSize:n}={debounce:0,scroll:!1,offsetSize:!1}){var o,l,u;let c=r||("u"<typeof window?class{}:window.ResizeObserver);if(!c)throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");let[f,d]=(0,i.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),p=(0,i.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:f,orientationHandler:null}),h=e?"number"==typeof e?e:e.scroll:null,m=e?"number"==typeof e?e:e.resize:null,v=(0,i.useRef)(!1);(0,i.useEffect)(()=>(v.current=!0,()=>void(v.current=!1)));let[g,y,b]=(0,i.useMemo)(()=>{let e=()=>{let e,t;if(!p.current.element)return;let{left:r,top:i,width:o,height:s,bottom:l,right:u,x:c,y:f}=p.current.element.getBoundingClientRect(),h={left:r,top:i,width:o,height:s,bottom:l,right:u,x:c,y:f};p.current.element instanceof HTMLElement&&n&&(h.height=p.current.element.offsetHeight,h.width=p.current.element.offsetWidth),Object.freeze(h),v.current&&(e=p.current.lastBounds,t=h,!a.every(r=>e[r]===t[r]))&&d(p.current.lastBounds=h)};return[e,m?s(e,m):e,h?s(e,h):e]},[d,n,h,m]);function x(){p.current.scrollContainers&&(p.current.scrollContainers.forEach(e=>e.removeEventListener("scroll",b,!0)),p.current.scrollContainers=null),p.current.resizeObserver&&(p.current.resizeObserver.disconnect(),p.current.resizeObserver=null),p.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",p.current.orientationHandler))}function w(){p.current.element&&(p.current.resizeObserver=new c(b),p.current.resizeObserver.observe(p.current.element),t&&p.current.scrollContainers&&p.current.scrollContainers.forEach(e=>e.addEventListener("scroll",b,{capture:!0,passive:!0})),p.current.orientationHandler=()=>{b()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",p.current.orientationHandler))}return o=b,l=!!t,(0,i.useEffect)(()=>{if(l)return window.addEventListener("scroll",o,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",o,!0)},[o,l]),u=y,(0,i.useEffect)(()=>(window.addEventListener("resize",u),()=>void window.removeEventListener("resize",u)),[u]),(0,i.useEffect)(()=>{x(),w()},[t,b,y]),(0,i.useEffect)(()=>x,[]),[e=>{e&&e!==p.current.element&&(x(),p.current.element=e,p.current.scrollContainers=function e(t){let r=[];if(!t||t===document.body)return r;let{overflow:n,overflowX:i,overflowY:o}=window.getComputedStyle(t);return[n,i,o].some(e=>"auto"===e||"scroll"===e)&&r.push(t),[...r,...e(t.parentElement)]}(e),w())},f,g]}({scroll:!0,debounce:{scroll:50,resize:0},...l}),U=i.useRef(null),B=i.useRef(null);i.useImperativeHandle(e,()=>U.current);let R=(0,n.a)(A),[H,j]=i.useState(!1),[I,k]=i.useState(!1);if(H)throw H;if(I)throw I;let D=i.useRef(null),[F,W]=(0,n.b)(),N=i.useRef(null),G=()=>h?(0,n.i)(h)?h.current:h:B.current;(0,n.c)(()=>{let e=U.current;C.width>0&&C.height>0&&e&&(D.current||(D.current=(0,n.d)(e)),D.current.configure({gl:d,scene:M,events:p,shadows:v,linear:g,flat:y,legacy:b,orthographic:x,frameloop:w,dpr:E,performance:S,raycaster:_,camera:O,size:C,onPointerMissed:(...e)=>null==R.current?void 0:R.current(...e),onCreated:e=>{var t;N.current=e,null==e.events.connect||e.events.connect(null!=(t=G())?t:B.current),m&&e.setEvents({compute:(e,t)=>{let r=e[m+"X"],n=e[m+"Y"];t.pointer.set(r/t.size.width*2-1,-(2*(n/t.size.height))+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),null==P||P(e)}}).catch(k),"fulfilled"===D.current.ready.status?D.current.render((0,u.jsx)(T,{children:(0,u.jsx)(n.E,{set:k,children:(0,u.jsx)(i.Suspense,{fallback:(0,u.jsx)(n.B,{set:j}),children:null!=t?t:null})})})):"pending"===D.current.ready.status&&W(D.current.ready))}),i.useEffect(()=>{var e;let t=null==(e=N.current)?void 0:e.get(),r=G();t&&r&&t.events.connected!==r&&(null==t.events.connect||t.events.connect(r))}),i.useEffect(()=>{let e=U.current;if(e)return()=>(0,n.f)(e)},[]);let Y=h?"none":"auto";return(0,u.jsxs)("div",{ref:B,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:Y,...f},...z,children:[(0,u.jsx)("div",{ref:L,style:{width:"100%",height:"100%"},children:(0,u.jsx)("canvas",{ref:U,style:{display:"block"},children:r})}),F]})}function f(e){return(0,u.jsx)(l.Af,{children:(0,u.jsx)(c,{...e})})}r(8745)},7930:(e,t)=>{function r(e,t){var r=e.length;for(e.push(t);0<r;){var n=r-1>>>1,i=e[n];if(0<o(i,t))e[n]=t,e[r]=i,r=n;else break}}function n(e){return 0===e.length?null:e[0]}function i(e){if(0===e.length)return null;var t=e[0],r=e.pop();if(r!==t){e[0]=r;for(var n=0,i=e.length,s=i>>>1;n<s;){var a=2*(n+1)-1,l=e[a],u=a+1,c=e[u];if(0>o(l,r))u<i&&0>o(c,l)?(e[n]=c,e[u]=r,n=u):(e[n]=l,e[a]=r,n=a);else if(u<i&&0>o(c,r))e[n]=c,e[u]=r,n=u;else break}}return t}function o(e,t){var r=e.sortIndex-t.sortIndex;return 0!==r?r:e.id-t.id}if(t.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var s,a=performance;t.unstable_now=function(){return a.now()}}else{var l=Date,u=l.now();t.unstable_now=function(){return l.now()-u}}var c=[],f=[],d=1,p=null,h=3,m=!1,v=!1,g=!1,y=!1,b="function"==typeof setTimeout?setTimeout:null,x="function"==typeof clearTimeout?clearTimeout:null,w="u">typeof setImmediate?setImmediate:null;function E(e){for(var t=n(f);null!==t;){if(null===t.callback)i(f);else if(t.startTime<=e)i(f),t.sortIndex=t.expirationTime,r(c,t);else break;t=n(f)}}function S(e){if(g=!1,E(e),!v)if(null!==n(c))v=!0,_||(_=!0,s());else{var t=n(f);null!==t&&C(S,t.startTime-e)}}var _=!1,O=-1,M=5,A=-1;function P(){return!!y||!(t.unstable_now()-A<M)}function z(){if(y=!1,_){var e=t.unstable_now();A=e;var r=!0;try{e:{v=!1,g&&(g=!1,x(O),O=-1),m=!0;var o=h;try{t:{for(E(e),p=n(c);null!==p&&!(p.expirationTime>e&&P());){var a=p.callback;if("function"==typeof a){p.callback=null,h=p.priorityLevel;var l=a(p.expirationTime<=e);if(e=t.unstable_now(),"function"==typeof l){p.callback=l,E(e),r=!0;break t}p===n(c)&&i(c),E(e)}else i(c);p=n(c)}if(null!==p)r=!0;else{var u=n(f);null!==u&&C(S,u.startTime-e),r=!1}}break e}finally{p=null,h=o,m=!1}}}finally{r?s():_=!1}}}if("function"==typeof w)s=function(){w(z)};else if("u">typeof MessageChannel){var T=new MessageChannel,L=T.port2;T.port1.onmessage=z,s=function(){L.postMessage(null)}}else s=function(){b(z,0)};function C(e,r){O=b(function(){e(t.unstable_now())},r)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_next=function(e){switch(h){case 1:case 2:case 3:var t=3;break;default:t=h}var r=h;h=t;try{return e()}finally{h=r}},t.unstable_requestPaint=function(){y=!0},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var r=h;h=e;try{return t()}finally{h=r}},t.unstable_scheduleCallback=function(e,i,o){var a=t.unstable_now();switch(o="object"==typeof o&&null!==o&&"number"==typeof(o=o.delay)&&0<o?a+o:a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=0x3fffffff;break;case 4:l=1e4;break;default:l=5e3}return l=o+l,e={id:d++,callback:i,priorityLevel:e,startTime:o,expirationTime:l,sortIndex:-1},o>a?(e.sortIndex=o,r(f,e),null===n(c)&&e===n(f)&&(g?(x(O),O=-1):g=!0,C(S,o-a))):(e.sortIndex=l,r(c,e),v||m||(v=!0,_||(_=!0,s()))),e},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(e){var t=h;return function(){var r=h;h=t;try{return e.apply(this,arguments)}finally{h=r}}}},8039:(e,t,r)=>{e.exports=r(5538)},8745:(e,t,r)=>{e.exports=r(7930)},8750:(e,t,r)=>{r.d(t,{pP:()=>i});var n=r(5269);function i(e,t=!1){let r=null!==e[0].index,s=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),l={},u={},c=e[0].morphTargetsRelative,f=new n.LoY,d=0;for(let n=0;n<e.length;++n){let i=e[n],o=0;if(r!==(null!==i.index))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let e in i.attributes){if(!s.has(e))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+'. All geometries must have compatible attributes; make sure "'+e+'" attribute exists among all geometries, or in none of them.'),null;void 0===l[e]&&(l[e]=[]),l[e].push(i.attributes[e]),o++}if(o!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". Make sure all geometries have the same number of attributes."),null;if(c!==i.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let e in i.morphAttributes){if(!a.has(e))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+".  .morphAttributes must be consistent throughout all geometries."),null;void 0===u[e]&&(u[e]=[]),u[e].push(i.morphAttributes[e])}if(t){let e;if(r)e=i.index.count;else{if(void 0===i.attributes.position)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". The geometry must have either an index or a position attribute"),null;e=i.attributes.position.count}f.addGroup(d,e,n),d+=e}}if(r){let t=0,r=[];for(let n=0;n<e.length;++n){let i=e[n].index;for(let e=0;e<i.count;++e)r.push(i.getX(e)+t);t+=e[n].attributes.position.count}f.setIndex(r)}for(let e in l){let t=o(l[e]);if(!t)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" attribute."),null;f.setAttribute(e,t)}for(let e in u){let t=u[e][0].length;if(0!==t){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[e]=[];for(let r=0;r<t;++r){let t=[];for(let n=0;n<u[e].length;++n)t.push(u[e][n][r]);let n=o(t);if(!n)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" morphAttribute."),null;f.morphAttributes[e].push(n)}}}return f}function o(e){let t,r,i,o=-1,s=0;for(let n=0;n<e.length;++n){let a=e[n];if(void 0===t&&(t=a.array.constructor),t!==a.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(void 0===r&&(r=a.itemSize),r!==a.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(void 0===i&&(i=a.normalized),i!==a.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(-1===o&&(o=a.gpuType),o!==a.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=a.count*r}let a=new t(s),l=new n.THS(a,r,i),u=0;for(let t=0;t<e.length;++t){let n=e[t];if(n.isInterleavedBufferAttribute){let e=u/r;for(let t=0,i=n.count;t<i;t++)for(let i=0;i<r;i++){let r=n.getComponent(t,i);l.setComponent(t+e,i,r)}}else a.set(n.array,u);u+=n.count*r}return void 0!==o&&(l.gpuType=o),l}},9326:(e,t,r)=>{r.d(t,{DY:()=>s,IU:()=>l,uv:()=>a});let n=[];function i(e,t,r=(e,t)=>e===t){if(e===t)return!0;if(!e||!t)return!1;let n=e.length;if(t.length!==n)return!1;for(let i=0;i<n;i++)if(!r(e[i],t[i]))return!1;return!0}function o(e,t=null,r=!1,s={}){for(let o of(null===t&&(t=[e]),n))if(i(t,o.keys,o.equal)){if(r)return;if(Object.prototype.hasOwnProperty.call(o,"error"))throw o.error;if(Object.prototype.hasOwnProperty.call(o,"response"))return s.lifespan&&s.lifespan>0&&(o.timeout&&clearTimeout(o.timeout),o.timeout=setTimeout(o.remove,s.lifespan)),o.response;if(!r)throw o.promise}let a={keys:t,equal:s.equal,remove:()=>{let e=n.indexOf(a);-1!==e&&n.splice(e,1)},promise:("object"==typeof e&&"function"==typeof e.then?e:e(...t)).then(e=>{a.response=e,s.lifespan&&s.lifespan>0&&(a.timeout=setTimeout(a.remove,s.lifespan))}).catch(e=>a.error=e)};if(n.push(a),!r)throw a.promise}let s=(e,t,r)=>o(e,t,!1,r),a=(e,t,r)=>void o(e,t,!0,r),l=e=>{if(void 0===e||0===e.length)n.splice(0,n.length);else{let t=n.find(t=>i(e,t.keys,t.equal));t&&t.remove()}}},9617:(e,t,r)=>{var n=r(2115),i=r(8039),o="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},s=i.useSyncExternalStore,a=n.useRef,l=n.useEffect,u=n.useMemo,c=n.useDebugValue;t.useSyncExternalStoreWithSelector=function(e,t,r,n,i){var f=a(null);if(null===f.current){var d={hasValue:!1,value:null};f.current=d}else d=f.current;var p=s(e,(f=u(function(){function e(e){if(!l){if(l=!0,s=e,e=n(e),void 0!==i&&d.hasValue){var t=d.value;if(i(t,e))return a=t}return a=e}if(t=a,o(s,e))return t;var r=n(e);return void 0!==i&&i(t,r)?(s=e,t):(s=e,a=r)}var s,a,l=!1,u=void 0===r?null:r;return[function(){return e(t())},null===u?void 0:function(){return e(u())}]},[t,r,n,i]))[0],f[1]);return l(function(){d.hasValue=!0,d.value=p},[p]),c(p),p}},9667:(e,t,r)=>{let n,i;r.d(t,{E:()=>b});var o=r(5672),s=r(2115),a=r(2669),l=r(5269),u=r(1320);let c=new l.Pq0,f=new l.Pq0,d=new l.Pq0,p=new l.I9Y;function h(e,t,r){let n=c.setFromMatrixPosition(e.matrixWorld);n.project(t);let i=r.width/2,o=r.height/2;return[n.x*i+i,-(n.y*o)+o]}let m=e=>1e-10>Math.abs(e)?0:e;function v(e,t,r=""){let n="matrix3d(";for(let r=0;16!==r;r++)n+=m(t[r]*e.elements[r])+(15!==r?",":")");return r+n}let g=(n=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],e=>v(e,n)),y=(i=e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1],(e,t)=>v(e,i(t),"translate(-50%,-50%)")),b=s.forwardRef(({children:e,eps:t=.001,style:r,className:n,prepend:i,center:v,fullscreen:b,portal:x,distanceFactor:w,sprite:E=!1,transform:S=!1,occlude:_,onOcclude:O,castShadow:M,receiveShadow:A,material:P,geometry:z,zIndexRange:T=[0x1000037,0],calculatePosition:L=h,as:C="div",wrapperClass:U,pointerEvents:B="auto",...R},H)=>{let{gl:j,camera:I,scene:k,size:D,raycaster:F,events:W,viewport:N}=(0,u.D)(),[G]=s.useState(()=>document.createElement(C)),Y=s.useRef(null),q=s.useRef(null),X=s.useRef(0),V=s.useRef([0,0]),$=s.useRef(null),J=s.useRef(null),Q=(null==x?void 0:x.current)||W.connected||j.domElement.parentNode,Z=s.useRef(null),K=s.useRef(!1),ee=s.useMemo(()=>{var e;return _&&"blending"!==_||Array.isArray(_)&&_.length&&(e=_[0])&&"object"==typeof e&&"current"in e},[_]);s.useLayoutEffect(()=>{let e=j.domElement;_&&"blending"===_?(e.style.zIndex=`${Math.floor(T[0]/2)}`,e.style.position="absolute",e.style.pointerEvents="none"):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[_]),s.useLayoutEffect(()=>{if(q.current){let e=Y.current=a.createRoot(G);if(k.updateMatrixWorld(),S)G.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let e=L(q.current,I,D);G.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return Q&&(i?Q.prepend(G):Q.appendChild(G)),()=>{Q&&Q.removeChild(G),e.unmount()}}},[Q,S]),s.useLayoutEffect(()=>{U&&(G.className=U)},[U]);let et=s.useMemo(()=>S?{position:"absolute",top:0,left:0,width:D.width,height:D.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:v?"translate3d(-50%,-50%,0)":"none",...b&&{top:-D.height/2,left:-D.width/2,width:D.width,height:D.height},...r},[r,v,b,D,S]),er=s.useMemo(()=>({position:"absolute",pointerEvents:B}),[B]);s.useLayoutEffect(()=>{var t,i;K.current=!1,S?null==(t=Y.current)||t.render(s.createElement("div",{ref:$,style:et},s.createElement("div",{ref:J,style:er},s.createElement("div",{ref:H,className:n,style:r,children:e})))):null==(i=Y.current)||i.render(s.createElement("div",{ref:H,style:et,className:n,children:e}))});let en=s.useRef(!0);(0,u.F)(e=>{if(q.current){I.updateMatrixWorld(),q.current.updateWorldMatrix(!0,!1);let e=S?V.current:L(q.current,I,D);if(S||Math.abs(X.current-I.zoom)>t||Math.abs(V.current[0]-e[0])>t||Math.abs(V.current[1]-e[1])>t){var r;let t,n,i,o,s=(r=q.current,t=c.setFromMatrixPosition(r.matrixWorld),n=f.setFromMatrixPosition(I.matrixWorld),i=t.sub(n),o=I.getWorldDirection(d),i.angleTo(o)>Math.PI/2),a=!1;ee&&(Array.isArray(_)?a=_.map(e=>e.current):"blending"!==_&&(a=[k]));let u=en.current;a?en.current=function(e,t,r,n){let i=c.setFromMatrixPosition(e.matrixWorld),o=i.clone();o.project(t),p.set(o.x,o.y),r.setFromCamera(p,t);let s=r.intersectObjects(n,!0);if(s.length){let e=s[0].distance;return i.distanceTo(r.ray.origin)<e}return!0}(q.current,I,F,a)&&!s:en.current=!s,u!==en.current&&(O?O(!en.current):G.style.display=en.current?"block":"none");let h=Math.floor(T[0]/2),v=_?ee?[T[0],h]:[h-1,0]:T;if(G.style.zIndex=`${function(e,t,r){if(t instanceof l.ubm||t instanceof l.qUd){let n=c.setFromMatrixPosition(e.matrixWorld),i=f.setFromMatrixPosition(t.matrixWorld),o=n.distanceTo(i),s=(r[1]-r[0])/(t.far-t.near),a=r[1]-s*t.far;return Math.round(s*o+a)}}(q.current,I,v)}`,S){let[e,t]=[D.width/2,D.height/2],r=I.projectionMatrix.elements[5]*t,{isOrthographicCamera:n,top:i,left:o,bottom:s,right:a}=I,l=g(I.matrixWorldInverse),u=n?`scale(${r})translate(${m(-(a+o)/2)}px,${m((i+s)/2)}px)`:`translateZ(${r}px)`,c=q.current.matrixWorld;E&&((c=I.matrixWorldInverse.clone().transpose().copyPosition(c).scale(q.current.scale)).elements[3]=c.elements[7]=c.elements[11]=0,c.elements[15]=1),G.style.width=D.width+"px",G.style.height=D.height+"px",G.style.perspective=n?"":`${r}px`,$.current&&J.current&&($.current.style.transform=`${u}${l}translate(${e}px,${t}px)`,J.current.style.transform=y(c,1/((w||10)/400)))}else{let t=void 0===w?1:function(e,t){if(t instanceof l.qUd)return t.zoom;if(!(t instanceof l.ubm))return 1;{let r=c.setFromMatrixPosition(e.matrixWorld),n=f.setFromMatrixPosition(t.matrixWorld);return 1/(2*Math.tan(t.fov*Math.PI/180/2)*r.distanceTo(n))}}(q.current,I)*w;G.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}V.current=e,X.current=I.zoom}}if(!ee&&Z.current&&!K.current)if(S){if($.current){let e=$.current.children[0];if(null!=e&&e.clientWidth&&null!=e&&e.clientHeight){let{isOrthographicCamera:t}=I;if(t||z)R.scale&&(Array.isArray(R.scale)?R.scale instanceof l.Pq0?Z.current.scale.copy(R.scale.clone().divideScalar(1)):Z.current.scale.set(1/R.scale[0],1/R.scale[1],1/R.scale[2]):Z.current.scale.setScalar(1/R.scale));else{let t=(w||10)/400,r=e.clientWidth*t,n=e.clientHeight*t;Z.current.scale.set(r,n,1)}K.current=!0}}}else{let t=G.children[0];if(null!=t&&t.clientWidth&&null!=t&&t.clientHeight){let e=1/N.factor,r=t.clientWidth*e,n=t.clientHeight*e;Z.current.scale.set(r,n,1),K.current=!0}Z.current.lookAt(e.camera.position)}});let ei=s.useMemo(()=>({vertexShader:S?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[S]);return s.createElement("group",(0,o.A)({},R,{ref:q}),_&&!ee&&s.createElement("mesh",{castShadow:M,receiveShadow:A,ref:Z},z||s.createElement("planeGeometry",null),P||s.createElement("shaderMaterial",{side:l.$EB,vertexShader:ei.vertexShader,fragmentShader:ei.fragmentShader})))})}}]);