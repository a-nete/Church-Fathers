import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const read=async p=>JSON.parse(await fs.readFile(p,"utf8"));
const records=await read("src/data/catalogue.json");
const current=await read("data/commons-images.json");
const old=await read("data/legacy/images.json");
const options=await read("data/image-contexts.json");
const previous=await read("data/image-candidates.json");
const byId=new Map(records.map(r=>[r.id,r]));
const images=new Map(records.filter(r=>r.image).map(r=>[r.id,r.image]));
for(const [id,im] of Object.entries(current)) images.set(id,im);
const missing=records.filter(r=>!images.has(r.id));
const originals=await read("data/image-originals.json");
async function quality(localPath){
 try{const m=await sharp(path.join("public",localPath)).metadata();return {width:m.width,height:m.height};}catch{return null;}
}
const qualityTargets=[];
for(const r of records){const im=images.get(r.id);if(im&&!good(await quality(im.localPath)))qualityTargets.push(r);}
const targets=[...missing,...qualityTargets];
const qualityIds=new Set(qualityTargets.map(r=>r.id));
const previousReport=await read("data/image-coverage-report.json");
const agent="EarlyChurchMap/3.0 (https://github.com/a-nete/Church-Fathers; contact via repository)";
const wiki="https://en.wikipedia.org/w/api.php", commons="https://commons.wikimedia.org/w/api.php";
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const strip=(s="")=>s.replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&#39;/g,"'").replace(/\s+/g," ").trim();
const norm=s=>String(s).replace(/_/g," ").toLowerCase().trim();
const batches=(arr,n)=>Array.from({length:Math.ceil(arr.length/n)},(_,i)=>arr.slice(i*n,i*n+n));
const url=(base,p)=>base+"?"+new URLSearchParams({format:"json",formatversion:"2",...p});
const report={direct:[],context:[],reused:[],upgraded:[],small:[],errors:[]};
async function req(u,binary=false){
 let last;
 for(let i=0;i<2;i++){
  try{const r=await fetch(u,{headers:{"User-Agent":agent,"Api-User-Agent":agent},signal:AbortSignal.timeout(18000)});
   if(r.ok)return binary?Buffer.from(await r.arrayBuffer()):await r.json();
   last=Error("HTTP "+r.status);
   if(r.status===404||r.status===403)break;
   if(r.status===429){await sleep(2500);continue;}
  }catch(e){last=e;}
  await sleep(700);
 }
 throw last;
}
const candidates=new Map();
function add(id, file, caption, status, priority) {
 if(!file)return;
 const arr=candidates.get(id)||[];
 if(!arr.some(c=>norm(c.file)===norm(file)))arr.push({file,caption,status,priority});
 candidates.set(id,arr);
}
const lookups=[];
for(const r of targets){
 const old=images.get(r.id);
 if(old?.commonsFile&&qualityIds.has(r.id))add(r.id,old.commonsFile,old.caption||"Historical illustration associated with "+r.name+".",old.imageStatus||"legacy",0);
 const e=options.explicit[r.id];
 if(e)add(r.id,e[0],e[1],"curated-file",0);
 if(r.type!=="council"){
  const title=options.articles[r.id]||previous.articles[r.id]||r.name;
  lookups.push({id:r.id,title,status:"subject-article",priority:1});
 }else if(r.councilNumber){
  lookups.push({id:r.id,title:r.name,status:"subject-article",priority:1});
 }
 const ctx=options.contexts[r.id];
 if(!ctx)throw Error("No reviewed context for "+r.id);
 lookups.push({id:r.id,title:ctx.title,status:"contextual",priority:2});
}
const pagePics=new Map();
for(const group of batches([...new Set(lookups.map(l=>l.title))],25)){
 try{
  const q=(await req(url(wiki,{action:"query",titles:group.join("|"),redirects:"1",prop:"pageimages|pageprops",piprop:"name",pilicense:"free",ppprop:"disambiguation"}))).query||{};
  const alias=new Map([...(q.normalized||[]),...(q.redirects||[])].map(x=>[norm(x.from),x.to]));
  for(const title of group){
   let k=title;
   for(let i=0;i<6&&alias.has(norm(k));i++)k=alias.get(norm(k));
   const page=q.pages?.find(p=>norm(p.title)===norm(k));
   if(page?.pageimage&&page.pageprops?.disambiguation===undefined)pagePics.set(title,{file:page.pageimage,title:page.title});
  }
 }catch(e){report.errors.push({stage:"article",error:String(e)});}
 await sleep(200);
}
for(const l of lookups){
 const p=pagePics.get(l.title);
 if(!p)continue;
 const caption=l.status==="contextual"?"Contextual illustration from the article on "+p.title+"; not a depiction of this individual or council.":"Illustration associated with the article on "+p.title+"; not necessarily contemporary with the subject.";
 add(l.id,p.file,caption,l.status,l.priority);
}
const meta=new Map();
const fileKey=f=>norm(f.replace(/^File:/i,""));
function acceptable(info){
 const m=info?.extmetadata||{};
 const license=strip(m.LicenseShortName?.value),licenseUrl=strip(m.LicenseUrl?.value);
 const author=strip(m.Artist?.value)||"Unspecified";
 if(!/^(Public domain|CC0(?: 1\.0)?|CC BY(-SA)? (?:[1-4]\.0|2\.5))$/i.test(license))return null;
 if(m.Restrictions?.value||(/^CC BY/i.test(license)&&(!licenseUrl||author==="Unspecified")))return null;
 if(!info.descriptionurl||!info.width||!info.height)return null;
 if(Math.max(info.width,info.height)<640||Math.min(info.width,info.height)<320)return null;
 return {license,licenseUrl:licenseUrl||info.descriptionurl,author};
}
async function gather(files){
 for(const group of batches([...new Set(files.filter(f=>f&&!meta.has(fileKey(f))))],20)){
  try{
   const titles=group.map(f=>"File:"+f.replace(/^File:/i,""));
   const q=(await req(url(commons,{action:"query",titles:titles.join("|"),redirects:"1",prop:"imageinfo",iiprop:"url|mime|size|extmetadata",iiurlwidth:"1200"}))).query||{};
   const alias=new Map([...(q.normalized||[]),...(q.redirects||[])].map(r=>[norm(r.from),r.to]));
   for(const title of titles){
    let k=title;for(let i=0;i<6&&alias.has(norm(k));i++)k=alias.get(norm(k));
    const p=q.pages?.find(v=>norm(v.title)===norm(k));
    const info=p?.imageinfo?.[0], credit=acceptable(info);
    meta.set(fileKey(title),credit?{title:p.title,info,credit}:null);
   }
  }catch(e){report.errors.push({stage:"metadata",error:String(e)});}
  await sleep(200);
 }
}
await gather([...candidates.values()].flat().map(x=>x.file));
await fs.mkdir("public/images/people",{recursive:true});

