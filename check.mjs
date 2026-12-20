import {chromium} from 'playwright'
import {createServer} from 'vite'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const server=await createServer({server:{port:0,host:'127.0.0.1'},optimizeDeps:{include:['three']}})
await server.listen()
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 page.on('pageerror',console.error)
 for(const lang of ['fa','en']){
  await page.setViewportSize({width:1366,height:844})
  await page.goto(server.resolvedUrls.local[0]+'?lang='+lang)
  await page.waitForSelector('#world canvas')
  await page.waitForTimeout(800)
  await page.evaluate(()=>document.fonts.ready)
  assert(!await page.locator('h1').innerText().then(t=>t.includes('?')))
  assert.equal(await page.locator('a[href="https://fnccsm.com"]').count(),1)
  await page.pdf({path:'public/Sahar-Pak-'+lang.toUpperCase()+'.pdf',format:'A4',scale:0.93})
  for(const width of [1366,768,390,320]){
   await page.setViewportSize({width,height:844})
   await page.waitForTimeout(700)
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
}finally{await browser.close();await server.close()}







