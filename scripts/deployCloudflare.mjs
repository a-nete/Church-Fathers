import fs from "node:fs/promises";
import {spawnSync} from "node:child_process";
const domain="earlychurchmap.ashbyapps.com";
const token=process.env.CLOUDFLARE_API_TOKEN,account=process.env.CLOUDFLARE_ACCOUNT_ID;
if(!token||!account)throw Error("CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID must be configured as repository Actions secrets.");
async function api(path){
 const r=await fetch("https://api.cloudflare.com/client/v4/accounts/"+encodeURIComponent(account)+path,{headers:{Authorization:"Bearer "+token},signal:AbortSignal.timeout(20000)});
 const j=await r.json();if(!r.ok||!j.success)throw Error("Cloudflare API request failed ("+r.status+"). Confirm account and token permissions.");return j;
}
let matches=[];
for(let page=1;page<=100;page++){
 const j=await api("/pages/projects?page="+page+"&per_page=10");
 const projects=j.result||[];
 matches.push(...projects.filter(p=>(p.domains||[]).some(d=>String(d).toLowerCase()===domain)));
 if(projects.length<10||j.result_info?.total_pages===page)break;
}
if(matches.length!==1)throw Error("Could not uniquely identify an existing Pages project attached to "+domain+". Refusing to create or overwrite any other project.");
const project=matches[0];
if(!project.name||!project.production_branch)throw Error("No production branch for verified Pages project.");
const records=JSON.parse(await fs.readFile("src/data/catalogue.json","utf8"));
if(records.some(r=>!r.image)||records.length<294)throw Error("Image/catalogue coverage checks failed.");
const build={sourceCommit:process.env.GITHUB_SHA,records:records.length,illustrated:records.filter(r=>r.image).length,through:787};
await fs.mkdir("dist/data",{recursive:true});
await fs.writeFile("dist/data/build-info.json",JSON.stringify(build)+"\n");
console.log("Deploying to existing Pages project:",project.name,"production branch:",project.production_branch);
const deploy=spawnSync("npx",["--yes","wrangler@4","pages","deploy","dist","--project-name",project.name,"--branch",project.production_branch],{stdio:"inherit",env:{...process.env,WRANGLER_SEND_METRICS:"false"}});
if(deploy.status!==0)throw Error("Wrangler failed to deploy the verified map.");
for(let i=0;i<12;i++){
 try{
  const response=await fetch("https://"+domain+"/data/build-info.json?commit="+encodeURIComponent(build.sourceCommit)+"&attempt="+i,{cache:"no-store",signal:AbortSignal.timeout(10000)});
  if(response.ok){const live=await response.json();if(live.sourceCommit===build.sourceCommit&&live.illustrated===build.illustrated){console.log("Verified production domain:",domain,JSON.stringify(live));process.exit(0);}}
 }catch{}
 await new Promise(resolve=>setTimeout(resolve,5000));
}
throw Error("Deployment command succeeded, but the new build could not be verified at the production custom domain.");
