import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import assert from "node:assert/strict";
const root=resolve(".");
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".png":"image/png",".webmanifest":"application/manifest+json"};
const server=createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,"http://127.0.0.1").pathname;
    const file=resolve(root,"."+ (path==="/"?"/index.html":path));
    if(!file.startsWith(root+sep))throw Error("outside root");
    const data=await readFile(file);res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream"});res.end(data);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.ELAN_TEST_BROWSER});
const keys=["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-flexible-gradebook-selected-year-v1","ufar-flexible-gradebook-selected-faculty-v1","ufar-workbook-law-track","ufar-assessments-v1"];
function mockCloudClient(signedIn, keys) {
  const saved = new Map();
  window.ElanCloud = {
    ready:true,
    account:signedIn ? {id:'synthetic-student',name:'Synthetic Student',email:'student@example.invalid',academicProfile:{facultyId:'informatics',year:1}} : null,
    keys:new Set(keys),
    initialize:async()=>{},
    status:'saved',
    get:(key,fallback)=>saved.get(key)??fallback,
    set:(key,value)=>saved.set(key,value),
    exportState:()=>({format:'elan-academic-state-v1',state:Object.fromEntries(saved)}),
    auth:{
      signIn:{email:()=>new Promise(resolve=>{window.loginCalls=(window.loginCalls||0)+1;window.finishLogin=resolve;})},
      signUp:{email:async fields=>{window.registration=fields;return {data:{}};}},
      getSession:async()=>({data:null}),
      emailOtp:{
        sendVerificationOtp:async()=>{window.codeCalls=(window.codeCalls||0)+1;return {data:{}};},
        verifyEmail:async fields=>{window.verification=fields;return {data:{}};},
      },
    },
    unwrap(result) {
      if(result.error) throw new Error(result.error.code);
      return result.data;
    },
    unsaved:false,
  };
}
try{
 for(const signedIn of [false,true]){
  const context=await browser.newContext();
  const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/assets/scripts/cloud-client.bundle.js",route=>route.fulfill({contentType:"text/javascript",body:
    `(${mockCloudClient.toString()})(${JSON.stringify(signedIn)}, ${JSON.stringify(keys)});`}));
  await page.goto(base);await page.waitForFunction(()=>document.body.dataset.signedIn!==undefined);
  await page.locator('#language-toggle').click();
  await page.locator('#lang-0').click();
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  await page.locator('#theme').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await page.locator("#account-open").click();await page.locator("#auth-view").waitFor({state:"visible"});
  assert.equal(await page.locator(signedIn?"#auth-profile":"#auth-login").isVisible(),true);
  if(!signedIn){
   await page.locator('#auth-login [data-auth-view="register"]').click();
   assert.equal(await page.locator('#auth-view').getAttribute('data-view'),'register');
   await page.locator('#register-password').fill('Example1');
   assert.equal(await page.locator('#register-password-help [data-met="true"]').count(),3);
   await page.locator('#auth-register [data-auth-view="login"]').click();
   await page.locator('#login-email').fill('student@example.invalid');
   await page.locator('#login-password').fill('Example1');
   await page.locator('#auth-login [type=submit]').click();
   await page.locator('#auth-login[aria-busy="true"]').waitFor();
   await page.locator('#auth-login').evaluate(form=>form.requestSubmit());
   assert.equal(await page.evaluate(()=>window.loginCalls),1);
   await page.evaluate(()=>window.finishLogin({error:{code:'INVALID_EMAIL_OR_PASSWORD'}}));
   await page.locator('#auth-error').waitFor();
   assert.match(await page.locator('#auth-error').textContent(),/check your email and password/i);
   await page.locator('#login-password').fill('Example1');
   await page.locator('#auth-login [type=submit]').click();
   await page.evaluate(()=>window.finishLogin({error:{code:'EMAIL_NOT_VERIFIED'}}));
   await page.locator('#auth-recovery').waitFor();
   assert.equal(await page.evaluate(()=>window.codeCalls||0),0);
   await page.locator('#auth-recovery').getByRole('button',{name:/send.*code/i}).click();
   await page.waitForFunction(()=>window.codeCalls===1);
   await page.locator('#recovery-code').fill('123456');
   await page.locator('#recovery-code').press('Enter');
   await page.locator('#auth-login').waitFor();
   assert.equal(await page.locator('#login-email').inputValue(),'student@example.invalid');
   assert.equal(await page.evaluate(()=>window.verification.otp),'123456');
   await page.locator('#auth-login [data-auth-view="register"]').click();
   await page.locator('#register-name').fill('Synthetic Student');
   await page.locator('#register-email').fill('student@example.invalid');
   await page.locator('#register-password').fill('Example1');
   await page.locator('#register-confirm').fill('Different1');
   await page.locator('#register-faculty').selectOption('informatics');
   await page.locator('#register-year').selectOption('1');
   await page.locator('#auth-register [type=submit]').click();
   assert.match(await page.locator('#auth-error').textContent(),/passwords differ/i);
   assert.equal(await page.evaluate(()=>Boolean(window.registration)),false);
   await page.locator('#register-confirm').fill('Example1');
   await page.locator('#auth-register [type=submit]').click();
   await page.locator('#auth-recovery').waitFor();
   assert.equal(await page.evaluate(()=>window.registration.email),'student@example.invalid');
  }
  await page.locator("#account-close").click();
  await page.locator('[data-page-link="gradebook"]').first().click();await page.locator("#gradebook").waitFor({state:"visible"});
  await page.evaluate(()=>set("ufar-year-one-v1",'{"test":15}'));
  assert.equal(await page.evaluate(()=>pref("ufar-year-one-v1","{}")),'{"test":15}');
  if(signedIn){assert.equal(await page.evaluate(()=>window.ElanCloud.get("ufar-year-one-v1","")),'{"test":15}');assert.equal(await page.evaluate(()=>localStorage.getItem("elan-guest-v2:ufar-year-one-v1")),null);}
  else{assert.equal(await page.evaluate(()=>localStorage.getItem("elan-guest-v2:ufar-year-one-v1")),'{"test":15}');}
  await page.locator('[data-page-link="planner"]').first().click();
  await page.locator('#plan-faculty').selectOption('informatics');
  await page.locator('#plan-year').selectOption('1');
  await page.locator('#plan-semester').selectOption({index:1});
  await page.locator('#plan-subject').selectOption({index:1});
  await page.locator('#plan-grade').fill('12.58');
  assert.equal(await page.locator('#plan-grade').getAttribute('aria-invalid'),'true');
  await page.locator('#plan-grade').fill('11');
  await page.locator('.grade-step-field').filter({has:page.locator('#plan-grade')}).getByRole('button',{name:/increase/i}).click();
  assert.equal(await page.locator('#plan-grade').inputValue(),'11.5');
  await page.locator('#plan-weight').selectOption('40');
  await page.locator('#plan-submit').click();
  assert.equal(await page.locator('#plan-total').textContent(),'40%');
  assert.match(await page.locator('#plan-next-grade').textContent(),/^9 \/ 20$/);
  await page.locator('#plan-final').fill('12');
  await page.locator('#plan-final-form button[data-t="76"]').click();
  assert.equal(await page.locator('#plan-total').textContent(),'100%');
  await page.locator('#plan-apply').click();
  assert.match(await page.locator('#plan-saved').textContent(),/11\.80 \/ 20/);
  await page.locator('[data-page-link="academics"]').first().click();
  if(signedIn) await page.locator('#academics').waitFor();
  else await page.locator('#auth-login').waitFor();
  if(signedIn){
   await page.evaluate(()=>{window.ElanCloud.hasConflicts=true;document.dispatchEvent(new Event('elan:cloud-status'));});
   const download=page.waitForEvent('download');
   await page.locator('#cloud-notice').getByRole('button',{name:'Export grades'}).click();
   assert.equal((await download).suggestedFilename(),'elan-academic-state.json');
  }
  assert.deepEqual(errors,[]);
  await context.close();
 }
 const delayedContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const delayed=await delayedContext.newPage();
 await delayed.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>{
  const install=new Event('beforeinstallprompt',{cancelable:true});
  install.prompt=async()=>{window.installPromptCalls=(window.installPromptCalls||0)+1;};
  window.dispatchEvent(install);
 }));
 await delayed.route('**/assets/scripts/cloud-client.bundle.js',async route=>{
  await new Promise(resolve=>setTimeout(resolve,10500));
  try{await route.abort();}catch{/* The guest flow has already closed. */}
 });
 await delayed.goto(base,{waitUntil:'domcontentloaded'});
 await delayed.waitForFunction(()=>document.body.dataset.signedIn==='false',{},{timeout:9500});
 assert.match(await delayed.locator('#cloud-notice').textContent(),/հյուր/);
 await delayed.locator('[data-page-link="gradebook"]').first().click();
 await delayed.locator('#gradebook').waitFor();
 await delayed.locator('#get-app').click();
 await delayed.waitForFunction(()=>window.installPromptCalls===1);
 await delayed.locator('#get-app').click();
 assert.equal(await delayed.locator('#get-app').getAttribute('aria-expanded'),'true');
 await delayed.locator('#get-app').click();
 assert.equal(await delayed.locator('#get-app').getAttribute('aria-expanded'),'false');
 await delayedContext.close();
 console.log("Chromium guest, simulated account, calculator and delayed startup checks passed.");
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
