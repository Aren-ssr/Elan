import { createPublicKey, verify } from "node:crypto";
import { readFile } from "node:fs/promises";

const keys = new Set(["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-flexible-gradebook-selected-year-v1","ufar-flexible-gradebook-selected-faculty-v1","ufar-workbook-law-track","ufar-assessments-v1"]);
const allowedOrigins = new Set(["https://aren-ssr.github.io","https://br-broad-wildflower-bhpku4cv-elanapi.compute.c-10.eu-central-1.aws.neon.tech"]);
const authIssuer = new URL(process.env.NEON_AUTH_BASE_URL).origin;
const dbUrl = process.env.DATABASE_URL;
const sqlUrl = "https://" + new URL(dbUrl).hostname + "/sql";
let jwks = [], fetchedAt = 0, refresh;
const limits = new Map();
const staticFiles = new Set(["/","/index.html","/app.webmanifest","/service-worker.js","/assets/styles/elan.css","/assets/icons/elan-192.png","/assets/icons/elan-512.png","/assets/icons/elan-maskable-512.png","/assets/icons/elan-apple-touch.png","/assets/scripts/catalogs.js","/assets/scripts/student-account.js","/assets/scripts/academic-library.js","/assets/scripts/gradebook.js","/assets/scripts/exam-planner.js","/assets/scripts/site.js","/assets/scripts/cloud-boot.js","/assets/scripts/cloud-client.bundle.js"]);
const q = (query, params=[]) => ({query,params});

