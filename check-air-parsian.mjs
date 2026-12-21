import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {preview} from './preview.mjs'

const server=await preview()
const origin='http://127.0.0.1:'+server.address().port+server.basePath+'/'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.goto(origin+'en/#work')
 const opened=page.waitForEvent('popup')
 await page.getByRole('link',{name:'Open the Air Parsian project'}).click()
 const airline=await opened
 airline.on('pageerror',error=>errors.push(error.message))
 await airline.waitForURL(origin+'air-parsian/')
 await airline.locator('.globe-stage canvas').waitFor({timeout:20000})
 await airline.locator('header .locale').click()
 assert.equal(await airline.locator('html').getAttribute('lang'),'en')
 await airline.screenshot({path:'.drafts/air-desktop.jpg'})
 const destination=airline.locator('.route').filter({hasText:'Dubai'})
 await destination.click()
 assert.match(await airline.locator('.briefing h3').innerText(),/Dubai/)
 await airline.locator('.briefing button').click()
 assert.equal(await airline.locator('#booking select').nth(1).inputValue(),'DXB')
 await airline.locator('#booking-date').fill('2099-12-31')
 await airline.locator('#booking button').click()
 assert.match(await airline.locator('.notice').innerText(),/No booking or payment/)
 await airline.locator('.cabin-model canvas').waitFor()
 await airline.getByRole('button',{name:'Economy',exact:true}).click()
 assert.match(await airline.locator('.cabin-brief h3').innerText(),/Economy/)
 await airline.locator('header').getByRole('button',{name:'Lite mode'}).click()
 assert.equal(await airline.locator('header').getByRole('button',{name:'Lite mode'}).getAttribute('aria-pressed'),'true')
 assert.deepEqual(errors,[])
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 await mobile.goto(origin+'air-parsian/')
 await mobile.locator('.globe-stage canvas').waitFor()
 assert.equal(await mobile.locator('html').getAttribute('dir'),'rtl')
 assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await mobile.screenshot({path:'.drafts/air-mobile.jpg'})
 const fallback=await browser.newPage({reducedMotion:'reduce'})
 await fallback.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(type,...options){return /webgl/.test(type)?null:get.call(this,type,...options)}
 })
 await fallback.goto(origin+'air-parsian/')
 await fallback.locator('.fallback').waitFor({timeout:20000})
 await fallback.locator('.route').nth(2).click()
 await fallback.locator('.briefing button').click()
 assert.equal(await fallback.locator('#booking select').nth(1).inputValue(),'MHD')
 console.log('Portfolio link, WebGL scenes, language, booking, mobile and 2D fallback passed.')
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
