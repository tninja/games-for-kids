import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
// Published JavaScript modules are ordinary browser ESM, even in this CommonJS repo.
const load = async name => import("data:text/javascript;base64," + Buffer.from(readFileSync(new URL("../docs/adventure_worlds/"+name+".js",import.meta.url))).toString("base64"));
const withMockDocument = async fn => {
  const original = globalThis.document;
  globalThis.document = {createElement:()=>({className:"",innerHTML:""})};
  try { return await fn(); }
  finally { if (original === undefined) delete globalThis.document; else globalThis.document = original; }
};
const {worlds,normalClues,chapterRewards} = await load("content");
const {fresh,restore,tokens,complete,progressKey,heroLevel,heroRank} = await load("engine");
test("all worlds have twelve reachable scenes, one correct choice, translations and pinyin",()=>{
  assert.equal(worlds.length,5);
  for(const w of worlds) {
    assert.equal(w.scenes.length,12); assert.equal(chapterRewards[w.id].length,3);
    for(const [name,icon,story,clue,meaning,options] of w.scenes){
      assert.ok(name && icon && story && meaning);
      assert.equal(options.length,3); assert.equal(options.filter(o=>o[3]).length,1);
      for(const line of [clue,...options.map(o=>o[0])]){
        for(const t of tokens(line)) {
          assert.ok(t.zh);
          if (/\p{Script=Han}/u.test(t.zh)) assert.ok(t.py,t.zh);
        }
      }
    }
    assert.ok(tokens(w.scenes[0][3]).map(t=>t.zh).join("").length<=25);
  }
});
test("default pinyin, reward on completion, no duplicate XP on replay, help never blocks",()=>{
  const s=fresh();assert.equal(s.mode,"all");
  for(const w of worlds) {
    w.scenes.forEach((scene,i)=>{assert.equal(complete(s,w.id,i,scene[3],true,false),25);assert.equal(complete(s,w.id,i,scene[3],false,true),0);});
    assert.equal(s.progress[w.id],12);
  }
  assert.equal(s.xp,1500);assert.deepEqual(restore(JSON.stringify(s)),s);
});
test("only unassisted first-try hidden pinyin practice counts; invalid save is safe",()=>{
  const s=fresh();s.mode="tap";
  complete(s,"dragon",0,"保护|bǎo hù",false,true);
  complete(s,"soccer",0,"保护|bǎo hù",false,true);
  assert.equal(s.words["保护"],2);
  complete(s,"soccer",1,"保护|bǎo hù",true,true);
  assert.equal(s.words["保护"],2);
  assert.deepEqual(restore("{broken"),fresh());
  assert.equal(restore('{"xp":-1,"mode":"bad"}').xp,0);
});

test("Easy defaults, Normal is longer, and both difficulties save independently",()=>{
 const s=fresh(); assert.equal(s.difficulty,"easy");
 for(const w of worlds) {
   assert.equal(normalClues[w.id].length,w.scenes.length);
   for(let i=0;i<w.scenes.length;i++){
     const [line,meaning]=normalClues[w.id][i];
     assert.ok(meaning);
     assert.ok(tokens(line).map(t=>t.zh).join("").length>tokens(w.scenes[i][3]).map(t=>t.zh).join("").length);
     for(const t of tokens(line)) if(/\p{Script=Han}/u.test(t.zh)) assert.ok(t.py);
   }
 }
 complete(s,progressKey("dragon","easy"),0,"水|shuǐ",false,true);
 s.difficulty="normal";
 assert.equal(s.progress[progressKey("dragon","normal")],undefined);
 complete(s,progressKey("dragon","normal"),0,"水|shuǐ",true,false);
 assert.equal(s.progress.dragon,1);
 assert.equal(s.progress["dragon:normal"],1);
 assert.equal(restore(JSON.stringify(s)).difficulty,"normal");
});

test('help and retries earn equal XP; level increases each 100 XP',()=>{const s=fresh();for(let i=0;i<4;i++)assert.equal(complete(s,'dragon',i,'水|shuǐ',i%2===0,i%2!==0),25);assert.equal(heroLevel(s.xp),2);assert.equal(heroRank(3),'Pathfinder');assert.equal(complete(s,'dragon',3,'水|shuǐ',false,true),0);});

test("every scene renders an original SVG illustration", async()=>withMockDocument(async()=>{
  const {sceneArt}=await load("art");
  for(const w of worlds) {
    const illustrations=new Set();
    w.scenes.forEach((scene,i)=>{
      const art=sceneArt(w.id,i,scene[1]);
      assert.equal(art.className,"scene-art");
      assert.match(art.innerHTML,/<svg[^>]*viewBox="0 0 600 280"/);
      assert.ok(art.innerHTML.includes(scene[1]));
      illustrations.add(art.innerHTML);
    });
    assert.equal(illustrations.size,w.scenes.length);
  }
}));

