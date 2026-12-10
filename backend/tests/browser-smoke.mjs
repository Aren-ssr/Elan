import { chromium } from "playwright";
import { createServer } from "node:http";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve, extname, sep } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
const root=resolve(fileURLToPath(new URL("../../",import.meta.url)));
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".png":"image/png",".webmanifest":"application/manifest+json"};
const server=createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,"http://127.0.0.1").pathname;
    const file=resolve(root,"."+ (path.endsWith("/") ? path+"index.html" : path));
    if(!file.startsWith(root+sep))throw Error("outside root");
    const data=await readFile(file);res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream"});res.end(data);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const base="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.ELAN_TEST_CHROMIUM_PATH});
const keys=["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-flexible-gradebook-selected-year-v1","ufar-flexible-gradebook-selected-faculty-v1","ufar-workbook-law-track","ufar-assessments-v1"];
const student={id:"synthetic-student",name:"Synthetic Student",email:"student@example.invalid",academicProfile:{facultyId:"informatics",year:1}};
const fixture=await mkdtemp(resolve(tmpdir(),"elan-academics-"));
const fixturePaths=[
  "Materials/03_Assessment_weights/Droit 1.pdf",
  "Materials/01_Curricula/Finance/Synthetic Economics Seminar.pdf",
  "Materials/04_Timetables/Synthetic undated timetable.pdf",
  "Materials/Unsorted/Synthetic reference.pdf",
  "Materials/Unsorted/Synthetic note.txt",
];
const moodleOrigin="https://moodle.ufar.am";

function syntheticPDF(){
  const objects=[
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] >>",
  ];
  let contents="%PDF-1.4\n% Synthetic test file\n";
  const offsets=objects.map((object,index)=>{
    const offset=contents.length;
    contents+=`${index+1} 0 obj\n${object}\nendobj\n`;
    return String(offset).padStart(10,"0")+" 00000 n \n";
  });
  return contents+`xref\n0 4\n0000000000 65535 f \n${offsets.join("")}trailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n${contents.length}\n%%EOF\n`;
}

async function makeAcademicContext(local=false){
  const context=await browser.newContext({serviceWorkers:"block"});
  await context.addInitScript(({local,student})=>{
    if(window.top!==window)return;
    localStorage.setItem("ufar-lang","0");
    if(local){
      localStorage.setItem("elan-accounts-v1",JSON.stringify({accounts:[{...student,version:1}],legacyOwner:""}));
      sessionStorage.setItem("elan-session-v1",JSON.stringify({id:student.id,version:1}));
    }
  },{local,student});
  await context.route("**/*",route=>{
    const request=route.request();
    return new URL(request.url()).origin===base && ["GET","HEAD"].includes(request.method())
      ? route.continue() : route.abort();
  });
  return context;
}

