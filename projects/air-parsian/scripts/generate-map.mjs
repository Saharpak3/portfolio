import { createRequire } from 'node:module'
import { readFileSync,writeFileSync } from 'node:fs'
import console from 'node:console'
import { URL } from 'node:url'
import { feature } from 'topojson-client'

const require=createRequire(import.meta.url)
const atlas=JSON.parse(readFileSync(require.resolve('world-atlas/land-110m.json'),'utf8'))
const land=feature(atlas,atlas.objects.land).features.flatMap(entry=>entry.geometry.type==='Polygon'?[entry.geometry.coordinates]:entry.geometry.coordinates)
function bounds(ring){
 const xs=ring.map(point=>point[0]),ys=ring.map(point=>point[1])
 return [Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)]
}
const polygons=land.map(rings=>({rings,box:bounds(rings[0])}))
function contains(ring,x,y){
 let inside=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i], [c,d]=ring[j]
  if((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a)inside=!inside
 }
 return inside
}
const points=[]
// Angular spacing sets the visual density while keeping samples away from the poles.
for(let latitude=-82;latitude<=82;latitude+=.85){
 const count=Math.round(360*Math.cos(latitude*Math.PI/180)/.85)
 for(let i=0;i<count;i++){
  const longitude=(i+.5*(Math.round(latitude/.85)%2))*360/count-180
  if(polygons.some(({rings,box:[west,east,south,north]})=>longitude>=west&&longitude<=east&&latitude>=south&&latitude<=north&&contains(rings[0],longitude,latitude)&&!rings.slice(1).some(ring=>contains(ring,longitude,latitude)))){
   points.push(Math.round(latitude*10),Math.round(longitude*10))
  }
 }
}
writeFileSync(new URL('../data/land-points.json',import.meta.url),JSON.stringify(points))
console.log(points.length/2+' land points')