test("clues never contain the entire correct action; dialogue is authored for every scene",async()=>{
 const {storyDialogue}=await load("content");
 const han=line=>tokens(line).map(t=>t.zh).join("").replace(/[，。！？、\s]/g,"");
 for(const w of worlds){
  assert.equal(storyDialogue[w.id].length,w.scenes.length);
  w.scenes.forEach((s,i)=>{
   const answer=han(s[5].find(o=>o[3])[0]);
   assert.ok(!han(s[3]).includes(answer),w.id+" easy "+i);
   assert.ok(!han(normalClues[w.id][i][0]).includes(answer),w.id+" normal "+i);
   assert.ok(storyDialogue[w.id][i].length>10);
  });
 }
});

test("routes persist separately for each difficulty, old saves default to no routes",async()=>{
 const {routeKey}=await load("engine");
 const s=restore('{"xp":25,"progress":{"dragon":1},"mode":"all"}');
 assert.deepEqual(s.routes,{});
 s.routes[routeKey(progressKey("dragon","easy"),4)]=1;
 s.routes[routeKey(progressKey("dragon","normal"),4)]=0;
 assert.deepEqual(restore(JSON.stringify(s)),s);
 assert.deepEqual(restore('{"routes":{"dragon:4":7}}').routes,{});
});
test("all ten alternate routes have valid independent reading challenges",async()=>{
 const {forks}=await load("forks");
 const han=line=>tokens(line).map(t=>t.zh).join("").replace(/[，。！？、\s]/g,"");
 for(const w of worlds){
  assert.deepEqual(Object.keys(forks[w.id]),["4","8"]);
  for(const fork of Object.values(forks[w.id])){
   assert.equal(fork.paths.length,2);assert.equal(fork.follow.length,2);
   const s=fork.alternate;assert.equal(s[5].length,3);assert.equal(s[5].filter(o=>o[3]).length,1);
   const correct=han(s[5].find(o=>o[3])[0]);
   assert.ok(!han(s[3]).includes(correct));assert.ok(!han(fork.normal[0]).includes(correct));
   for(const line of [s[3],fork.normal[0],...s[5].map(o=>o[0]),...fork.paths.map(p=>p.label)])for(const t of tokens(line))if(/\p{Script=Han}/u.test(t.zh))assert.ok(t.py);
  }
 }
});

test("alternate-route illustrations differ from the main route",async()=>withMockDocument(async()=>{
  const {sceneArt}=await load("art");const {forks}=await load("forks");
  for(const w of worlds)for(const i of [4,8]){
   const a=sceneArt(w.id,i,w.scenes[i][1],0).innerHTML;
   const b=sceneArt(w.id,i,forks[w.id][i].alternate[1],1).innerHTML;
   assert.notEqual(a,b);assert.match(b,/data-variant="1"/);
  }
}));


