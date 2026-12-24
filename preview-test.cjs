const {chromium}=require('playwright'),assert=require('node:assert/strict')
async function test(){
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>{console.error(e);errors.push(e)})
 p.setDefaultTimeout(15000)
 const file=require('fs').existsSync('index.html')?'index.html':'../visitor/dist/index.html'
 require('fs').mkdirSync('evidence',{recursive:true})
 await p.goto(require('url').pathToFileURL(require('path').resolve(file)).href)
 const tap=async a=>p.locator('[data-act="'+a+'"]:visible').first().tap()
 await p.waitForSelector('[data-act=enter]:enabled')
 await p.waitForTimeout(1000)
 await p.screenshot({path:'evidence/portrait.png'})
 const touch=await p.context().newCDPSession(p)
 for(const [type,y] of [['touchStart',650],['touchMove',420],['touchMove',130],['touchEnd',0]]){
  await touch.send('Input.dispatchTouchEvent',{type,touchPoints:y?[{x:38,y}]:[]})
 }
 await p.waitForSelector('body[data-view=hall]')
 await p.waitForTimeout(1100)
 await p.locator('#guide [data-act=featured]').tap()
 await p.waitForTimeout(600)

 await p.waitForTimeout(700)
 await p.waitForSelector('#arc:visible')

 await tap('next')
 await p.waitForTimeout(1400)
 await p.screenshot({path:'evidence/portrait-arc.png'})
 assert.match(await p.innerText('#featuredTitle'),/Circuit Analysis/)
 await tap('previous');await tap('pick')
 await p.waitForSelector('body[data-view=inspect]')
 await tap('angle:1');await tap('angle:0')
 await tap('borrow');await p.getByText(/ISSUED · PERSON/).first().waitFor();await tap('return')
 await p.locator('.badge').filter({hasText:/ON SHELF/}).waitFor()
 await tap('inspect')
 await p.fill('#search','Structural Analysis')
 await p.locator('#content .item').first().click()
 await tap('inspect');await tap('inspect')
 await tap('menu')
 assert.equal(await p.locator('[data-act=admin]').count(),0)
 await tap('all')
 assert.equal(await p.locator('#content .item').count(),88)
 assert.equal(errors.length,0)
 console.log('PASS mobile swipe, discovery, pickup, loans, search, 88 samples and no admin')
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
