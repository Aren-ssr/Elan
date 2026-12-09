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
const browser=await chromium.launch({headless:true});
const keys=["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-flexible-gradebook-selected-year-v1","ufar-flexible-gradebook-selected-faculty-v1","ufar-workbook-law-track","ufar-assessments-v1"];
try{
 for(const signedIn of [false,true]){
  const context=await browser.newContext();
  const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/assets/scripts/cloud-client.bundle.js",route=>route.fulfill({contentType:"text/javascript",body:
  "const v=new Map();window.ElanCloud={ready:true,account:"+JSON.stringify(signedIn?{id:"synthetic-student",name:"Synthetic Student",email:"student@example.invalid",academicProfile:{facultyId:"informatics",year:1}}:null)+
  ",keys:new Set("+JSON.stringify(keys)+"),initialize:async()=>{},status:'saved',get:(k,f)=>v.get(k)??f,set:(k,x)=>v.set(k,x),exportState:()=>({format:'elan-academic-state-v1',state:Object.fromEntries(v)}),auth:{},unsaved:false};"}));
  await page.goto(base);await page.waitForFunction(()=>document.body.dataset.signedIn!==undefined);
  await page.locator("#account-open").click();await page.locator("#auth-view").waitFor({state:"visible"});
  assert.equal(await page.locator(signedIn?"#auth-profile":"#auth-login").isVisible(),true);
  await page.locator("#account-close").click();
  await page.locator('[data-page-link="gradebook"]').first().click();await page.locator("#gradebook").waitFor({state:"visible"});
  await page.evaluate(()=>set("ufar-year-one-v1",'{"test":15}'));
  assert.equal(await page.evaluate(()=>pref("ufar-year-one-v1","{}")),'{"test":15}');
  if(signedIn){assert.equal(await page.evaluate(()=>window.ElanCloud.get("ufar-year-one-v1","")),'{"test":15}');assert.equal(await page.evaluate(()=>localStorage.getItem("elan-guest-v2:ufar-year-one-v1")),null);}
  else{assert.equal(await page.evaluate(()=>localStorage.getItem("elan-guest-v2:ufar-year-one-v1")),'{"test":15}');}
  assert.deepEqual(errors,[]);
  await context.close();
 }
 console.log("Chromium guest and simulated cloud-account frontend smoke tests passed.");
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