test("all 70 challenges have distinct actions and explanations; keyword matching cannot strongly favor the answer",async()=>{
 const {readingReasons}=await load("content");const {forks}=await load("forks");const {keywordOverlap}=await load("engine");
 let count=0;
 for(const w of worlds){
  const cases=[...w.scenes.map((s,i)=>[s,normalClues[w.id][i],w.id+":"+i]),...Object.entries(forks[w.id]).map(([i,f])=>[f.alternate,f.normal,w.id+":"+i+":alt"])];
  for(const [scene,normal,key] of cases){
   const opts=scene[5];assert.equal(opts.length,3);assert.equal(opts.filter(o=>o[3]).length,1);assert.equal(new Set(opts.map(o=>o[0])).size,3);assert.ok(readingReasons[key]?.length>15);
   for(const line of [scene[3],normal[0]])for(const [width,margin] of [[1,.08],[2,.12]]){
    const good=keywordOverlap(line,opts.find(o=>o[3])[0],width);
    const distractors=opts.filter(o=>!o[3]).map(o=>keywordOverlap(line,o[0],width));
    assert.ok(good<=Math.max(...distractors)+margin+1e-9,key+" width "+width+" "+good+" > "+distractors);
   }
   count++;
  }
 }
 assert.equal(count,70);
});
test("The Flames of Hope world adapts the book arc with dedicated art and independent saves",async()=>{
 const {storyDialogue}=await load("content");const {forks}=await load("forks");const {routeKey}=await load("engine");
 const book=worlds.find(w=>w.id==="flames_of_hope");
 assert.ok(book,"flames_of_hope world should exist");
 assert.match(book.title,/Flames of Hope/i);
 assert.ok(/\p{Script=Han}/u.test(book.zh));
 const allText=[
  book.subtitle,
  ...chapterRewards[book.id],
  ...book.scenes.flatMap(s=>[s[0],s[2]]),
  ...storyDialogue[book.id],
  ...Object.values(forks[book.id]).flatMap(f=>[f.alternate[0],f.alternate[2],f.dialogue,...f.follow])
 ].join(" ");
 for(const term of ["Luna","Pantala","flamesilk","Wren","Sky","Dusky","Freedom","Cottonmouth","Swordtail"]){
  assert.match(allText,new RegExp(term,"i"),"book world should feature "+term);
 }
 const s=fresh();
 complete(s,progressKey("flames_of_hope","easy"),0,book.scenes[0][3],false,true);
 s.routes[routeKey(progressKey("flames_of_hope","normal"),4)]=1;
 assert.deepEqual(restore(JSON.stringify(s)),s);
 await withMockDocument(async()=>{
  const {sceneArt}=await load("art");
  const dragonSvg=sceneArt("dragon",0,worlds[0].scenes[0][1]).innerHTML;
  const hopeSvg=sceneArt("flames_of_hope",0,book.scenes[0][1]).innerHTML;
  assert.match(hopeSvg,/data-world="flames_of_hope"/);
  assert.notEqual(hopeSvg.replace(/flames_of_hope/g,"X"),dragonSvg.replace(/dragon/g,"X"));
 });
});
test("The Flames of Hope replaces generic wrong feedback with unique bespoke reactions and awards sharp-solve callouts",async()=>{
 const {forks}=await load("forks");const {solveBanner}=await load("engine");
 const book=worlds.find(w=>w.id==="flames_of_hope");
 const allScenes=[...book.scenes,...Object.values(forks[book.id]).map(f=>f.alternate)];
 const wrongOutcomes=[];
 for(const [name,,,, ,opts] of allScenes){
  for(const [,,outcome,correct] of opts){
   if(!correct){
    assert.ok(!/doesn't fit the whole clue|would not solve the problem/i.test(outcome),name+" should not use generic wrong feedback");
    assert.ok(outcome.length>25,name+" wrong outcome should be a vivid reaction");
    wrongOutcomes.push(outcome);
   }
  }
 }
 assert.equal(wrongOutcomes.length,28);
 assert.equal(new Set(wrongOutcomes).size,28);
 assert.equal(solveBanner(true,false).badge,"Sharp thinking! · 一次破解");
 assert.equal(solveBanner(true,true).badge,"First-try solve! · 一次通关");
 assert.equal(solveBanner(false,false).badge,"");
});
test("storyOutcomeArt renders animated hero action and story progress trail for solved and wrong selections",async()=>withMockDocument(async()=>{
 const {storyOutcomeArt}=await load("art");
 for(const w of worlds){
  const win=storyOutcomeArt(w.id,3,w.scenes.length,true,0,25);
  assert.match(win.className,/outcome-stage/);
  assert.match(win.className,/is-solved/);
  assert.match(win.innerHTML,new RegExp('data-world="'+w.id+'"'));
  assert.match(win.innerHTML,/data-outcome="solved"/);
  assert.match(win.innerHTML,/data-step-from="3"/);
  assert.match(win.innerHTML,/data-step-to="4"/);
  assert.match(win.innerHTML,/class="outcome-hero"/);
  assert.match(win.innerHTML,/class="outcome-prop"/);
  assert.match(win.innerHTML,/class="outcome-burst"/);
  assert.match(win.innerHTML,/class="outcome-trail"/);
  assert.match(win.innerHTML,/outcome-node-new/);
  assert.match(win.innerHTML,/\+25 XP/);

  const twist=storyOutcomeArt(w.id,3,w.scenes.length,false,0,0);
  assert.match(twist.className,/is-twist/);
  assert.match(twist.innerHTML,/data-outcome="twist"/);
  assert.match(twist.innerHTML,/data-step-from="3"/);
  assert.match(twist.innerHTML,/data-step-to="3"/);
  assert.match(twist.innerHTML,/class="outcome-puff"/);
  assert.doesNotMatch(twist.innerHTML,/outcome-node-new/);
  assert.doesNotMatch(twist.innerHTML,/\+0 XP/);
 }
 const replay=storyOutcomeArt("flames_of_hope",4,12,true,1,0);
 assert.match(replay.innerHTML,/outcome-flamesilk/);
 assert.doesNotMatch(replay.innerHTML,/\+0 XP/);
}));
test("shuffle is a non-mutating permutation and can vary the correct position",async()=>{
 const {shuffleChoices}=await load("engine");const input=[0,1,2];
 assert.deepEqual(shuffleChoices(input,()=>.999),[0,1,2]);
 assert.deepEqual(shuffleChoices(input,()=>0),[1,2,0]);
 assert.deepEqual(input,[0,1,2]);
});