async function checkAcademicFolder(page){
  const unexpectedRequests=[];
  page.on("request",request=>{
    const url=new URL(request.url());
    if(["http:","https:"].includes(url.protocol) && (url.origin!==base ||
      !["GET","HEAD"].includes(request.method()) || /\/moodle-files\/|\.pdf$/i.test(url.pathname))){
      unexpectedRequests.push(`${request.method()} ${url.pathname}`);
    }
  });
  await page.locator('[data-page-link="academics"]').first().click();
  await page.locator("#academics").waitFor({state:"visible"});
  const tab=name=>page.locator("#academic-tabs").getByRole("button",{name,exact:true});
  const card=name=>page.locator("#academic-results .academic-card").filter({hasText:name});
  const faculty=page.locator("#academic-faculty");
  const year=page.locator("#academic-year");
  const week=page.locator("#academic-week");
  const search=page.locator("#academic-search");

  await tab("Exam practice").click();
  const resultLink=id=>page.locator(`#academic-results a[href$="?id=${id}"]`);
  const algorithms=resultLink("23312");
  const english=resultLink("7815");
  assert.equal(await resultLink("16637").count(),1,"English B2 classroom practice is listed");
  await faculty.selectOption("informatics");
  await year.selectOption("1");
  const algorithmHref=await algorithms.getAttribute("href");
  assert.equal(algorithmHref,moodleOrigin+"/mod/resource/view.php?id=23312");
  const algorithmTitle=await page.locator("#academic-results .academic-card")
    .filter({has:page.locator('a[href$="?id=23312"]')}).getByRole("heading",{level:2}).innerText();
  await search.fill(algorithmTitle);
  assert.equal(await algorithms.getAttribute("href"),algorithmHref,"search retains the Moodle activity link");
  await search.clear();
  for(const [language,query,hint] of [
    [1,"նմուշ ալգորիթմներ","Վերնագիր, առարկա կամ ֆայլի անուն"],
    [2,"алгоритмы образец","Название, предмет или имя файла"],
    [3,"CONTROLE_algorithmique","Titre, matière ou nom de fichier"],
    [0,"sample algorithms","Title, subject or filename"],
  ]){
    await page.locator("#language-toggle").click();
    await page.locator("#lang-"+language).click();
    assert.equal(await search.getAttribute("placeholder"),hint);
    await search.fill(query);
    assert.equal(await algorithms.getAttribute("href"),algorithmHref);
    await search.fill("no-such-material");
    await page.locator("#academic-results button").click();
    assert.equal(await search.inputValue(),"");
    assert.equal(await search.evaluate(el=>el===document.activeElement),true);
    assert.equal(await faculty.inputValue(),"informatics");
    assert.equal(await year.inputValue(),"1");
  }
  await year.selectOption("2");
  assert.equal(await algorithms.count(),0,"first-year practice is filtered out for year two");
  await year.selectOption("");
  await faculty.selectOption("law");
  assert.equal(await algorithms.count(),0,"Informatics practice is filtered out for Law");
  assert.equal(await english.getAttribute("href"),moodleOrigin+"/mod/resource/view.php?id=7815",
    "shared English practice is available for Law");

  await faculty.selectOption("all");
  await tab("Timetable").click();
  await week.selectOption("01.09.2026-05.09.2026");
  const weekHref=moodleOrigin+"/mod/folder/view.php?id=24931";
  const knownSchedule=card("1_01.09.2026-05.09.2026");
  assert.equal(await knownSchedule.locator(`a[href="${weekHref}"]`).count(),1,
    "known timetable card links to its verified Moodle week folder");

  assert.equal(await tab("Other PDFs").count(),0);
  await page.locator("#academic-folder").setInputFiles(fixture);
  await tab("Other PDFs").waitFor({state:"visible"});

  await tab("Assessment weights").click();
  await faculty.selectOption("law");
  await year.selectOption("1");
  const known=card("Droit 1");
  const knownLink=known.getByRole("link",{name:"Download",exact:true});
  assert.match(await knownLink.getAttribute("href"),/^blob:/);
  await year.selectOption("2");
  assert.equal(await known.count(),0,"known document retains its original year");
  await year.selectOption("1");
  await faculty.selectOption("finance");
  assert.equal(await known.count(),0,"known document retains its original faculty");

  await faculty.selectOption("all");
  await year.selectOption("");
  await tab("Study plans").click();
  const added=card("Synthetic Economics Seminar");
  const localUrl=await added.getByRole("link",{name:"Download",exact:true}).getAttribute("href");
  assert.match(localUrl,/^blob:/);
  assert.match(await page.evaluate(async url=>(await (await fetch(url)).text()),localUrl),/^%PDF-1\.4\n% Synthetic test file/);

  await tab("Timetable").click();
  await week.selectOption({label:"Week unspecified"});
  assert.match(await card("Synthetic undated timetable").getByRole("link",{name:"Download",exact:true}).getAttribute("href"),/^blob:/);

  await tab("Other PDFs").click();
  const other=card("Synthetic reference");
  const otherUrl=await other.getByRole("link",{name:"Download",exact:true}).getAttribute("href");
  assert.match(otherUrl,/^blob:/);
  assert.equal(await card("Synthetic note").count(),0,"non-PDF files are ignored");
  await other.getByRole("button",{name:"View PDF",exact:true}).click();
  await page.locator("#academic-viewer").waitFor({state:"visible"});
  assert.equal(await page.locator("#academic-frame").getAttribute("src"),otherUrl);
  await page.locator("#academic-close").click();
  assert.deepEqual(unexpectedRequests,[],"academic links render without remote requests and PDF imports stay on-device");
}

try{
 for(const relative of fixturePaths){
  const file=resolve(fixture,relative);
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,relative.endsWith(".pdf") ? syntheticPDF() : "Synthetic text file.");
 }
 for(const signedIn of [false,true]){
  const context=await makeAcademicContext();
  const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/assets/scripts/cloud-client.bundle.js",route=>route.fulfill({contentType:"text/javascript",body:
  "const v=new Map();window.ElanCloud={ready:true,account:"+JSON.stringify(signedIn?student:null)+
  ",keys:new Set("+JSON.stringify(keys)+"),initialize:async()=>{},status:'saved',get:(k,f)=>v.get(k)??f,set:(k,x)=>v.set(k,x),exportState:()=>({format:'elan-academic-state-v1',state:Object.fromEntries(v)}),auth:{},unsaved:false};"}));
  await page.goto(base+"/cloud/");await page.waitForFunction(()=>document.body.dataset.signedIn!==undefined);
  await page.locator("#account-open").click();await page.locator("#auth-view").waitFor({state:"visible"});
  assert.equal(await page.locator(signedIn?"#auth-profile":"#auth-login").isVisible(),true);
  await page.locator("#account-close").click();
  await page.locator('[data-page-link="gradebook"]').first().click();await page.locator("#gradebook").waitFor({state:"visible"});
  await page.evaluate(()=>set("ufar-year-one-v1",'{"test":15}'));
  assert.equal(await page.evaluate(()=>pref("ufar-year-one-v1","{}")),'{"test":15}');
  if(signedIn){assert.equal(await page.evaluate(()=>window.ElanCloud.get("ufar-year-one-v1","")),'{"test":15}');assert.equal(await page.evaluate(()=>localStorage.getItem("elan-guest-v2:ufar-year-one-v1")),null);}
  else{assert.equal(await page.evaluate(()=>localStorage.getItem("elan-guest-v2:ufar-year-one-v1")),'{"test":15}');}
  if(signedIn)await checkAcademicFolder(page);
  else {
   await page.locator('[data-page-link="academics"]').first().click();
   await page.locator("#auth-login").waitFor({state:"visible"});
   assert.equal(await page.locator("#academics").isVisible(),false);
  }
  assert.deepEqual(errors,[]);
  await context.close();
 }
 const context=await makeAcademicContext(true);
 const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto(base);
 await page.waitForFunction(()=>document.body.dataset.signedIn==="true");
 await checkAcademicFolder(page);
 assert.deepEqual(errors,[]);
 await context.close();
 console.log("Chromium guest and simulated account tests passed, including local and cloud Academic Desk imports and Moodle practice links.");
}finally{
 await browser.close();
 await new Promise(resolve=>server.close(resolve));
 await rm(fixture,{recursive:true,force:true});
}
