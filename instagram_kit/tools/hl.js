const { chromium } = require('playwright');
const OUT='/home/user/Youtube/instagram_kit/highlights';require('fs').mkdirSync(OUT,{recursive:true});
const base=`*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}h1{font-family:'Inter Display';font-weight:800;letter-spacing:-.025em;line-height:1.03}`;
const svg={
 route:`<svg viewBox="0 0 100 100" width="420"><path d="M20 80 C20 50 80 60 80 22" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 14"/><circle cx="20" cy="80" r="10" fill="#FFFFFF"/><circle cx="80" cy="22" r="10" fill="#E85D3F"/></svg>`,
 aps:`<svg viewBox="0 0 100 100" width="420"><rect x="22" y="12" width="56" height="76" rx="6" fill="none" stroke="#FFFFFF" stroke-width="7"/><path d="M34 34h32M34 48h32M34 62h18" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="74" r="14" fill="#E85D3F"/></svg>`,
 cv:`<svg viewBox="0 0 100 100" width="420"><rect x="24" y="10" width="52" height="80" rx="6" fill="none" stroke="#FFFFFF" stroke-width="7"/><circle cx="50" cy="34" r="9" fill="#FFFFFF"/><path d="M36 58h28M36 72h28" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/></svg>`,
 arrive:`<svg viewBox="0 0 100 100" width="420"><path d="M14 58 L86 30 L72 52 L40 62 Z" fill="#FFFFFF"/><path d="M48 60 L42 82 L56 66 Z" fill="#FFFFFF"/><path d="M14 86h72" stroke="#E85D3F" stroke-width="7" stroke-linecap="round"/></svg>`,
 ask:`<svg viewBox="0 0 100 100" width="420"><path d="M14 22h72v46H44L26 84V68H14z" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/><circle cx="34" cy="45" r="5" fill="#FFFFFF"/><circle cx="50" cy="45" r="5" fill="#FFFFFF"/><circle cx="66" cy="45" r="5" fill="#E85D3F"/></svg>`};
const covers=['route','aps','cv','arrive','ask'];
const stories=[
 ['route','Route','The full India → Germany Master’s route, step by step.','APS → shortlist → CV & letter → applications → admission → blocked account → visa → Anmeldung'],
 ['aps','APS','Start the APS before anything else.','It comes before almost every other step and takes weeks. Don’t leave it for last.'],
 ['cv','CV','German CVs: 1–2 pages, facts only.','No career objective, no religion, no father’s name, no declaration at the bottom.'],
 ['arrive','First 90 days','Landed? Anmeldung first.','Then enrolment, health insurance, bank account. Your tax ID arrives by post.'],
 ['ask','Ask me','Applying this year?','Send me a DM with your degree and target intake. I reply to every message.']];
(async()=>{const b=await chromium.launch();const shot=async(h,f)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.setContent(`<!DOCTYPE html><meta charset=utf-8><style>${base}</style>${h}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${OUT}/${f}`});await p.close();};
for(const c of covers)await shot(`<div style="width:1080px;height:1920px;background:#0E2A47;display:grid;place-items:center">${svg[c]}</div>`,`cover_${c}.png`);
for(const [k,t,h,s] of stories)await shot(`<div style="width:1080px;height:1920px;background:#0E2A47;color:#fff;padding:250px 90px;display:flex;flex-direction:column;justify-content:center;gap:50px"><div style="width:220px;height:220px;border-radius:50%;background:#081B2E;display:grid;place-items:center">${svg[k].replace('width="420"','width="140"')}</div><div style="font-size:40px;font-weight:700;color:#FF8A6B">${t}</div><h1 style="font-size:104px;color:#fff">${h}</h1><p style="font-size:48px;line-height:1.35;color:#d6e0ea;font-weight:500">${s}</p><div style="margin-top:60px;font-size:36px;font-weight:700">@studiport_13</div></div>`,`story_${k}.png`);
await b.close();})();
