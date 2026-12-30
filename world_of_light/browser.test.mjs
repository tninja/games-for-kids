import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {chromium} from 'playwright';
import {SEED_POSITIONS} from '../docs/world_of_light/engine.js';

const root=resolve('docs');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const server=createServer(async(req,res)=>{
  try {
    const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
    if(!path.startsWith(root+'/'))throw Error('invalid path');
    res.setHeader('Content-Type',types[extname(path)]||'application/octet-stream');
    res.end(await readFile(path));
  }catch{res.statusCode=404;res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox']});
const url='http://127.0.0.1:'+server.address().port;
const errors=[];
try{
  await mkdir('world_of_light/screenshots',{recursive:true});
  for(const [name,viewport,touch] of [['desktop',{width:1280,height:800},false],['mobile',{width:390,height:844},true],['small-phone',{width:375,height:667},true]]){
    const page=await browser.newPage({viewport,hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(url+'/world_of_light/index.html');
    await page.locator('#progress span').first().waitFor();
    assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'0');
    await page.waitForTimeout(250);
    const bounds=await page.evaluate(()=>{
      const c=document.querySelector('canvas').getBoundingClientRect(),hud=document.querySelector('.hud').getBoundingClientRect();
      const top=Math.min(c.height*.24,108);
      return {w:c.width,top,field:hud.top-c.top-top-8};
    });
    for(const seed of SEED_POSITIONS){
      const x=seed.x*bounds.w,y=bounds.top+seed.y*bounds.field;
      if(touch)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
    }
    assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'12',name);
    assert.match(await page.locator('#goal').innerText(),/full bloom/);
    await page.waitForTimeout(950);
    await page.screenshot({path:'world_of_light/screenshots/'+name+'.png'});
    await page.locator('[data-color="2"]').click();
    assert.equal(await page.locator('[data-color="2"]').getAttribute('aria-pressed'),'true');
    await page.locator('#reset').click();
    assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'0');
    if(!touch){
      await page.locator('canvas').focus();
      for(let i=0;i<12;i++)await page.keyboard.press('Space');
      assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'12');
      await page.locator('#reset').click();
      await page.mouse.move(0,bounds.top+.25*bounds.field);
      await page.mouse.down();await page.mouse.move(bounds.w-1,bounds.top+.25*bounds.field);await page.mouse.up();
      assert.ok(Number(await page.locator('#progress').getAttribute('aria-valuenow'))>=4,'fast swipe');
    }
    if(name==='small-phone'){
      await page.setViewportSize({width:667,height:375});
      await page.waitForTimeout(150);
      assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'0');
    }
    await page.close();
  }
  const page=await browser.newPage();
  await page.goto(url+'/index.html');
  assert.equal(await page.locator('a.card').last().getAttribute('href'),'world_of_light/index.html');
  await page.locator('a.card').last().click();
  await page.locator('#progress span').first().waitFor();
  await page.locator('.home').click();
  assert.ok(page.url().endsWith('/index.html'));
  assert.deepEqual(errors,[]);
  console.log('Desktop, touch, small-screen, rotation, keyboard, reset, navigation passed.');
}finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));
}
