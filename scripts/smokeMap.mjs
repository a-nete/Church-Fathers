
import assert from "node:assert/strict";
import {chromium} from "playwright";
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 const errors=[];
 page.on("pageerror",error=>errors.push(String(error)));
 await page.goto("http://127.0.0.1:4173/",{waitUntil:"domcontentloaded"});
 await page.locator(".council-nav button").last().waitFor();
 assert.equal(await page.locator(".council-nav button").count(),7);
 assert.equal(await page.locator("#timeline").getAttribute("max"),"787");
 await page.locator(".council-nav button").last().click();
 await page.getByRole("heading",{name:"Second Council of Nicaea",exact:true}).waitFor();
 assert.ok(await page.locator(".source-list a").count()>0);
 await page.locator(".portrait-block img").waitFor();
 await page.waitForFunction(()=>document.querySelector(".portrait-block img")?.naturalWidth>0);
 await page.locator(".search-box").fill("Maximus");
 assert.ok(await page.locator(".record-picker select option").count()>1);
 await page.locator(".record-picker select").selectOption("maximus-confessor");
 await page.getByRole("heading",{name:"Maximus the Confessor",exact:true}).waitFor();
 await page.locator(".council-nav button").nth(5).click();
 await page.getByRole("heading",{name:"Third Council of Constantinople",exact:true}).waitFor();
 assert.equal(await page.locator("#timeline").inputValue(),"681");
 await page.screenshot({path:"map-desktop.png"});
 await page.setViewportSize({width:390,height:844});
 await page.screenshot({path:"map-mobile.png"});
 assert.deepEqual(errors,[]);
 console.log("Browser smoke test passed: seven council shortcuts, timeline, search, record picker, source links and image.");
}finally{await browser.close()}
