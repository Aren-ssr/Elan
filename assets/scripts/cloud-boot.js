(async()=>{
  const scripts=["catalogs.js","student-account.js","academic-library.js","gradebook.js","exam-planner.js","site.js"];
  function load(path){return new Promise((resolve,reject)=>{const s=document.createElement("script");s.src="assets/scripts/"+path;s.onload=resolve;s.onerror=reject;document.head.append(s);});}
  const banner=document.getElementById("cloud-notice");
  try{await load("cloud-client.bundle.js");await window.ElanCloud.initialize();}
  catch{banner.hidden=false;banner.textContent="Cloud service unavailable. Guest calculator only. Reload to retry.";}
  try{for(const script of scripts)await load(script);}
  catch{banner.hidden=false;banner.textContent="Application could not load. Reload to retry.";}
})();