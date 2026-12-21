import {chromium} from 'playwright'
import {preview} from './preview.mjs'

import assert from 'node:assert/strict'
const server=await preview()
const base='http://127.0.0.1:'+server.address().port+server.basePath+'/'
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
  const expectedTagline=lang==='en'?'From initial concept to a working product in the browser.':'طراحی و پیاده‌سازی وب‌سایت‌های اختصاصی، وب‌اپلیکیشن‌ها و تجربه‌های سه‌بعدی تعاملی'
  assert((await page.locator('.intro p').innerText()).endsWith(expectedTagline))
  for(const href of ['mailto:saharpak3@gmail.com','https://github.com/Saharpak3']){
   const link=page.locator(`#contact a[href="${href}"]`)
   assert.equal(await link.locator('svg').count(),1)
   assert(!(await link.innerText()).includes('$'))
  }
  for(const arrow of await page.locator('svg.arrow').all()){
   assert.equal(await arrow.locator('path').getAttribute('d'),'M6 18 18 6M7 6h11v11')
   assert.equal(await arrow.evaluate(node=>getComputedStyle(node).transform),'none')
  }
  if(process.argv.includes('--write-pdfs')){
   await page.pdf({path:'public/Sahar-Pak-'+lang.toUpperCase()+'.pdf',format:'A4',scale:0.93})
  }
  assert.equal(await page.locator('.resume-row').count(),5)
  await page.mouse.move(600,400)
  for(let i=0;i<6;i++) await page.mouse.wheel(0,3.5)
  await page.waitForFunction(()=>document.scrollingElement.scrollTop>0)
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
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








