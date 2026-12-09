import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
const issuer="https://auth.example.test";
process.env.NEON_AUTH_BASE_URL=issuer+"/auth";
process.env.NEON_AUTH_JWKS_URL=issuer+"/auth/.well-known/jwks.json";
process.env.DATABASE_URL="postgresql://test:fake@db.example.test/elan";
const {publicKey,privateKey}=generateKeyPairSync("ed25519");
const jwk={...publicKey.export({format:"jwk"}),kid:"test"};
const calls=[];
globalThis.fetch=async(url,init)=>{
  if(String(url).startsWith(issuer))return Response.json({keys:[jwk]});
  assert.equal(url,"https://db.example.test/sql");
  const {queries}=JSON.parse(init.body);calls.push(queries);
  const results=queries.map((entry,i)=>{
    if(i<2)return {fields:[],rows:[]};
    if(entry.query.startsWith("SELECT state_key"))return {fields:[{name:"state_key"},{name:"value"},{name:"revision"}],rows:[["ufar-year-one-v1","{}","2"]]};
    if(entry.query.startsWith("UPDATE")&&entry.params[3]==="2")return {fields:[{name:"revision"}],rows:[["3"]]};
    return {fields:[],rows:[]};
  });
  return Response.json({results});
};
const {default:api}=await import("../index.mjs");
function token(extra={}){
  const now=Math.floor(Date.now()/1000);
  const h=Buffer.from(JSON.stringify({alg:"EdDSA",kid:"test"})).toString("base64url");
  const p=Buffer.from(JSON.stringify({iss:issuer,aud:issuer,sub:"student-a",iat:now,exp:now+900,emailVerified:true,...extra})).toString("base64url");
  return h+"."+p+"."+sign(null,Buffer.from(h+"."+p),privateKey).toString("base64url");
}
function req(path,method="GET",body,auth=token(),origin="https://aren-ssr.github.io"){
  return new Request("https://api.example.test"+path,{method,headers:{Origin:origin,...(auth?{Authorization:"Bearer "+auth}:{}),...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined});
}
test("unauthenticated and malformed tokens never reach SQL",async()=>{
  const before=calls.length;
  for(const a of [null,"wrong",token({aud:"another-app"}),token({emailVerified:false}),token({exp:1}),token({banned:true})]){
    assert.equal((await api.fetch(req("/v1/state","GET",undefined,a))).status,401);
  }
  assert.equal(calls.length,before);
});
test("untrusted browser origin rejected",async()=>{
  assert.equal((await api.fetch(req("/v1/state","GET",undefined,token(),"https://other.example"))).status,403);
});
test("JWT identity sets transaction-local database role and scope",async()=>{
  const r=await api.fetch(req("/v1/state"));
  assert.equal(r.status,200);
  assert.deepEqual((await r.json()).state,[{state_key:"ufar-year-one-v1",value:"{}",revision:2}]);
  assert.equal(calls.at(-1)[0].query,"SET LOCAL ROLE elan_app");
  assert.deepEqual(calls.at(-1)[1].params,["student-a"]);
  assert.deepEqual(calls.at(-1)[2].params,["student-a"]);
});
test("state update ignores caller-supplied user id",async()=>{
  const r=await api.fetch(req("/v1/state/ufar-year-one-v1","PUT",{value:'{"a":5}',revision:2,user_id:"victim"}));
  assert.equal(r.status,200);assert.equal((await r.json()).revision,3);
  assert.deepEqual(calls.at(-1)[2].params,["student-a","ufar-year-one-v1",'{"a":5}',"2"]);
});
test("conflict is not silently overwritten",async()=>{
  const r=await api.fetch(req("/v1/state/ufar-year-one-v1","PUT",{value:"{}",revision:1}));
  assert.equal(r.status,409);
});
test("unsupported state keys and malformed JSON rejected",async()=>{
  assert.equal((await api.fetch(req("/v1/state/password","PUT",{value:"x",revision:0}))).status,404);
  assert.equal((await api.fetch(req("/v1/state/ufar-year-one-v1","PUT",{value:"x",revision:0}))).status,400);
});