async function identity(request) {
  const header = request.headers.get("authorization") || "";
  if (!header.startsWith("Bearer ") || header.length > 8192) throw Error("unauthorized");
  const token = header.slice(7), parts = token.split(".");
  if (parts.length !== 3 || parts.some(p => !/^[A-Za-z0-9_-]+$/.test(p))) throw Error("unauthorized");
  const [h,p,s] = parts;
  const j = JSON.parse(Buffer.from(h,"base64url").toString());
  if (j.alg !== "EdDSA" || typeof j.kid !== "string") throw Error("unauthorized");
  const now = Date.now();
  if (!fetchedAt || now - fetchedAt > 300000 || (!jwks.some(k=>k.kid===j.kid) && now-fetchedAt>30000)) {
    if (!refresh) refresh = (async()=> {
      const res = await fetch(process.env.NEON_AUTH_JWKS_URL,{signal:AbortSignal.timeout(5000)});
      if (!res.ok) throw Error("JWKS");
      const data = await res.json();
      if (!Array.isArray(data.keys)) throw Error("JWKS");
      jwks = data.keys; fetchedAt = Date.now();
    })().finally(()=>{refresh=undefined;});
    await refresh;
  }
  const key = jwks.find(k=>k.kid===j.kid && k.kty==="OKP" && k.crv==="Ed25519");
  if (!key || !verify(null,Buffer.from(h+"."+p),createPublicKey({key,format:"jwk"}),Buffer.from(s,"base64url"))) throw Error("unauthorized");
  const claims=JSON.parse(Buffer.from(p,"base64url").toString());
  const secs=Math.floor(Date.now()/1000);
  if (claims.iss!==authIssuer || !(claims.aud===authIssuer || (Array.isArray(claims.aud)&&claims.aud.includes(authIssuer))) ||
      !Number.isFinite(claims.exp) || claims.exp<=secs || !Number.isFinite(claims.iat) || claims.iat>secs+30 || claims.exp-claims.iat>960 ||
      (claims.nbf!==undefined&&(!Number.isFinite(claims.nbf)||claims.nbf>secs)) || claims.banned===true || claims.emailVerified!==true ||
      typeof claims.sub!=="string" || !claims.sub || claims.sub.length>255) throw Error("unauthorized");
  return claims.sub;
}
async function sql(user, statements) {
  const queries=[q("SET LOCAL ROLE elan_app"),q("SELECT set_config('elan.user_id',$1,true)",[user]),...statements];
  const res=await fetch(sqlUrl,{method:"POST",headers:{"Neon-Connection-String":dbUrl,"Neon-Raw-Text-Output":"true","Neon-Array-Mode":"true","Content-Type":"application/json"},body:JSON.stringify({queries}),signal:AbortSignal.timeout(10000)});
  if(!res.ok)throw Error("database");
  const data=await res.json();
  if(!Array.isArray(data.results)||data.results.length!==queries.length)throw Error("database");
  return data.results.slice(2).map(r=>r.rows.map(row=>Object.fromEntries(r.fields.map((f,i)=>[f.name,row[i]]))));
}
async function readBody(req, max=150000) {
  if(!req.headers.get("content-type")?.startsWith("application/json"))throw Error("invalid");
  if(Number(req.headers.get("content-length")||0)>max)throw Error("invalid");
  const reader=req.body?.getReader(); if(!reader)throw Error("invalid");
  const chunks=[]; let n=0;
  while(true){const {value,done}=await reader.read();if(done)break;n+=value.length;if(n>max){await reader.cancel();throw Error("invalid");}chunks.push(value);}
  try{return JSON.parse(Buffer.concat(chunks).toString());}catch{throw Error("invalid");}
}
function rate(user) {
  const now=Date.now();
  if(limits.size>20000)for(const [id,e] of limits)if(now-e.start>=60000)limits.delete(id);
  let e=limits.get(user);if(!e||now-e.start>=60000){if(limits.size>20000)return false;e={start:now,count:0};limits.set(user,e);}
  return ++e.count<=120;
}
export default {async fetch(request){
  const headers={"Cache-Control":"no-store","Content-Type":"application/json; charset=utf-8","X-Content-Type-Options":"nosniff","Vary":"Origin"};
  const supplied=request.headers.get("origin");
  if(allowedOrigins.has(supplied))Object.assign(headers,{"Access-Control-Allow-Origin":supplied,"Access-Control-Allow-Methods":"GET, PUT, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type","Access-Control-Max-Age":"600"});
  const response=(status,data)=>new Response(JSON.stringify(data),{status,headers});
  if(supplied&&!allowedOrigins.has(supplied))return response(403,{error:"origin"});
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
  const path=new URL(request.url).pathname;
  if((request.method==="GET"||request.method==="HEAD")&&staticFiles.has(path)){
    try {
      const file=path==="/"?"index.html":path.slice(1);
      const data=await readFile(new URL("public/"+file,import.meta.url));
      const ext=file.split(".").pop();
      const mime={html:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",css:"text/css; charset=utf-8",png:"image/png",webmanifest:"application/manifest+json"}[ext];
      return new Response(request.method==="HEAD"?null:data,{status:200,headers:{"Content-Type":mime,"Cache-Control":"no-cache","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","X-Frame-Options":"DENY"}});
    }catch{return response(404,{error:"preview_not_bundled"});}
  }
  if(path==="/health"&&request.method==="GET")return response(200,{status:"ok"});
  if(!["GET","PUT"].includes(request.method))return response(405,{error:"method"});
  let user;try{user=await identity(request);}catch{return response(401,{error:"unauthorized"});}
  if(!rate(user))return response(429,{error:"rate_limit"});
  try {
    if(path==="/v1/profile"&&request.method==="GET"){
      const [rows]=await sql(user,[q("SELECT display_name,faculty_id,academic_year FROM elan.student_profiles WHERE user_id=$1",[user])]);
      return response(200,{profile:rows[0]||null});
    }
    if(path==="/v1/profile"&&request.method==="PUT"){
      const b=await readBody(request,4096);
      if(!b||typeof b.display_name!=="string"||!b.display_name.trim()||b.display_name.length>120||typeof b.faculty_id!=="string"||!b.faculty_id.trim()||b.faculty_id.length>80||!Number.isInteger(b.academic_year)||b.academic_year<1||b.academic_year>8)return response(400,{error:"invalid_profile"});
      const [rows]=await sql(user,[q("INSERT INTO elan.student_profiles(user_id,display_name,faculty_id,academic_year) VALUES($1,$2,$3,$4) ON CONFLICT(user_id) DO UPDATE SET display_name=excluded.display_name,faculty_id=excluded.faculty_id,academic_year=excluded.academic_year,updated_at=now() RETURNING display_name,faculty_id,academic_year",[user,b.display_name.trim(),b.faculty_id,String(b.academic_year)])]);
      return response(200,{profile:rows[0]});
    }
    if(path==="/v1/state"&&request.method==="GET"){
      const [rows]=await sql(user,[q("SELECT state_key,value,revision FROM elan.student_state WHERE user_id=$1 ORDER BY state_key",[user])]);
      return response(200,{state:rows.map(r=>({...r,revision:Number(r.revision)}))});
    }
    if(path.startsWith("/v1/state/")&&request.method==="PUT"){
      const key=path.slice(10);
      if(!keys.has(key))return response(404,{error:"key"});
      const b=await readBody(request,270000);
      if(!b||typeof b.value!=="string"||Buffer.byteLength(b.value)>131072||!Number.isSafeInteger(b.revision)||b.revision<0||b.revision>=2147483647)return response(400,{error:"invalid_state"});
      if(["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-assessments-v1"].includes(key)){try{JSON.parse(b.value);}catch{return response(400,{error:"invalid_json"});}}
      const query=b.revision===0?
        q("INSERT INTO elan.student_state(user_id,state_key,value) VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING revision",[user,key,b.value]):
        q("UPDATE elan.student_state SET value=$3,revision=revision+1,updated_at=now() WHERE user_id=$1 AND state_key=$2 AND revision=$4 RETURNING revision",[user,key,b.value,String(b.revision)]);
      const [rows]=await sql(user,[query]);
      if(!rows.length)return response(409,{error:"conflict"});
      return response(200,{revision:Number(rows[0].revision)});
    }
    return response(404,{error:"not_found"});
  }catch(e){return response(e.message==="invalid"?400:503,{error:e.message==="invalid"?"invalid_request":"service_unavailable"});}
}};
