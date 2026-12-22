import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { preview } from './preview.mjs'

const server=await preview()
const origin='http://127.0.0.1:'+server.address().port+server.basePath+'/'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})

async function measure(page,width){
 const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth, viewport:innerWidth}))
 assert.equal(dimensions.viewport,width)
 assert(dimensions.scroll<=width)
}

try{
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
 await page.goto(origin+'en/#work')
 const link=page.getByRole('link',{name:'Open the Velaryn Airways project'})
 assert.equal(new URL(await link.getAttribute('href'),origin).href,origin+'air-parsian/')
 const opened=page.waitForEvent('popup')
 await link.click()
 const airline=await opened
 await page.goto('about:blank')
 const errors=[]
 airline.on('pageerror',error=>errors.push(error.message))
 await airline.waitForURL(origin+'air-parsian/')
 await airline.locator('.scene canvas').waitFor({timeout:25000})
 await airline.locator('.boot').waitFor({state:'hidden',timeout:25000})
 const persianCards=airline.locator('.service-card-link')
 await persianCards.first().waitFor()
 assert.equal(await persianCards.count(),4)
 for(const label of await persianCards.allInnerTexts()) assert.match(label,/مشاهدهٔ بخش\s+↗/)
 assert.equal(await airline.getByRole('img',{name:'هواپیمایی وِلارین',exact:true}).count(),1)
 await airline.getByRole('button',{name:'Switch to English'}).click()
 assert.equal(await airline.locator('html').getAttribute('lang'),'en')
 assert.match(await airline.locator('h1').innerText(),/The Persian sky/)
 assert.equal(await airline.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--c-primary').trim().toLowerCase()),'#cc9a59')
 const logo=airline.getByRole('img',{name:'Velaryn Airways',exact:true})
 await logo.evaluate(img=>img.decode())
 assert.equal(await airline.locator('.service-card[href="#booking"]').count(),1)
 assert.equal(await airline.locator('a[href*="airparsiana.com"]').count(),0)
 const serviceCards=airline.locator('.service-card')
 assert.equal(await serviceCards.count(),4)
 await serviceCards.first().focus()
 await airline.keyboard.press('Tab')
 await airline.keyboard.press('Shift+Tab')
 assert.equal(await serviceCards.first().evaluate(el=>getComputedStyle(el).outlineWidth),'2px')
 assert.equal(await serviceCards.first().evaluate(el=>getComputedStyle(el).transform),'none')
 await airline.locator('#network').getByRole('button',{name:'DXB Dubai',exact:true}).click()
 assert.equal(await airline.locator('#network h3').filter({hasText:'Dubai'}).count(),1)
 await airline.getByRole('button',{name:'Book this route'}).click()
 assert.equal(await airline.locator('#bk-to').inputValue(),'DXB')
 assert.match(await airline.locator('.hero-scrim').evaluate(el=>getComputedStyle(el).maskImage),/linear-gradient/)
 if(await airline.evaluate(()=>CSS.supports('appearance: base-select'))){
  const destination=airline.locator('#bk-to')
  await destination.click()
  assert.equal(await destination.evaluate(el=>el.matches(':open')),true)
  assert.equal(await destination.evaluate(el=>getComputedStyle(el,'::picker(select)').borderRadius),'12px')
  await destination.press('Escape')
 }
 await airline.locator('#bk-date').fill('2099-12-31')
 await airline.getByRole('button',{name:'Search flights'}).click()
 await airline.locator('#booking').getByRole('button',{name:'Select',exact:true}).first().click()
 assert.match(await airline.locator('#booking [role=status]').innerText(),/mock/)
 await airline.getByRole('button',{name:'Economy',exact:true}).click()
 assert.equal(await airline.getByRole('button',{name:'Economy',exact:true}).getAttribute('aria-pressed'),'true')
 assert.equal(await airline.locator('canvas').count(),1)
 await measure(airline,1440)
 assert.deepEqual(errors,[])
 await airline.locator('.scene canvas').dispatchEvent('webglcontextlost')
 await airline.locator('.fallback-orb').waitFor()

 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 await mobile.goto(origin+'air-parsian/?noboot&lite=1&lang=en')
 await mobile.locator('.scene canvas').waitFor()
 await measure(mobile,390)
 await mobile.locator('#network').getByRole('button',{name:'DXB Dubai',exact:true}).click()
 await mobile.getByRole('button',{name:'Close destination briefing'}).click()

 const fallback=await browser.newPage({reducedMotion:'reduce'})
 await fallback.goto(origin+'air-parsian/?2d&noboot&lang=en')
 await fallback.locator('.fallback-orb').waitFor()
 assert.equal(await fallback.locator('canvas').count(),0)
 assert((await fallback.request.get(origin+'air-parsian/assets/earth-day.webp')).ok())
 await fallback.locator('#network').getByRole('button',{name:'DXB Dubai',exact:true}).click()
 await fallback.getByRole('button',{name:'Book this route'}).click()
 assert.equal(await fallback.locator('#bk-to').inputValue(),'DXB')

 console.log('Portfolio link, themed HUD, WebGL, localization, mobile briefing, cabin, and 2D booking passed.')
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
