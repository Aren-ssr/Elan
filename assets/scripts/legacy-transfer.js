/* Export only the signed-in local account's academic data. Never export passwords, recovery codes, email or session data. */
(()=>{const keys=["ufar-year-one-v1","ufar-flexible-gradebook-v1","ufar-flexible-gradebook-selected-year-v1","ufar-flexible-gradebook-selected-faculty-v1","ufar-workbook-law-track","ufar-assessments-v1"];
if(document.body.dataset.signedIn!=="true")return;
const actions=document.querySelector("#auth-profile .account-actions");if(!actions)return;
const b=document.createElement("button");b.type="button";b.className="secondary";b.id="legacy-export";
const label=()=>{b.textContent=["Export grades","Արտահանել գնահատականները","Экспорт оценок","Exporter les notes"][lang]||"Export grades";};
b.addEventListener("click",()=>{try{const state={};for(const key of keys){const value=localStorage.getItem(studentStorageKey(key));if(value!==null)state[key]=value;}const url=URL.createObjectURL(new Blob([JSON.stringify({format:"elan-academic-state-v1",state},null,2)],{type:"application/json"}));const link=document.createElement("a");link.href=url;link.download="elan-academic-state.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch{alert("Export unavailable.");}});
actions.append(b);document.addEventListener("elan:render",label);label();})();
