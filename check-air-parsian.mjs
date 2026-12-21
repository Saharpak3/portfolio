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
 await airline.locator('.canvas-layer canvas').waitFor({timeout:20000})
 await airline.locator('header .locale').click()
 assert.equal(await airline.locator('html').getAttribute('lang'),'en')
 assert.match(await airline.locator('h1').innerText(),/A window\s+to the world/)
 const destination=airline.locator('.route').filter({hasText:'Dubai'})
 await destination.click()
 assert.match(await airline.locator('.briefing h3').innerText(),/Dubai/)
 await airline.locator('.briefing .button').click()
 assert.equal(await airline.locator('#booking select').nth(1).inputValue(),'DXB')
 await airline.locator('#booking-date').fill('2099-12-31')
 assert.match(await airline.locator('.pass-stub').innerText(),/DXB/)
 assert.match(await airline.locator('.pass-stub').innerText(),/2099-12-31/)
 await airline.locator('#booking select').last().selectOption('16D')
 assert.match(await airline.locator('.pass-stub').innerText(),/16D/)
 await airline.locator('#booking button').click()
 assert.match(await airline.locator('.notice').innerText(),/No booking or payment/)
 await airline.locator('#cabin').scrollIntoViewIfNeeded()
 await airline.getByRole('button',{name:'Economy',exact:true}).click()
 assert.equal(await airline.getByRole('button',{name:'Economy',exact:true}).getAttribute('aria-pressed'),'true')
 await airline.getByRole('button',{name:'Overhead bins',exact:true}).click()
 assert.match(await airline.locator('.feature-copy').innerText(),/baggage stowage/)
 assert.equal(await airline.locator('canvas').count(),1)
 await airline.locator('header').getByRole('button',{name:'Lite mode'}).click()
 assert.equal(await airline.locator('header').getByRole('button',{name:'Lite mode'}).getAttribute('aria-pressed'),'true')
 assert.deepEqual(errors,[])
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 await mobile.goto(origin+'air-parsian/')
 await mobile.locator('.canvas-layer canvas').waitFor()
 assert.equal(await mobile.locator('html').getAttribute('dir'),'rtl')
 assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await mobile.locator('.route').nth(2).click()
 assert.equal(await mobile.locator('.briefing-open').evaluate(node=>getComputedStyle(node).position),'fixed')
 await mobile.locator('.close-brief').click()
 const fallback=await browser.newPage({reducedMotion:'reduce'})
 await fallback.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(type,...options){return /webgl/.test(type)?null:get.call(this,type,...options)}
 })
 await fallback.goto(origin+'air-parsian/')
 await fallback.locator('.fallback').waitFor({timeout:20000})
 assert.equal(await fallback.locator('.canvas-layer canvas').count(),0)
 for(const asset of ['window-preview','orbit-preview','cabin-preview']){
  const response=await fallback.request.get(origin+'air-parsian/assets/'+asset+'.webp')
  assert(response.ok())
  assert.match(response.headers()['content-type'],/^image\/webp/)
 }
 await fallback.locator('.route').nth(2).click()
 await fallback.locator('.briefing .button').click()
 assert.equal(await fallback.locator('#booking select').nth(1).inputValue(),'MHD')
 console.log('Portfolio link, WebGL scenes, language, booking, mobile and 2D fallback passed.')
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
