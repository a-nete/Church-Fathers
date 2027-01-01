
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { records as originalRecords } from "../data/legacy/churchFathers.js";
import { activeRanges } from "../data/legacy/activeRanges.js";
const read = file => JSON.parse(fs.readFileSync(file, "utf8"));
const expansion = read("data/expansion.json");
const sources = read("data/sources.json");
const legacyImages = read("data/legacy/images.json");
const commonsImages = read("data/commons-images.json");
const originalImages = read("data/image-originals.json");
const numbers = {"nicaea":1,"constantinople-381":2,"ephesus-431":3,"chalcedon-451":4};
const activeRangesMissing = originalRecords.filter(r => !activeRanges[r.id]);
if (activeRangesMissing.length) throw Error("Missing historical ranges: "+activeRangesMissing.map(r=>r.id));
const all = [
 ...originalRecords.map(r=>({...r,start:activeRanges[r.id].start,end:activeRanges[r.id].end,
 provenance:"legacy", sourceIds:numbers[r.id]?["councils","tanner"]:[],
 ...(numbers[r.id]?{councilLevel:"ecumenical",councilNumber:numbers[r.id]}:{})})),
 ...expansion
];
const ids = new Set();
for (const r of all) {
 if(ids.has(r.id)) throw Error("Duplicate record: "+r.id); ids.add(r.id);
 if(!Number.isInteger(r.start)||!Number.isInteger(r.end)||r.end<r.start) throw Error("Invalid dates: "+r.id);
 if(!r.keyFacts?.length||!r.tags?.length||!r.summary||!r.name) throw Error("Incomplete record: "+r.id);
 if(r.provenance==="expanded" && !r.sourceIds?.length) throw Error("Missing source: "+r.id);
}
fs.mkdirSync("src/data",{recursive:true});
fs.mkdirSync("public/data",{recursive:true});
const tmp="data/early-church.sqlite.tmp";
fs.rmSync(tmp,{force:true});
const db = new DatabaseSync(tmp);
db.exec(fs.readFileSync("data/schema.sql","utf8"));
db.exec("BEGIN");
function run(sql,...params){return db.prepare(sql).run(...params);}
function get(sql,...params){return db.prepare(sql).get(...params);}
for(const [id,s] of Object.entries(sources)) run("INSERT INTO sources VALUES (?,?,?,?)",id,s.title,s.url??null,s.kind);
const legacyById=Object.fromEntries(legacyImages.filter(i=>i.localPath&&i.sourceUrl&&i.license).map(i=>[i.slug,i]));
for(const r of all) {
 const {location,lat,lng,region, type}=r;
 run("INSERT OR IGNORE INTO places(name,latitude,longitude,region) VALUES (?,?,?,?)",location,lat,lng,region);
 const place=get("SELECT id FROM places WHERE name=? AND latitude=? AND longitude=? AND region=?",location,lat,lng,region).id;
 run("INSERT INTO records VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",r.id,type,r.name,r.dates,place,r.tradition||"Unspecified",r.summary,
  type==="council"?(r.councilLevel||"regional"):null,r.councilNumber??null,r.isMartyr||type==="martyr"?1:0,r.martyrNote??null,r.provenance);
 for(const [start,end] of r.periods||[[r.start,r.end]]) run("INSERT INTO active_periods VALUES (?,?,?)",r.id,start,end);
 r.keyFacts.forEach((text,i)=>run("INSERT INTO facts VALUES (?,?,?)",r.id,i,text));
 for(const tag of new Set(r.tags)) {
  run("INSERT OR IGNORE INTO tags(name) VALUES (?)",tag);
  run("INSERT INTO record_tags VALUES (?,?)",r.id,get("SELECT id FROM tags WHERE name=?",tag).id);
 }
 for(const s of new Set(r.sourceIds||[])) run("INSERT INTO record_sources VALUES (?,?)",r.id,s);
 const im = commonsImages[r.id] || legacyById[r.id];
 if(im && im.localPath && fs.existsSync(path.join("public",im.localPath)) && im.sourceUrl && im.license){
  run("INSERT INTO images VALUES (?,?,?,?,?,?,?,?,?,?)",r.id,im.localPath,im.sourceUrl,im.commonsFile,im.author||"Unspecified",im.license,im.licenseUrl??null,im.alt||r.name,im.caption??null,im.imageStatus||"legacy");
 }
 const original = originalImages[r.id];
 if(original && original.localPath && fs.existsSync(path.join("public",original.localPath)) && original.sourceUrl && original.license && original.localPath!==im?.localPath){
  run("INSERT INTO alternate_images VALUES (?,?,?,?,?,?,?,?,?,?)",r.id,original.localPath,original.sourceUrl,original.commonsFile,original.author||"Unspecified",original.license,original.licenseUrl??null,original.alt||r.name,original.caption??null,original.imageStatus||"legacy");
 }
}
db.exec("COMMIT");
const integrity = get("PRAGMA integrity_check").integrity_check;
if(integrity!=="ok" || db.prepare("PRAGMA foreign_key_check").all().length) throw Error("Database integrity checks failed");
const rows=db.prepare("SELECT * FROM catalogue ORDER BY first_year, name").all();
const query=(sql,...args)=>db.prepare(sql).all(...args);
const frontend=rows.map(r=>({
 id:r.id,type:r.type,name:r.name,dates:r.dates,location:r.location,lat:r.latitude,lng:r.longitude,region:r.region,tradition:r.tradition,summary:r.summary,
 councilLevel:r.council_level,councilNumber:r.council_number,isMartyr:!!r.is_martyr,martyrNote:r.martyr_note,
 start:r.first_year,end:r.last_year,periods:query("SELECT start_year,end_year FROM active_periods WHERE record_id=? ORDER BY start_year",r.id).map(p=>[p.start_year,p.end_year]),
 keyFacts:query("SELECT text FROM facts WHERE record_id=? ORDER BY position",r.id).map(f=>f.text),
 tags:query("SELECT t.name FROM tags t JOIN record_tags rt ON rt.tag_id=t.id WHERE rt.record_id=? ORDER BY t.name",r.id).map(t=>t.name),
 sources:query("SELECT s.* FROM sources s JOIN record_sources rs ON rs.source_id=s.id WHERE rs.record_id=? ORDER BY s.kind,s.title",r.id),
 provenance:r.provenance,
 image: (()=>{const i=get("SELECT * FROM images WHERE record_id=?",r.id);return i?{localPath:i.local_path,sourceUrl:i.source_url,commonsFile:i.commons_file,author:i.author,license:i.license,licenseUrl:i.license_url,alt:i.alt,caption:i.caption,imageStatus:i.status}:null;})()
}));
console.log("Catalogue:",frontend.length,"records;",frontend.filter(r=>r.provenance==="expanded").length,"new;",frontend.filter(r=>r.councilNumber).length,"ecumenical councils;",frontend.filter(r=>r.image).length,"illustrated records.");
db.close();
fs.renameSync(tmp,"data/early-church.sqlite");
fs.copyFileSync("data/early-church.sqlite","public/data/early-church.sqlite");
fs.writeFileSync("src/data/catalogue.json",JSON.stringify(frontend,null,2)+"\n");
