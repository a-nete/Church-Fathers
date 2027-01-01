
import assert from "node:assert/strict";
import fs from "node:fs";
import sharp from "sharp";
import {DatabaseSync} from "node:sqlite";
import {records as legacy} from "../data/legacy/churchFathers.js";
const records=JSON.parse(fs.readFileSync("src/data/catalogue.json","utf8"));
const db = new DatabaseSync("data/early-church.sqlite",{readOnly:true});
assert.equal(db.prepare("PRAGMA integrity_check").get().integrity_check,"ok");
assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(),[]);
const councils = records.filter(r=>r.councilNumber).sort((a,b)=>a.councilNumber-b.councilNumber);
assert.deepEqual(councils.map(r=>[r.councilNumber,r.start,r.end]),[[1,325,325],[2,381,381],[3,431,431],[4,451,451],[5,553,553],[6,680,681],[7,787,787]]);
assert.equal(new Set(records.map(r=>r.id)).size,records.length);
for(const r of legacy) assert.ok(records.some(x=>x.id===r.id),"Missing legacy "+r.id);
for(const r of records.filter(r=>r.provenance==="expanded")) assert.ok(r.sources.length,"Missing sources for "+r.id);
for(const r of records){
 assert.ok(r.image&&r.image.license&&r.image.sourceUrl,"Missing licensed image for "+r.id);
 assert.ok(fs.existsSync("public"+r.image.localPath),"Missing image: "+r.id);
 const m=await sharp("public"+r.image.localPath).metadata();
 assert.ok(Math.max(m.width,m.height)>=640&&Math.min(m.width,m.height)>=320,"Image below resolution threshold: "+r.id);
}
assert.equal(db.prepare("SELECT count(*) n FROM images").get().n,records.length);
assert.equal(db.prepare("SELECT count(*) n FROM records").get().n,records.length);
const zeno=records.find(r=>r.id==="emperor-zeno");
assert.equal(zeno.periods.length,2);
assert.equal(records.filter(r=>r.start<=787).length,records.length);
assert.ok(records.filter(r=>r.start<=451).length<records.length);
console.log("Verified all historical IDs, all seven councils, sources, assets, timeline boundaries and SQLite integrity.");
db.close();
