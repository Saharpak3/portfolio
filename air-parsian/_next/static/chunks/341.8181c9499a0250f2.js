"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[341],{602:(e,t,n)=>{n.d(t,{zo:()=>o});var i=n(2115),r=n(5269),s=n(1320);let a=e=>e===Object(e)&&!Array.isArray(e)&&"function"!=typeof e;function o(e,t){let n=(0,s.D)(e=>e.gl),o=(0,s.H)(r.Tap,a(e)?Object.values(e):e);return(0,i.useLayoutEffect)(()=>{null==t||t(o)},[t]),(0,i.useEffect)(()=>{if("initTexture"in n){let e=[];Array.isArray(o)?e=o:o instanceof r.gPd?e=[o]:a(o)&&(e=Object.values(o)),e.forEach(e=>{e instanceof r.gPd&&n.initTexture(e)})}},[n,o]),(0,i.useMemo)(()=>{if(!a(e))return o;{let t={},n=0;for(let i in e)t[i]=o[n++];return t}},[e,o])}o.preload=e=>s.H.preload(r.Tap,e),o.clear=e=>s.H.clear(r.Tap,e)},3517:(e,t,n)=>{n.d(t,{u:()=>o});var i=n(5672),r=n(2115),s=n(1320),a=n(5269);let o=r.forwardRef(({envMap:e,resolution:t=256,frames:n=1/0,makeDefault:o,children:l,...f},u)=>{let c=(0,s.D)(({set:e})=>e),d=(0,s.D)(({camera:e})=>e),p=(0,s.D)(({size:e})=>e),h=r.useRef(null);r.useImperativeHandle(u,()=>h.current,[]);let m=r.useRef(null),g=function(e){let t=(0,s.D)(e=>e.size),n=(0,s.D)(e=>e.viewport),i="number"==typeof e?e:t.width*n.dpr,o=t.height*n.dpr,l=("number"==typeof e?void 0:e)||{},{samples:f=0,depth:u,...c}=l,d=null!=u?u:l.depthBuffer,p=r.useMemo(()=>{let e=new a.nWS(i,o,{minFilter:a.k6q,magFilter:a.k6q,type:a.ix0,...c});return d&&(e.depthTexture=new a.VCu(i,o,a.RQf)),e.samples=f,e},[]);return r.useLayoutEffect(()=>{p.setSize(i,o),f&&(p.samples=f)},[f,p,i,o]),r.useEffect(()=>()=>p.dispose(),[]),p}(t);r.useLayoutEffect(()=>{f.manual||(h.current.aspect=p.width/p.height)},[p,f]),r.useLayoutEffect(()=>{h.current.updateProjectionMatrix()});let v=0,y=null,x="function"==typeof l;return(0,s.F)(t=>{x&&(1/0===n||v<n)&&(m.current.visible=!1,t.gl.setRenderTarget(g),y=t.scene.background,e&&(t.scene.background=e),t.gl.render(t.scene,h.current),t.scene.background=y,t.gl.setRenderTarget(null),m.current.visible=!0,v++)}),r.useLayoutEffect(()=>{if(o)return c(()=>({camera:h.current})),()=>c(()=>({camera:d}))},[h,o,c]),r.createElement(r.Fragment,null,r.createElement("perspectiveCamera",(0,i.A)({ref:h},f),!x&&l),r.createElement("group",{ref:m},x&&l(g.texture)))})},4170:(e,t,n)=>{n.d(t,{Q:()=>o});var i=n(5672),r=n(2115),s=n(5269),a=n(1320);let o=r.forwardRef(function({children:e,follow:t=!0,lockX:n=!1,lockY:o=!1,lockZ:l=!1,...f},u){let c=r.useRef(null),d=r.useRef(null),p=new s.PTz;return(0,a.F)(({camera:e})=>{if(!t||!d.current)return;let i=c.current.rotation.clone();d.current.updateMatrix(),d.current.updateWorldMatrix(!1,!1),d.current.getWorldQuaternion(p),e.getWorldQuaternion(c.current.quaternion).premultiply(p.invert()),n&&(c.current.rotation.x=i.x),o&&(c.current.rotation.y=i.y),l&&(c.current.rotation.z=i.z)}),r.useImperativeHandle(u,()=>d.current,[]),r.createElement("group",(0,i.A)({ref:d},f),r.createElement("group",{ref:c},e))})},4273:(e,t,n)=>{let i,r;n.d(t,{N:()=>T});var s=n(5672),a=n(2115),o=n(5269),l=n(1320);let f=new o.NRn,u=new o.Pq0;class c extends o.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new o.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new o.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new o.LuO(t,6,1);return this.setAttribute("instanceStart",new o.eHs(n,3,0)),this.setAttribute("instanceEnd",new o.eHs(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let i=new o.LuO(n,2*t,1);return this.setAttribute("instanceColorStart",new o.eHs(i,t,0)),this.setAttribute("instanceColorEnd",new o.eHs(i,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new o.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new o.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),f.setFromBufferAttribute(t),this.boundingBox.union(f))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new o.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)u.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(u)),u.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(u));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var d=n(9625),p=n(4807);class h extends o.BKk{constructor(e){super({type:"LineMaterial",uniforms:o.LlO.clone(o.LlO.merge([d.UniformsLib.common,d.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new o.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${p.r>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let m=p.r>=125?"uv1":"uv2",g=new o.IUQ,v=new o.Pq0,y=new o.Pq0,x=new o.IUQ,w=new o.IUQ,b=new o.IUQ,_=new o.Pq0,S=new o.kn4,E=new o.cZY,O=new o.Pq0,A=new o.NRn,M=new o.iyt,z=new o.IUQ;function L(e,t,n){return z.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),z.multiplyScalar(1/z.w),z.x=r/n.width,z.y=r/n.height,z.applyMatrix4(e.projectionMatrixInverse),z.multiplyScalar(1/z.w),Math.abs(Math.max(z.x,z.y))}class P extends o.eaF{constructor(e=new c,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let e=0,r=0,s=t.count;e<s;e++,r+=2)v.fromBufferAttribute(t,e),y.fromBufferAttribute(n,e),i[r]=0===r?0:i[r-1],i[r+1]=i[r]+v.distanceTo(y);let r=new o.LuO(i,2,1);return e.setAttribute("instanceDistanceStart",new o.eHs(r,1,0)),e.setAttribute("instanceDistanceEnd",new o.eHs(r,1,1)),this}raycast(e,t){let n,s,a=this.material.worldUnits,l=e.camera;null!==l||a||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let f=void 0!==e.params.Line2&&e.params.Line2.threshold||0;i=e.ray;let u=this.matrixWorld,c=this.geometry,d=this.material;if(r=d.linewidth+f,null===c.boundingSphere&&c.computeBoundingSphere(),M.copy(c.boundingSphere).applyMatrix4(u),a)n=.5*r;else{let e=Math.max(l.near,M.distanceToPoint(i.origin));n=L(l,e,d.resolution)}if(M.radius+=n,!1!==i.intersectsSphere(M)){if(null===c.boundingBox&&c.computeBoundingBox(),A.copy(c.boundingBox).applyMatrix4(u),a)s=.5*r;else{let e=Math.max(l.near,A.distanceToPoint(i.origin));s=L(l,e,d.resolution)}A.expandByScalar(s),!1!==i.intersectsBox(A)&&(a?function(e,t){let n=e.matrixWorld,s=e.geometry,a=s.attributes.instanceStart,l=s.attributes.instanceEnd,f=Math.min(s.instanceCount,a.count);for(let s=0;s<f;s++){E.start.fromBufferAttribute(a,s),E.end.fromBufferAttribute(l,s),E.applyMatrix4(n);let f=new o.Pq0,u=new o.Pq0;i.distanceSqToSegment(E.start,E.end,u,f),u.distanceTo(f)<.5*r&&t.push({point:u,pointOnLine:f,distance:i.origin.distanceTo(u),object:e,face:null,faceIndex:s,uv:null,[m]:null})}}(this,t):function(e,t,n){let s=t.projectionMatrix,a=e.material.resolution,l=e.matrixWorld,f=e.geometry,u=f.attributes.instanceStart,c=f.attributes.instanceEnd,d=Math.min(f.instanceCount,u.count),p=-t.near;i.at(1,b),b.w=1,b.applyMatrix4(t.matrixWorldInverse),b.applyMatrix4(s),b.multiplyScalar(1/b.w),b.x*=a.x/2,b.y*=a.y/2,b.z=0,_.copy(b),S.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<d;t++){if(x.fromBufferAttribute(u,t),w.fromBufferAttribute(c,t),x.w=1,w.w=1,x.applyMatrix4(S),w.applyMatrix4(S),x.z>p&&w.z>p)continue;if(x.z>p){let e=x.z-w.z,t=(x.z-p)/e;x.lerp(w,t)}else if(w.z>p){let e=w.z-x.z,t=(w.z-p)/e;w.lerp(x,t)}x.applyMatrix4(s),w.applyMatrix4(s),x.multiplyScalar(1/x.w),w.multiplyScalar(1/w.w),x.x*=a.x/2,x.y*=a.y/2,w.x*=a.x/2,w.y*=a.y/2,E.start.copy(x),E.start.z=0,E.end.copy(w),E.end.z=0;let f=E.closestPointToPointParameter(_,!0);E.at(f,O);let d=o.cj9.lerp(x.z,w.z,f),h=d>=-1&&d<=1,g=_.distanceTo(O)<.5*r;if(h&&g){E.start.fromBufferAttribute(u,t),E.end.fromBufferAttribute(c,t),E.start.applyMatrix4(l),E.end.applyMatrix4(l);let r=new o.Pq0,s=new o.Pq0;i.distanceSqToSegment(E.start,E.end,s,r),n.push({point:s,pointOnLine:r,distance:i.origin.distanceTo(s),object:e,face:null,faceIndex:t,uv:null,[m]:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(g),this.material.uniforms.resolution.value.set(g.z,g.w))}}class C extends c{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,i=new Float32Array(2*n);if(3===t)for(let r=0;r<n;r+=t)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5];else for(let r=0;r<n;r+=t)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5],i[2*r+6]=e[r+6],i[2*r+7]=e[r+7];return super.setColors(i,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class U extends P{constructor(e=new C,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let T=a.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:i,lineWidth:r,segments:f,dashed:u,...d},p){var m,g;let v=(0,l.D)(e=>e.size),y=a.useMemo(()=>f?new P:new U,[f]),[x]=a.useState(()=>new h),w=(null==n||null==(m=n[0])?void 0:m.length)===4?4:3,b=a.useMemo(()=>{let i=f?new c:new C,r=e.map(e=>{let t=Array.isArray(e);return e instanceof o.Pq0||e instanceof o.IUQ?[e.x,e.y,e.z]:e instanceof o.I9Y?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(i.setPositions(r.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof o.Q1f?e.toArray():e);i.setColors(e.flat(),w)}return i},[e,f,n,w]);return a.useLayoutEffect(()=>{y.computeLineDistances()},[e,y]),a.useLayoutEffect(()=>{u?x.defines.USE_DASH="":delete x.defines.USE_DASH,x.needsUpdate=!0},[u,x]),a.useEffect(()=>()=>{b.dispose(),x.dispose()},[b]),a.createElement("primitive",(0,s.A)({object:y,ref:p},d),a.createElement("primitive",{object:b,attach:"geometry"}),a.createElement("primitive",(0,s.A)({object:x,attach:"material",color:t,vertexColors:!!n,resolution:[v.width,v.height],linewidth:null!=(g=null!=i?i:r)?g:1,dashed:u,transparent:4===w},d)))})},4807:(e,t,n)=>{n.d(t,{r:()=>i});let i=parseInt(n(5269).sPf.replace(/\D+/g,""))},5911:(e,t,n)=>{n.d(t,{Ay:()=>eS});var i,r,s,a,o,l,f,u,c,d=n(3888),p={},h=180/Math.PI,m=Math.PI/180,g=Math.atan2,v=/([A-Z])/g,y=/(left|right|width|margin|padding|x)/i,x=/[\s,\(]\S/,w={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},b=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_=function(e,t){return t.set(t.t,t.p,1===e?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},S=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},E=function(e,t){return t.set(t.t,t.p,1===e?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},O=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},A=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},M=function(e,t){return t.set(t.t,t.p,1!==e?t.b:t.e,t)},z=function(e,t,n){return e.style[t]=n},L=function(e,t,n){return e.style.setProperty(t,n)},P=function(e,t,n){return e._gsap[t]=n},C=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},U=function(e,t,n,i,r){var s=e._gsap;s.scaleX=s.scaleY=n,s.renderTransform(r,s)},T=function(e,t,n,i,r){var s=e._gsap;s[t]=n,s.renderTransform(r,s)},B="transform",D=B+"Origin",R=function e(t,n){var i=this,r=this.target,s=r.style,a=r._gsap;if(t in p&&s){if(this.tfm=this.tfm||{},"transform"===t)return w.transform.split(",").forEach(function(t){return e.call(i,t,n)});if(~(t=w[t]||t).indexOf(",")?t.split(",").forEach(function(e){return i.tfm[e]=ee(r,e)}):this.tfm[t]=a.x?a[t]:ee(r,t),t===D&&(this.tfm.zOrigin=a.zOrigin),this.props.indexOf(B)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(D,n,"")),t=B}(s||n)&&this.props.push(t,n,s[t])},F=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},H=function(){var e,t,n=this.props,i=this.target,r=i.style,s=i._gsap;for(e=0;e<n.length;e+=3)n[e+1]?2===n[e+1]?i[n[e]](n[e+2]):i[n[e]]=n[e+2]:n[e+2]?r[n[e]]=n[e+2]:r.removeProperty("--"===n[e].substr(0,2)?n[e]:n[e].replace(v,"-$1").toLowerCase());if(this.tfm){for(t in this.tfm)s[t]=this.tfm[t];s.svg&&(s.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(e=u())&&e.isStart||r[B]||(F(r),s.zOrigin&&r[D]&&(r[D]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},I=function(e,t){var n={target:e,props:[],revert:H,save:R};return e._gsap||d.os.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(e){return n.save(e)}),n},N=function(e,t){var n=s.createElementNS?s.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):s.createElement(e);return n&&n.style?n:s.createElement(e)},Y=function e(t,n,i){var r=getComputedStyle(t);return r[n]||r.getPropertyValue(n.replace(v,"-$1").toLowerCase())||r.getPropertyValue(n)||!i&&e(t,q(n)||n,1)||""},j="O,Moz,ms,Ms,Webkit".split(","),q=function(e,t,n){var i=(t||l).style,r=5;if(e in i&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);r--&&!(j[r]+e in i););return r<0?null:(3===r?"ms":r>=0?j[r]:"")+e},k=function(){"u">typeof window&&window.document&&(a=(s=window.document).documentElement,l=N("div")||{style:{}},N("div"),D=(B=q(B))+"Origin",l.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",c=!!q("perspective"),u=d.os.core.reverting,o=1)},W=function(e){var t,n=e.ownerSVGElement,i=N("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0);r.style.display="block",i.appendChild(r),a.appendChild(i);try{t=r.getBBox()}catch(e){}return i.removeChild(r),a.removeChild(i),t},X=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},V=function(e){var t,n;try{t=e.getBBox()}catch(i){t=W(e),n=1}return t&&(t.width||t.height)||n||(t=W(e)),!t||t.width||t.x||t.y?t:{x:+X(e,["x","cx","x1"])||0,y:+X(e,["y","cy","y1"])||0,width:0,height:0}},G=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&V(e))},Q=function(e,t){if(t){var n,i=e.style;t in p&&t!==D&&(t=B),i.removeProperty?(("ms"===(n=t.substr(0,2))||"webkit"===t.substr(0,6))&&(t="-"+t),i.removeProperty("--"===n?t:t.replace(v,"-$1").toLowerCase())):i.removeAttribute(t)}},J=function(e,t,n,i,r,s){var a=new d.J7(e._pt,t,n,0,1,s?M:A);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},Z={deg:1,rad:1,turn:1},$={grid:1,flex:1},K=function e(t,n,i,r){var a,o,f,u,c=parseFloat(i)||0,h=(i+"").trim().substr((c+"").length)||"px",m=l.style,g=y.test(n),v="svg"===t.tagName.toLowerCase(),x=(v?"client":"offset")+(g?"Width":"Height"),w="px"===r,b="%"===r;if(r===h||!c||Z[r]||Z[h])return c;if("px"===h||w||(c=e(t,n,i,"px")),u=t.getCTM&&G(t),(b||"%"===h)&&(p[n]||~n.indexOf("adius")))return a=u?t.getBBox()[g?"width":"height"]:t[x],(0,d.E_)(b?c/a*100:c/100*a);if(m[g?"width":"height"]=100+(w?h:r),o="rem"!==r&&~n.indexOf("adius")||"em"===r&&t.appendChild&&!v?t:t.parentNode,u&&(o=(t.ownerSVGElement||{}).parentNode),o&&o!==s&&o.appendChild||(o=s.body),(f=o._gsap)&&b&&f.width&&g&&f.time===d.au.time&&!f.uncache)return(0,d.E_)(c/f.width*100);if(b&&("height"===n||"width"===n)){var _=t.style[n];t.style[n]=100+r,a=t[x],_?t.style[n]=_:Q(t,n)}else(b||"%"===h)&&!$[Y(o,"display")]&&(m.position=Y(t,"position")),o===t&&(m.position="static"),o.appendChild(l),a=l[x],o.removeChild(l),m.position="absolute";return g&&b&&((f=(0,d.a0)(o)).time=d.au.time,f.width=o[x]),(0,d.E_)(w?a*c/100:a&&c?100/a*c:0)},ee=function(e,t,n,i){var r;return o||k(),t in w&&"transform"!==t&&~(t=w[t]).indexOf(",")&&(t=t.split(",")[0]),p[t]&&"transform"!==t?(r=ed(e,i),r="transformOrigin"!==t?r[t]:r.svg?r.origin:ep(Y(e,D))+" "+r.zOrigin+"px"):(!(r=e.style[t])||"auto"===r||i||~(r+"").indexOf("calc("))&&(r=es[t]&&es[t](e,t,n)||Y(e,t)||(0,d.n)(e,t)||+("opacity"===t)),n&&!~(r+"").trim().indexOf(" ")?K(e,t,r,n)+n:r},et=function(e,t,n,i){if(!n||"none"===n){var r=q(t,e,1),s=r&&Y(e,r,1);s&&s!==n?(t=r,n=s):"borderColor"===t&&(n=Y(e,"borderTopColor"))}var a,o,l,f,u,c,p,h,m,g,v,y=new d.J7(this._pt,e.style,t,0,1,d.l1),x=0,w=0;if(y.b=n,y.e=i,n+="","var(--"===(i+="").substring(0,6)&&(i=Y(e,i.substring(4,i.indexOf(")")))),"auto"===i&&(c=e.style[t],e.style[t]=i,i=Y(e,t)||i,c?e.style[t]=c:Q(e,t)),a=[n,i],(0,d.Uc)(a),n=a[0],i=a[1],l=n.match(d.vM)||[],(i.match(d.vM)||[]).length){for(;o=d.vM.exec(i);)p=o[0],m=i.substring(x,o.index),u?u=(u+1)%5:("rgba("===m.substr(-5)||"hsla("===m.substr(-5))&&(u=1),p!==(c=l[w++]||"")&&(f=parseFloat(c)||0,v=c.substr((f+"").length),"="===p.charAt(1)&&(p=(0,d.B0)(f,p)+v),h=parseFloat(p),g=p.substr((h+"").length),x=d.vM.lastIndex-g.length,g||(g=g||d.Yz.units[t]||v,x===i.length&&(i+=g,y.e+=g)),v!==g&&(f=K(e,t,c,g)||0),y._pt={_next:y._pt,p:m||1===w?m:",",s:f,c:h-f,m:u&&u<4||"zIndex"===t?Math.round:0});y.c=x<i.length?i.substring(x,i.length):""}else y.r="display"===t&&"none"===i?M:A;return d.Ks.test(i)&&(y.e=0),this._pt=y,y},en={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ei=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return("top"===n||"bottom"===n||"left"===i||"right"===i)&&(e=n,n=i,i=e),t[0]=en[n]||n,t[1]=en[i]||i,t.join(" ")},er=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n,i,r,s=t.t,a=s.style,o=t.u,l=s._gsap;if("all"===o||!0===o)a.cssText="",i=1;else for(r=(o=o.split(",")).length;--r>-1;)p[n=o[r]]&&(i=1,n="transformOrigin"===n?D:B),Q(s,n);i&&(Q(s,B),l&&(l.svg&&s.removeAttribute("transform"),a.scale=a.rotate=a.translate="none",ed(s,1),l.uncache=1,F(a)))}},es={clearProps:function(e,t,n,i,r){if("isFromStart"!==r.data){var s=e._pt=new d.J7(e._pt,t,n,0,0,er);return s.u=i,s.pr=-10,s.tween=r,e._props.push(n),1}}},ea=[1,0,0,1,0,0],eo={},el=function(e){return"matrix(1, 0, 0, 1, 0, 0)"===e||"none"===e||!e},ef=function(e){var t=Y(e,B);return el(t)?ea:t.substr(7).match(d.vX).map(d.E_)},eu=function(e,t){var n,i,r,s,o=e._gsap||(0,d.a0)(e),l=e.style,f=ef(e);return o.svg&&e.getAttribute("transform")?"1,0,0,1,0,0"===(f=[(r=e.transform.baseVal.consolidate().matrix).a,r.b,r.c,r.d,r.e,r.f]).join(",")?ea:f:(f!==ea||e.offsetParent||e===a||o.svg||(r=l.display,l.display="block",(n=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(s=1,i=e.nextElementSibling,a.appendChild(e)),f=ef(e),r?l.display=r:Q(e,"display"),s&&(i?n.insertBefore(e,i):n?n.appendChild(e):a.removeChild(e))),t&&f.length>6?[f[0],f[1],f[4],f[5],f[12],f[13]]:f)},ec=function(e,t,n,i,r,s){var a,o,l,f,u=e._gsap,c=r||eu(e,!0),d=u.xOrigin||0,p=u.yOrigin||0,h=u.xOffset||0,m=u.yOffset||0,g=c[0],v=c[1],y=c[2],x=c[3],w=c[4],b=c[5],_=t.split(" "),S=parseFloat(_[0])||0,E=parseFloat(_[1])||0;n?c!==ea&&(o=g*x-v*y)&&(l=x/o*S+-y/o*E+(y*b-x*w)/o,f=-v/o*S+g/o*E-(g*b-v*w)/o,S=l,E=f):(S=(a=V(e)).x+(~_[0].indexOf("%")?S/100*a.width:S),E=a.y+(~(_[1]||_[0]).indexOf("%")?E/100*a.height:E)),i||!1!==i&&u.smooth?(u.xOffset=h+((w=S-d)*g+(b=E-p)*y)-w,u.yOffset=m+(w*v+b*x)-b):u.xOffset=u.yOffset=0,u.xOrigin=S,u.yOrigin=E,u.smooth=!!i,u.origin=t,u.originIsAbsolute=!!n,e.style[D]="0px 0px",s&&(J(s,u,"xOrigin",d,S),J(s,u,"yOrigin",p,E),J(s,u,"xOffset",h,u.xOffset),J(s,u,"yOffset",m,u.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ed=function(e,t){var n=e._gsap||new d.n6(e);if("x"in n&&!t&&!n.uncache)return n;var i,r,s,a,o,l,f,u,p,v,y,x,w,b,_,S,E,O,A,M,z,L,P,C,U,T,R,F,H,I,N,j,q=e.style,k=n.scaleX<0,W=getComputedStyle(e),X=Y(e,D)||"0";return i=r=s=l=f=u=p=v=y=0,a=o=1,n.svg=!!(e.getCTM&&G(e)),W.translate&&(("none"!==W.translate||"none"!==W.scale||"none"!==W.rotate)&&(q[B]=("none"!==W.translate?"translate3d("+(W.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==W.rotate?"rotate("+W.rotate+") ":"")+("none"!==W.scale?"scale("+W.scale.split(" ").join(",")+") ":"")+("none"!==W[B]?W[B]:"")),q.scale=q.rotate=q.translate="none"),b=eu(e,n.svg),n.svg&&(n.uncache?(U=e.getBBox(),X=n.xOrigin-U.x+"px "+(n.yOrigin-U.y)+"px",C=""):C=!t&&e.getAttribute("data-svg-origin"),ec(e,C||X,!!C||n.originIsAbsolute,!1!==n.smooth,b)),x=n.xOrigin||0,w=n.yOrigin||0,b!==ea&&(O=b[0],A=b[1],M=b[2],z=b[3],i=L=b[4],r=P=b[5],6===b.length?(a=Math.sqrt(O*O+A*A),o=Math.sqrt(z*z+M*M),l=O||A?g(A,O)*h:0,(p=M||z?g(M,z)*h+l:0)&&(o*=Math.abs(Math.cos(p*m))),n.svg&&(i-=x-(x*O+w*M),r-=w-(x*A+w*z))):(j=b[6],I=b[7],R=b[8],F=b[9],H=b[10],N=b[11],i=b[12],r=b[13],s=b[14],f=(_=g(j,H))*h,_&&(C=L*(S=Math.cos(-_))+R*(E=Math.sin(-_)),U=P*S+F*E,T=j*S+H*E,R=-(L*E)+R*S,F=-(P*E)+F*S,H=-(j*E)+H*S,N=-(I*E)+N*S,L=C,P=U,j=T),u=(_=g(-M,H))*h,_&&(C=O*(S=Math.cos(-_))-R*(E=Math.sin(-_)),U=A*S-F*E,T=M*S-H*E,N=z*E+N*S,O=C,A=U,M=T),l=(_=g(A,O))*h,_&&(C=O*(S=Math.cos(_))+A*(E=Math.sin(_)),U=L*S+P*E,A=A*S-O*E,P=P*S-L*E,O=C,L=U),f&&Math.abs(f)+Math.abs(l)>359.9&&(f=l=0,u=180-u),a=(0,d.E_)(Math.sqrt(O*O+A*A+M*M)),o=(0,d.E_)(Math.sqrt(P*P+j*j)),p=Math.abs(_=g(L,P))>2e-4?_*h:0,y=N?1/(N<0?-N:N):0),n.svg&&(C=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!el(Y(e,B)),C&&e.setAttribute("transform",C))),Math.abs(p)>90&&270>Math.abs(p)&&(k?(a*=-1,p+=l<=0?180:-180,l+=l<=0?180:-180):(o*=-1,p+=p<=0?180:-180)),t=t||n.uncache,n.x=i-((n.xPercent=i&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-i)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+"px",n.y=r-((n.yPercent=r&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-r)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+"px",n.z=s+"px",n.scaleX=(0,d.E_)(a),n.scaleY=(0,d.E_)(o),n.rotation=(0,d.E_)(l)+"deg",n.rotationX=(0,d.E_)(f)+"deg",n.rotationY=(0,d.E_)(u)+"deg",n.skewX=p+"deg",n.skewY=v+"deg",n.transformPerspective=y+"px",(n.zOrigin=parseFloat(X.split(" ")[2])||!t&&n.zOrigin||0)&&(q[D]=ep(X)),n.xOffset=n.yOffset=0,n.force3D=d.Yz.force3D,n.renderTransform=n.svg?ey:c?ev:em,n.uncache=0,n},ep=function(e){return(e=e.split(" "))[0]+" "+e[1]},eh=function(e,t,n){var i=(0,d.l_)(t);return(0,d.E_)(parseFloat(t)+parseFloat(K(e,"x",n+"px",i)))+i},em=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,ev(e,t)},eg="0deg",ev=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,s=n.x,a=n.y,o=n.z,l=n.rotation,f=n.rotationY,u=n.rotationX,c=n.skewX,d=n.skewY,p=n.scaleX,h=n.scaleY,g=n.transformPerspective,v=n.force3D,y=n.target,x=n.zOrigin,w="",b="auto"===v&&e&&1!==e||!0===v;if(x&&(u!==eg||f!==eg)){var _,S=parseFloat(f)*m,E=Math.sin(S),O=Math.cos(S);s=eh(y,s,-(E*(_=Math.cos(S=parseFloat(u)*m))*x)),a=eh(y,a,-(-Math.sin(S)*x)),o=eh(y,o,-(O*_*x)+x)}"0px"!==g&&(w+="perspective("+g+") "),(i||r)&&(w+="translate("+i+"%, "+r+"%) "),(b||"0px"!==s||"0px"!==a||"0px"!==o)&&(w+="0px"!==o||b?"translate3d("+s+", "+a+", "+o+") ":"translate("+s+", "+a+") "),l!==eg&&(w+="rotate("+l+") "),f!==eg&&(w+="rotateY("+f+") "),u!==eg&&(w+="rotateX("+u+") "),(c!==eg||d!==eg)&&(w+="skew("+c+", "+d+") "),(1!==p||1!==h)&&(w+="scale("+p+", "+h+") "),y.style[B]=w||"translate(0, 0)"},ey=function(e,t){var n,i,r,s,a,o=t||this,l=o.xPercent,f=o.yPercent,u=o.x,c=o.y,p=o.rotation,h=o.skewX,g=o.skewY,v=o.scaleX,y=o.scaleY,x=o.target,w=o.xOrigin,b=o.yOrigin,_=o.xOffset,S=o.yOffset,E=o.forceCSS,O=parseFloat(u),A=parseFloat(c);p=parseFloat(p),h=parseFloat(h),(g=parseFloat(g))&&(h+=g=parseFloat(g),p+=g),p||h?(p*=m,h*=m,n=Math.cos(p)*v,i=Math.sin(p)*v,r=-(Math.sin(p-h)*y),s=Math.cos(p-h)*y,h&&(g*=m,r*=a=Math.sqrt(1+(a=Math.tan(h-g))*a),s*=a,g&&(n*=a=Math.sqrt(1+(a=Math.tan(g))*a),i*=a)),n=(0,d.E_)(n),i=(0,d.E_)(i),r=(0,d.E_)(r),s=(0,d.E_)(s)):(n=v,s=y,i=r=0),(O&&!~(u+"").indexOf("px")||A&&!~(c+"").indexOf("px"))&&(O=K(x,"x",u,"px"),A=K(x,"y",c,"px")),(w||b||_||S)&&(O=(0,d.E_)(O+w-(w*n+b*r)+_),A=(0,d.E_)(A+b-(w*i+b*s)+S)),(l||f)&&(a=x.getBBox(),O=(0,d.E_)(O+l/100*a.width),A=(0,d.E_)(A+f/100*a.height)),a="matrix("+n+","+i+","+r+","+s+","+O+","+A+")",x.setAttribute("transform",a),E&&(x.style[B]=a)},ex=function(e,t,n,i,r){var s,a,o=(0,d.vQ)(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?h:1)-i,f=i+l+"deg";return o&&("short"===(s=r.split("_")[1])&&(l%=360)!=l%180&&(l+=l<0?360:-360),"cw"===s&&l<0?l=(l+36e9)%360-360*~~(l/360):"ccw"===s&&l>0&&(l=(l-36e9)%360-360*~~(l/360))),e._pt=a=new d.J7(e._pt,t,n,i,l,_),a.e=f,a.u="deg",e._props.push(n),a},ew=function(e,t){for(var n in t)e[n]=t[n];return e},eb=function(e,t,n){var i,r,s,a,o,l,f,u=ew({},n._gsap),c=n.style;for(r in u.svg?(s=n.getAttribute("transform"),n.setAttribute("transform",""),c[B]=t,i=ed(n,1),Q(n,B),n.setAttribute("transform",s)):(s=getComputedStyle(n)[B],c[B]=t,i=ed(n,1),c[B]=s),p)(s=u[r])!==(a=i[r])&&0>"perspective,force3D,transformOrigin,svgOrigin".indexOf(r)&&(o=(0,d.l_)(s)!==(f=(0,d.l_)(a))?K(n,r,s,f):parseFloat(s),l=parseFloat(a),e._pt=new d.J7(e._pt,i,r,o,l-o,b),e._pt.u=f||0,e._props.push(r));ew(i,u)};(0,d.fA)("padding,margin,Width,Radius",function(e,t){var n="Right",i="Bottom",r="Left",s=(t<3?["Top",n,i,r]:["Top"+r,"Top"+n,i+n,i+r]).map(function(n){return t<2?e+n:"border"+n+e});es[t>1?"border"+e:e]=function(e,t,n,i,r){var a,o;if(arguments.length<4)return 5===(o=(a=s.map(function(t){return ee(e,t,n)})).join(" ")).split(a[0]).length?a[0]:o;a=(i+"").split(" "),o={},s.forEach(function(e,t){return o[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,o,r)}});var e_={name:"css",register:k,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var s,a,l,f,u,c,h,m,g,v,y,_,A,M,z,L,P,C=this._props,U=e.style,T=n.vars.startAt;for(h in o||k(),this.styles=this.styles||I(e),L=this.styles.props,this.tween=n,t)if("autoRound"!==h&&(a=t[h],!(d.wU[h]&&(0,d.Zm)(h,t,n,i,e,r)))){if(u=typeof a,c=es[h],"function"===u&&(u=typeof(a=a.call(n,i,e,r))),"string"===u&&~a.indexOf("random(")&&(a=(0,d.Vy)(a)),c)c(this,e,h,a,n)&&(z=1);else if("--"===h.substr(0,2))s=(getComputedStyle(e).getPropertyValue(h)+"").trim(),a+="",d.qA.lastIndex=0,!d.qA.test(s)&&(m=(0,d.l_)(s),(g=(0,d.l_)(a))?m!==g&&(s=K(e,h,s,g)+g):m&&(a+=m)),this.add(U,"setProperty",s,a,i,r,0,0,h),C.push(h),L.push(h,0,U[h]);else if("undefined"!==u){if(T&&h in T?(s="function"==typeof T[h]?T[h].call(n,i,e,r):T[h],(0,d.vQ)(s)&&~s.indexOf("random(")&&(s=(0,d.Vy)(s)),(0,d.l_)(s+"")||"auto"===s||(s+=d.Yz.units[h]||(0,d.l_)(ee(e,h))||""),"="===(s+"").charAt(1)&&(s=ee(e,h))):s=ee(e,h),f=parseFloat(s),(v="string"===u&&"="===a.charAt(1)&&a.substr(0,2))&&(a=a.substr(2)),l=parseFloat(a),h in w&&("autoAlpha"===h&&(1===f&&"hidden"===ee(e,"visibility")&&l&&(f=0),L.push("visibility",0,U.visibility),J(this,U,"visibility",f?"inherit":"hidden",l?"inherit":"hidden",!l)),"scale"!==h&&"transform"!==h&&~(h=w[h]).indexOf(",")&&(h=h.split(",")[0])),y=h in p){if(this.styles.save(h),P=a,"string"===u&&"var(--"===a.substring(0,6)){if("calc("===(a=Y(e,a.substring(4,a.indexOf(")")))).substring(0,5)){var R=e.style.perspective;e.style.perspective=a,a=Y(e,"perspective"),R?e.style.perspective=R:Q(e,"perspective")}l=parseFloat(a)}if(_||((A=e._gsap).renderTransform&&!t.parseTransform||ed(e,t.parseTransform),M=!1!==t.smoothOrigin&&A.smooth,(_=this._pt=new d.J7(this._pt,U,B,0,1,A.renderTransform,A,0,-1)).dep=1),"scale"===h)this._pt=new d.J7(this._pt,A,"scaleY",A.scaleY,(v?(0,d.B0)(A.scaleY,v+l):l)-A.scaleY||0,b),this._pt.u=0,C.push("scaleY",h),h+="X";else if("transformOrigin"===h){L.push(D,0,U[D]),a=ei(a),A.svg?ec(e,a,0,M,0,this):((g=parseFloat(a.split(" ")[2])||0)!==A.zOrigin&&J(this,A,"zOrigin",A.zOrigin,g),J(this,U,h,ep(s),ep(a)));continue}else if("svgOrigin"===h){ec(e,a,1,M,0,this);continue}else if(h in eo){ex(this,A,h,f,v?(0,d.B0)(f,v+a):a);continue}else if("smoothOrigin"===h){J(this,A,"smooth",A.smooth,a);continue}else if("force3D"===h){A[h]=a;continue}else if("transform"===h){eb(this,a,e);continue}}else h in U||(h=q(h)||h);if(y||(l||0===l)&&(f||0===f)&&!x.test(a)&&h in U)m=(s+"").substr((f+"").length),l||(l=0),g=(0,d.l_)(a)||(h in d.Yz.units?d.Yz.units[h]:m),m!==g&&(f=K(e,h,s,g)),this._pt=new d.J7(this._pt,y?A:U,h,f,(v?(0,d.B0)(f,v+l):l)-f,!y&&("px"===g||"zIndex"===h)&&!1!==t.autoRound?O:b),this._pt.u=g||0,y&&P!==a?(this._pt.b=s,this._pt.e=P,this._pt.r=E):m!==g&&"%"!==g&&(this._pt.b=s,this._pt.r=S);else if(h in U)et.call(this,e,h,s,v?v+a:a);else if(h in e)this.add(e,h,s||e[h],v?v+a:a,i,r);else if("parseTransform"!==h){(0,d.dg)(h,a);continue}y||(h in U?L.push(h,0,U[h]):"function"==typeof e[h]?L.push(h,2,e[h]()):L.push(h,1,s||e[h])),C.push(h)}}z&&(0,d.St)(this)},render:function(e,t){if(t.tween._time||!u())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ee,aliases:w,getSetter:function(e,t,n){var i=w[t];return i&&0>i.indexOf(",")&&(t=i),t in p&&t!==D&&(e._gsap.x||ee(e,"x"))?n&&f===n?"scale"===t?C:P:(f=n||{},"scale"===t?U:T):e.style&&!(0,d.OF)(e.style[t])?z:~t.indexOf("-")?L:(0,d.Dx)(e,t)},core:{_removeProperty:Q,_getMatrix:eu}};d.os.utils.checkPrefix=q,d.os.core.getStyleSaver=I,i="rotation,rotationX,rotationY,skewX,skewY",r=(0,d.fA)("x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+i+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(e){p[e]=1}),(0,d.fA)(i,function(e){d.Yz.units[e]="deg",eo[e]=1}),w[r[13]]="x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+i,(0,d.fA)("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(e){var t=e.split(":");w[t[1]]=r[t[0]]}),(0,d.fA)("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){d.Yz.units[e]="px"}),d.os.registerPlugin(e_);var eS=d.os.registerPlugin(e_)||d.os;eS.core.Tween}}]);