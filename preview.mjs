import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
const root=path.resolve('out')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.pdf':'application/pdf','.woff2':'font/woff2','.woff':'font/woff','.wav':'audio/wav','.mp3':'audio/mpeg','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.hdr':'application/octet-stream','.json':'application/json'}
export async function preview(port=0){
 const index=await readFile(path.join(root,'index.html'),'utf8')
 const basePath=index.match(/(?:href|src)="([^"]*)\/_next\//)?.[1] ?? ''
 const server=createServer(async(req,res)=>{
   try{
     const url=new URL(req.url,'http://localhost')
     if(basePath && (url.pathname==='/' || url.pathname===basePath)){
       res.writeHead(302,{Location:basePath+'/'+url.search,'Cache-Control':'no-store'})
       res.end()
       return
     }
     if(!url.pathname.startsWith(basePath+'/')){res.writeHead(404);res.end();return}
     const route=decodeURIComponent(url.pathname.slice(basePath.length+1))
     const file=path.resolve(root,route+(url.pathname.endsWith('/')?'index.html':''))
     if(!file.startsWith(root+path.sep)){res.writeHead(404);res.end();return}
     const data=await readFile(file)
     res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'})
     res.end(req.method==='HEAD'?undefined:data)
   }catch{res.writeHead(404);res.end()}
 })
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve)})
 server.basePath=basePath
 return server
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const server=await preview(Number(process.env.PORT)||4173)
 console.log('http://127.0.0.1:'+server.address().port+server.basePath+'/')
}
