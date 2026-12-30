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
    await page.screenshot({path:'world_of_light/screenshots/'+name+'-start.png'});
    for(const [i,seed] of SEED_POSITIONS.entries()){
      if(i%3===0)await page.locator('[data-color="'+(i/3)+'"]').click();
      const x=seed.x*bounds.w,y=bounds.top+seed.y*bounds.field;
      if(touch)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
      if((i+1)%4===0){
        assert.equal(await page.locator('#phaseName').innerText(),['Petal tide','Garden of stars','Full bloom'][(i+1)/4-1]);
      }
    }
    assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'12',name);
    assert.match(await page.locator('#goal').innerText(),/full bloom/);
    await page.waitForTimeout(1800);
    await page.screenshot({path:'world_of_light/screenshots/'+name+'.png'});
    await page.locator('[data-color="2"]').click();
    assert.equal(await page.locator('[data-color="2"]').getAttribute('aria-pressed'),'true');
    if(name==='mobile'){
      // Freeze ambient movement so the pixel check only sees the new palette.
      await page.emulateMedia({reducedMotion:'reduce'});
      const seed=SEED_POSITIONS[0];
      const point={x:seed.x*bounds.w,y:bounds.top+seed.y*bounds.field};
      const sample=()=>page.evaluate(async({x,y})=>{
        await new Promise(requestAnimationFrame);
        const ctx=document.querySelector('canvas').getContext('2d');
        const pixels=ctx.getImageData(x-18,y-18,36,36).data;
        let green=0;
        for(let i=1;i<pixels.length;i+=4)green+=pixels[i];
        return green;
      },point);
      const pink=await sample();
      assert.equal(await sample(),pink,'reduced motion holds the scene still');
      await page.touchscreen.tap(point.x,point.y);
      assert.ok(await sample()>pink,'gold petals replace rose petals');
      assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'12');
    }
    if(name==='small-phone'){
      await page.setViewportSize({width:667,height:375});
      await page.waitForTimeout(150);
      assert.equal(await page.locator('#progress').getAttribute('aria-valuenow'),'12');
      await page.screenshot({path:'world_of_light/screenshots/landscape.png'});
    }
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
  console.log('Desktop, touch, phases, recoloring, reduced motion, rotation, keyboard, reset, navigation passed.');
}finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));
}