function good(m){return m&&Math.max(m.width,m.height)>=640&&Math.min(m.width,m.height)>=320;}
const downloaded=new Map();
async function acquire(id,c){
 const source=meta.get(fileKey(c.file));if(!source)return null;
 try{
  let bytes=downloaded.get(source.title);
  if(!bytes){
   const raw=await req(source.info.thumburl||source.info.url,true);
   const image=await sharp(raw,{animated:false,limitInputPixels:80_000_000}).rotate().resize(1200,1200,{fit:"inside",withoutEnlargement:true}).webp({quality:86}).toBuffer({resolveWithObject:true});
   if(!good(image.info))return null;
   bytes=image.data;downloaded.set(source.title,bytes);
   await sleep(400);
  }
  const localPath="/images/people/"+id+(qualityIds.has(id)?"-highres":"")+".webp";
  await fs.writeFile(path.join("public",localPath),bytes);
  return {localPath,sourceUrl:source.info.descriptionurl,commonsFile:source.title,...source.credit,caption:c.caption,alt:byId.get(id).name+" — "+c.caption,imageStatus:c.status};
 }catch(e){report.errors.push({id,file:c.file,error:String(e)});return null;}
}
for(const r of targets){
 const arr=(candidates.get(r.id)||[]).sort((a,b)=>a.priority-b.priority);
 for(const c of arr){
  const im=await acquire(r.id,c);
  if(!im)continue;
  if(qualityIds.has(r.id)&&!originals[r.id])originals[r.id]=images.get(r.id);
  current[r.id]=im;images.set(r.id,im);
  (im.imageStatus==="contextual"?report.context:report.direct).push(r.id);
  console.log("Image:",r.id,c.file,im.imageStatus);
  break;
 }
}
for(const r of targets){
 if(images.has(r.id)&&good(await quality(images.get(r.id).localPath)))continue;
 const context=options.contexts[r.id];
 // A named related image is preferable to a fabricated portrait. Reuse the
 // licensed asset with an unambiguous contextual caption and original credit.
 let related;
 for(const id of context.related){if(images.has(id)&&good(await quality(images.get(id).localPath))){related=id;break;}}

 if(!related)throw Error("No licensed related illustration for "+r.id);
 const im=images.get(related);
 const caption="Related historical context: "+byId.get(related).name+". "+(im.caption||"")+" This image does not depict "+r.name+".";
 const entry={...im,caption,alt:caption,imageStatus:"contextual-related"};
 if(qualityIds.has(r.id)&&!originals[r.id])originals[r.id]=images.get(r.id);
 images.set(r.id,entry);current[r.id]=entry;report.reused.push({id:r.id,related});
 console.log("Related image:",r.id,related);
}
for(const r of records){
 const im=images.get(r.id);
 if(!im||!(await quality(im.localPath)))throw Error("Missing image: "+r.id);
 if(!good(await quality(im.localPath)))report.small.push({id:r.id,...await quality(im.localPath)});
}
if(report.small.length)throw Error("Records below required resolution: "+report.small.map(r=>r.id).join(", "));
report.previousPass={total:previousReport.total,illustrated:previousReport.illustrated,direct:previousReport.direct?.length,context:previousReport.context?.length,reused:previousReport.reused?.length,upgraded:previousReport.upgraded?.length};
report.qualityReplacements=qualityTargets.length;
report.total=records.length;
report.illustrated=images.size;
await fs.writeFile("data/image-originals.json",JSON.stringify(originals,null,2)+"\n");
await fs.writeFile("data/commons-images.json",JSON.stringify(current,null,2)+"\n");
await fs.writeFile("data/image-coverage-report.json",JSON.stringify(report,null,2)+"\n");
console.log("Coverage:",report.illustrated,"/",report.total,"; subject or curated:",report.direct.length,"; contextual sources:",report.context.length,"; related images:",report.reused.length,"; upgraded:",report.upgraded.length,"; small historical originals:",report.small.length);
