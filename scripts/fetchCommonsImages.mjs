
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {records as legacy} from "../data/legacy/churchFathers.js";
const read=async p=>JSON.parse(await fs.readFile(p,"utf8"));
const expanded=await read("data/expansion.json");
const oldImages=await read("data/legacy/images.json");
const options=await read("data/image-candidates.json");
const result=await read("data/commons-images.json");
const existing=new Set(oldImages.filter(x=>x.localPath).map(x=>x.slug));
const records=[...expanded,...legacy].filter(r=>!existing.has(r.id)&&(!result[r.id]||(options.explicit[r.id] && result[r.id].commonsFile !== "File:"+options.explicit[r.id][0])));
const candidates=new Map(Object.entries(options.explicit));
const failures=[];
for (const [id,[file,caption]] of Object.entries(options.explicit)) if(result[id]?.commonsFile==="File:"+file){result[id].caption=caption;result[id].imageStatus="curated-file";}

const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const agent="EarlyChurchMap/2.0 (https://github.com/a-nete/Church-Fathers; contact via repository)";
function url(api,params){return api+"?"+new URLSearchParams({format:"json",formatversion:"2",...params});}
async function req(u,binary=false){
 let last;
 for(let i=0;i<3;i++){
  try {
   const r=await fetch(u,{headers:{"User-Agent":agent,"Api-User-Agent":agent},signal:AbortSignal.timeout(20000)});
   if(r.ok)return binary?Buffer.from(await r.arrayBuffer()):await r.json();
   last=Error("HTTP "+r.status+" "+u);
   if(r.status===404||r.status===403)break;
  }catch(e){last=e;}
  await delay(700*(i+1));
 }
 throw last;
}
const wiki="https://www.wikidata.org/w/api.php",commons="https://commons.wikimedia.org/w/api.php";
const strip=(s="")=>s.replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
const groups=(items,n)=>Array.from({length:Math.ceil(items.length/n)},(_,i)=>items.slice(i*n,(i+1)*n));
// Resolve exact English Wikipedia article titles; do not run fuzzy image searches.
// Skip regional synods without an explicitly selected depiction.
const articleRecords=records.filter(r=>!candidates.has(r.id)&&r.type!=="council");
const normalize=s=>s.toLowerCase().replace(/_/g," ").trim();
for(const group of groups(articleRecords,30)){
 const byTitle=new Map(group.map(r=>[normalize(options.articles[r.id]||r.imageQuery||r.name),r]));
 try {
  const data=await req(url(wiki,{action:"wbgetentities",sites:"enwiki",titles:group.map(r=>options.articles[r.id]||r.imageQuery||r.name).join("|"),props:"claims|sitelinks",sitefilter:"enwiki",redirects:"yes"}));
  for(const entity of Object.values(data.entities||{})){
   const title=entity.sitelinks?.enwiki?.title, file=entity.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
   const record=title&&byTitle.get(normalize(title));
   if(record&&file&&typeof file==="string")candidates.set(record.id,[file,"Image linked to the corresponding Wikimedia entity; identity not individually reviewed.",entity.id]);
  }
 }catch(e){failures.push({stage:"entity-resolution",error:String(e)});}
 await delay(300);
}
const target=records.filter(r=>candidates.has(r.id));
await fs.mkdir("public/images/people",{recursive:true});
for(const group of groups(target,15)){
 let pages;
 try{
  const data=await req(url(commons,{action:"query",titles:group.map(r=>"File:"+candidates.get(r.id)[0]).join("|"),prop:"imageinfo",iiprop:"url|mime|extmetadata",iiurlwidth:"640",redirects:"1"}));
  pages=data.query?.pages||[];
 }catch(e){failures.push({stage:"commons-metadata",error:String(e)});continue;}
 for(const r of group){
  const [file,caption,entity]=candidates.get(r.id);
  const p=pages.find(x=>normalize(x.title)===normalize("File:"+file));const info=p?.imageinfo?.[0], m=info?.extmetadata||{};
  if(!info){failures.push({id:r.id,file,error:"No exact Commons file"});continue;}
  const license=strip(m.LicenseShortName?.value),licenseUrl=strip(m.LicenseUrl?.value),author=strip(m.Artist?.value)||"Unspecified";
  if(!/^(Public domain|CC0|CC BY(-SA)? (?:[1-4]\.0|2\.5))$/i.test(license)||m.Restrictions?.value||(!licenseUrl&&/^CC BY/i.test(license))){failures.push({id:r.id,file,error:"License requires review: "+license});continue;}
  if(/^CC BY/i.test(license)&&author==="Unspecified"){failures.push({id:r.id,file,error:"Attribution author unavailable"});continue;}
  try{
   const bytes=await req(info.thumburl||info.url,true);
   const localPath="/images/people/"+r.id+".webp";
   await sharp(bytes,{animated:false,limitInputPixels:80_000_000}).resize(640,640,{fit:"inside",withoutEnlargement:true}).webp({quality:82}).toFile(path.join("public",localPath));
   result[r.id]={localPath,sourceUrl:info.descriptionurl,commonsFile:p.title,author,license,licenseUrl,alt:r.name+" — "+caption,caption,imageStatus:entity?"entity-linked":"curated-file",wikidataId:entity??null};
   console.log("Image:",r.id,p.title,license);
  }catch(e){failures.push({id:r.id,file,error:String(e)});}
  await delay(800);
 }
}
await fs.writeFile("data/commons-images.json",JSON.stringify(result,null,2)+"\n");
await fs.writeFile("data/image-fetch-report.json",JSON.stringify({candidateCount:target.length,added:Object.keys(result).length,failures},null,2)+"\n");
console.log("Newly sourced image catalogue:",Object.keys(result).length,"entries;",failures.length,"errors or review flags.");
