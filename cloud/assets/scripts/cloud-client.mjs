import { createAuthClient } from "@neon/auth";
const auth=createAuthClient("https://ep-damp-hall-bhfi020b.neonauth.c-10.eu-central-1.aws.neon.tech/elan/auth");
const apiBase="https://br-broad-wildflower-bhpku4cv-elanapi.compute.c-10.eu-central-1.aws.neon.tech";
const keys=new Set(["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-flexible-gradebook-selected-year-v1","ufar-flexible-gradebook-selected-faculty-v1","ufar-workbook-law-track","ufar-assessments-v1"]);
const values=new Map(), revisions=new Map(), pending=new Map();
let account=null, timer, syncing=false, failed=false, ready=false;
const event=()=>document.dispatchEvent(new Event("elan:cloud-status"));
function unwrap(result){if(result.error)throw new Error(result.error.code||"auth_failed");return result.data;}
async function api(path,method="GET",body){
  const s=unwrap(await auth.getSession());
  if(!s?.user||!s.user.emailVerified||(account&&s.user.id!==account.id))throw Error("session");
  const token=unwrap(await auth.token())?.token;
  if(typeof token!=="string"||token.split(".").length!==3)throw Error("session");
  const r=await fetch(apiBase+path,{method,headers:{Authorization:"Bearer "+token,...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,cache:"no-store"});
  if(!r.ok){const e=Error("api");e.status=r.status;throw e;}
  return r.json();
}
async function initialize(){
  account=null;values.clear();revisions.clear();ready=false;failed=false;
  const s=unwrap(await auth.getSession());
  if(!s?.user||!s.user.emailVerified){ready=true;return;}
  const p=(await api("/v1/profile")).profile;
  account={id:s.user.id,name:p?.display_name||s.user.name,email:s.user.email,academicProfile:p?{facultyId:p.faculty_id,year:Number(p.academic_year)}:null};
  if(p){for(const r of (await api("/v1/state")).state){if(keys.has(r.state_key)){values.set(r.state_key,r.value);revisions.set(r.state_key,r.revision);}}}
  ready=true;
}
async function saveProfile(display_name,faculty_id,academic_year){
  await api("/v1/profile","PUT",{display_name,faculty_id,academic_year});
}
function get(key,fallback){return values.has(key)?values.get(key):fallback;}
function set(key,value){
  if(!ready||!account?.academicProfile||!keys.has(key))return;
  value=String(value);if(values.get(key)===value)return;
  values.set(key,value);pending.set(key,value);clearTimeout(timer);timer=setTimeout(flush,700);event();
}
async function flush(){
  clearTimeout(timer);if(syncing||!pending.size)return !pending.size;
  syncing=true;failed=false;event();
  try{
    for(const [key,value] of [...pending]){
      const rev=revisions.get(key)||0;
      const r=await api("/v1/state/"+key,"PUT",{value,revision:rev});
      revisions.set(key,r.revision);if(pending.get(key)===value)pending.delete(key);
    }
  }catch(e){failed=true;}
  finally{syncing=false;event();if(pending.size&&!failed)timer=setTimeout(flush,250);}
  return !pending.size;
}
window.addEventListener("online",()=>{if(pending.size)flush();});
window.addEventListener("beforeunload",e=>{if(pending.size){e.preventDefault();e.returnValue="";}});
function importLegacy(data){
  if(!ready||!account?.academicProfile||!data||data.format!=="elan-academic-state-v1"||!data.state||typeof data.state!=="object"||Array.isArray(data.state))throw Error("import");
  const entries=Object.entries(data.state);
  for(const [k,v] of entries){if(!keys.has(k)||typeof v!=="string"||new TextEncoder().encode(v).length>131072)throw Error("import");if(["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-assessments-v1"].includes(k))JSON.parse(v);}
  let added=0;for(const [k,v] of entries){if(!values.has(k)){set(k,v);added++;}}return added;
}
function exportState(){return {format:"elan-academic-state-v1",state:Object.fromEntries(values)};}
window.ElanCloud={auth,unwrap,initialize,saveProfile,get,set,flush,keys,importLegacy,exportState,get account(){return account},get ready(){return ready},get status(){return failed?"error":syncing||pending.size?"pending":"saved"},get unsaved(){return pending.size>0}};
