// Run from the repository root after npm ci and installing Playwright Chromium:
 // node scripts/ams-smoke.mjs
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { strict as assert } from "node:assert";
const html=await readFile(new URL("../public/app-marketing-studio/index.html",import.meta.url));
const server=createServer((req,res)=>{if(req.url!=="/"){res.writeHead(404);return res.end()}res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(html)});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
let browser;
try{
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const page=await browser.newPage({acceptDownloads:true});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("http://127.0.0.1:"+server.address().port);
 const waitStatus=async pattern=>page.waitForFunction(p=>new RegExp(p).test(document.getElementById("status").textContent),pattern);
 await waitStatus("Local library loaded");
 const image=Buffer.from(await page.evaluate(()=>{const c=document.createElement("canvas");c.width=64;c.height=128;const ctx=c.getContext("2d");ctx.fillStyle="#0e7490";ctx.fillRect(0,0,64,128);return c.toDataURL("image/png").split(",")[1]}),"base64");
 const upload=(name)=>({name,mimeType:"image/png",buffer:image});
 await page.locator("#project").selectOption("safecam");await waitStatus("Local library loaded");
 await page.locator("#upload").setInputFiles([upload("first.png"),upload("second.png")]);await waitStatus("2 image");
 assert.equal(await page.locator("#template").inputValue(),"spotlight");assert.equal(await page.locator("#frame").inputValue(),"plain");
 for(const template of ["classic","editorial","gradient","spotlight","split","poster"]){await page.locator("#templateCards button[data-template='"+template+"']").click();assert.equal(await page.locator("#template").inputValue(),template);assert.equal(await page.locator("#templateCards button[data-template='"+template+"']").getAttribute("aria-pressed"),"true")}
 await page.locator("#template").selectOption("split");await page.locator("#frame").selectOption("browser");await page.locator("#fit").selectOption("cover");await page.locator("#logoPosition").selectOption("brand");
 await page.locator("#headline").fill("First design");await page.locator("#asset").selectOption("1");await page.locator("#headline").fill("Second design");
 await page.locator("#logoUpload").setInputFiles(upload("logo.png"));await waitStatus("Logo added");
 await page.locator("#save").click();await waitStatus("saved locally");
 await page.reload();await waitStatus("Local library loaded");await page.locator("#project").selectOption("safecam");await waitStatus("Local library loaded");
 assert.match(await page.locator("#collectionInfo").textContent(),/2 \/ 12/);
 assert.equal(await page.locator("#headline").inputValue(),"First design");
 assert.equal(await page.locator("#logoInfo").textContent(),"logo.png");
 assert.equal(await page.locator("#template").inputValue(),"split");assert.equal(await page.locator("#frame").inputValue(),"browser");assert.equal(await page.locator("#fit").inputValue(),"cover");assert.equal(await page.locator("#logoPosition").inputValue(),"brand");
 await page.locator("#asset").selectOption("1");assert.equal(await page.locator("#headline").inputValue(),"Second design");
 async function download(id){const pending=page.waitForEvent("download");await page.locator(id).click();const item=await pending;return readFile(await item.path())}
 const png=await download("#download");assert.equal(png.readUInt32BE(16),1080);assert.equal(png.readUInt32BE(20),1350);
 const zip=await download("#batch");assert.equal(zip.readUInt32LE(0),0x04034b50);assert.equal(zip.readUInt16LE(zip.length-12),2);
 const handoff=await download("#handoff");assert.equal(handoff.readUInt32LE(0),0x04034b50);
 const archive=new Map();let at=0;while(handoff.readUInt32LE(at)===0x04034b50){const len=handoff.readUInt32LE(at+18),nl=handoff.readUInt16LE(at+26),xl=handoff.readUInt16LE(at+28),name=handoff.subarray(at+30,at+30+nl).toString("utf8"),start=at+30+nl+xl;archive.set(name,handoff.subarray(start,start+len));at=start+len}
 const manifest=JSON.parse(archive.get("marketing.json"));assert.equal(manifest.project,"SafeCam");assert.equal(manifest.width,1080);assert.equal(manifest.height,1350);assert.equal(manifest.assets[0].headline,"First design");assert.equal(manifest.assets[1].headline,"Second design");assert.ok(archive.get("shots/01.png").equals(image));assert.ok(archive.get("brand/logo.png").equals(image));assert.equal(JSON.parse(archive.get("osg/osg.config.json")).formats[0],"as-is");assert.ok(JSON.parse(archive.get("mcp.example.json")).mcpServers["osg-marketing"].args.includes("--stdio"));
 const backup=await download("#backup");assert.equal(JSON.parse(backup).assets.length,2);assert.equal(JSON.parse(backup).settings.template,"split");
 await page.locator("#locale").selectOption("ar");await waitStatus("Local library loaded");assert.match(await page.locator("#collectionInfo").textContent(),/0 \/ 12/);assert.equal(await page.locator("#logoInfo").textContent(),"logo.png");
 await page.locator("#locale").selectOption("en");await waitStatus("Local library loaded");await page.locator("#clearAll").click();assert.match(await page.locator("#collectionInfo").textContent(),/0 \/ 12/);
 page.once("dialog",d=>d.accept());await page.locator("#restore").setInputFiles({name:"backup.json",mimeType:"application/json",buffer:backup});await waitStatus("Backup restored");assert.match(await page.locator("#collectionInfo").textContent(),/2 \/ 12/);
 assert.deepEqual(errors,[]);console.log("PASS: library reload, logo, language isolation, per-image captions, PNG size, ZIP count and backup restore");
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
