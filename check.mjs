import {chromium} from 'playwright'
import {preview} from './preview.mjs'

import assert from 'node:assert/strict'
const server=await preview()
const base='http://127.0.0.1:'+server.address().port+'/portfolio/'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 const cssResponses=[]
 page.on('response',response=>{
  if(new URL(response.url()).pathname.endsWith('.css'))cssResponses.push(response)
 })
 for(const lang of ['fa','en']){
  cssResponses.length=0
  await page.setViewportSize({width:1366,height:844})
  await page.goto(new URL('/?lang='+lang,base).href)
  if(lang==='en')await page.waitForURL(base+'en/')
  await page.waitForSelector('#world canvas')
  assert(cssResponses.length>0)
  for(const response of cssResponses){
   assert(response.ok())
   assert.match(response.headers()['content-type'],/^text\/css/)
  }
  assert.equal(await page.locator('.resume-row').first().evaluate(row=>getComputedStyle(row).display),'grid')
  assert(await page.locator('.logo svg').evaluate(logo=>logo.getBoundingClientRect().width<90))
  await page.evaluate(()=>document.fonts.ready)
  assert(!await page.locator('h1').innerText().then(t=>t.includes('?')))
  assert.equal(await page.locator('a[href="https://fnccsm.com"]').count(),1)
  if(process.argv.includes('--write-pdfs')){
   await page.pdf({path:'public/Sahar-Pak-'+lang.toUpperCase()+'.pdf',format:'A4',scale:0.93})
  }
  assert.equal(await page.locator('.resume-row').count(),5)
  for(const width of [1366,768,390,320]){
   await page.setViewportSize({width,height:844})
   await page.waitForTimeout(700)
   const columns=await page.locator('.resume-row').first().evaluate(row=>getComputedStyle(row).gridTemplateColumns.split(' ').length)
   assert.equal(columns,width>=741?2:1)
   if(width===390||width===1366)await page.screenshot({path:lang+width+'.jpg'})
   assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
   if(width===390){
    await page.click('header button')
    await page.click('nav a[href="#work"]')
    assert(page.url().endsWith('#work'))
    await page.waitForTimeout(450)
    await page.screenshot({path:lang+'work.jpg'})
   }
  }
 }
 assert.deepEqual(errors,[])
}finally{await browser.close();await server.close()}








