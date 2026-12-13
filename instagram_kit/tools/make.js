const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = '/home/user/Youtube/instagram_kit';
const FR = '/tmp/claude-0/s/839189489838/scratchpad/ig/frames';
fs.mkdirSync(FR, { recursive: true });

const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const HANDLE = '@studiport_13';

const css = (w, h) => `
*{box-sizing:border-box;margin:0}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:'Inter',sans-serif;color:#111;-webkit-font-smoothing:antialiased}
.f{position:relative;width:${w}px;height:${h}px;padding:${h > 1400 ? '170px 90px 200px' : '96px 90px'};display:flex;flex-direction:column}
.c{justify-content:center;padding-bottom:180px}
.y{background:#0E2A47;color:#fff}.y .body{color:#d6e0ea}.k{background:#081B2E;color:#fff}.w{background:#fff}.d{background:#151515;color:#fff}
h1{font-family:'Inter Display','Inter',sans-serif;font-weight:800;letter-spacing:-.025em;line-height:1.02}
.hd{font-size:${h > 1400 ? 108 : 96}px}
.md{font-size:76px}
.sub{font-size:40px;line-height:1.3;margin-top:36px;font-weight:500}
.foot{position:absolute;left:90px;right:90px;bottom:${h > 1400 ? 150 : 64}px;display:flex;justify-content:space-between;align-items:center;font-size:30px;font-weight:600}
.logo{display:flex;align-items:center;gap:16px}
.logo i{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:34px;background:#fff;color:#0E2A47;line-height:1}.w .logo i{background:#0E2A47;color:#fff}

.pg{opacity:.6}
.red{color:#FF8A6B}
.chip{display:inline-block;background:#E85D3F;color:#fff;font-weight:700;font-size:28px;padding:10px 22px;border-radius:999px;margin-bottom:40px;align-self:flex-start}
.chip.b{background:#fff;color:#0E2A47}
.num{font-family:'Inter Display';font-weight:800;font-size:260px;line-height:.9;color:#E85D3F;letter-spacing:-.04em}
.body{font-size:42px;line-height:1.35;margin-top:34px;color:#333;font-weight:500}
.k .body,.d .body{color:#d8d8cf}
.board{background:#081B2E;border:10px solid #1D3A5A;border-radius:28px;padding:34px 36px;margin-top:44px;color:#FF8A6B}
.bh{display:flex;justify-content:space-between;border-bottom:2px solid #24425f;padding-bottom:18px;margin-bottom:6px;font-size:30px;color:#bdbdb0}
.bh b{color:#fff;font-size:38px;font-family:'Inter Display';font-weight:800}
.row{display:grid;grid-template-columns:110px 1fr auto;gap:22px;align-items:center;padding:${h > 1400 ? 26 : 36}px 0;border-bottom:2px dashed #24425f;font-size:38px}
.row:last-child{border-bottom:0}
.row .t{font-weight:800}.row .dd{color:#fff;font-weight:600}
.row .dd small{display:block;color:#9fb3c8;font-size:26px;font-weight:400;margin-top:4px}
.row .g{background:#fff;color:#0E2A47;border-radius:10px;padding:4px 14px;font-weight:800;font-size:28px}
.row .g.r{background:#E85D3F;color:#fff}
.row.off{opacity:0}
.cmp{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:50px;flex:1}
.col{border-radius:26px;padding:36px 34px}
.col h3{font-size:40px;font-weight:800;margin-bottom:22px;font-family:'Inter Display'}
.col ul{padding-left:0;list-style:none}
.col li{font-size:33px;line-height:1.3;padding:14px 0;border-top:2px solid rgba(0,0,0,.12)}
.c1{background:#f0efe9}.c2{background:#0E2A47;color:#fff}.c2 li{border-top-color:rgba(255,255,255,.2)!important}
.ck{list-style:none;padding:0;margin-top:44px}
.ck li{display:flex;gap:28px;align-items:flex-start;font-size:40px;line-height:1.3;padding:24px 0;border-top:3px solid currentColor;font-weight:600}
.ck li small{display:block;font-size:30px;font-weight:400;opacity:.78;margin-top:6px}
.ck b{flex:none;width:56px;height:56px;border:5px solid currentColor;border-radius:12px;display:grid;place-items:center;font-size:36px;color:#E85D3F}
.tag{background:#fff;color:#0E2A47;border-radius:34px;padding:50px;margin-top:50px}
.amt{font-family:'Inter Display';font-weight:800;font-size:170px;line-height:1;letter-spacing:-.03em}
.tag p{font-size:36px;margin-top:14px;font-weight:600}
.tag ul{margin-top:26px;padding-left:40px;font-size:34px;line-height:1.45}
.note{font-size:28px;color:#9fb3c8;margin-top:30px}
.big{display:grid;place-items:center;width:100%;height:100%}
`;

const foot = (pg) => `<div class="foot"><span class="logo"><i>s</i>${HANDLE}</span><span class="pg">${pg || ''}</span></div>`;

const T = {
  _:0,
  cover: d => `<div class="f c ${d.bg || 'y'}">${d.chip ? `<span class="chip ${d.chipb ? 'b' : ''}">${esc(d.chip)}</span>` : ''}<h1 class="hd">${d.h}</h1>${d.sub ? `<p class="sub">${esc(d.sub)}</p>` : ''}${foot(d.pg)}</div>`,
  point: d => `<div class="f c ${d.bg || 'w'}"><div class="num">${esc(d.n)}</div><h1 class="md" style="margin-top:40px">${d.h}</h1><p class="body">${esc(d.b)}</p>${foot(d.pg)}</div>`,
  board: d => `<div class="f y"><h1 class="md">${d.h}</h1><div class="board"><div class="bh"><b>Abfahrt</b><span>India → Germany</span></div>${d.rows.map((r, i) => `<div class="row ${d.show != null && i >= d.show ? 'off' : ''}"><span class="t">${esc(r[0])}</span><span class="dd">${esc(r[1])}<small>${esc(r[2])}</small></span><span class="g ${r[3] ? 'r' : ''}">${i + 1}</span></div>`).join('')}</div>${foot(d.pg)}</div>`,
  compare: d => `<div class="f w"><h1 class="md">${d.h}</h1><div class="cmp"><div class="col c1"><h3>${esc(d.a)}</h3><ul>${d.al.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="col c2"><h3>${esc(d.b)}</h3><ul>${d.bl.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div><div style="height:70px"></div>${foot(d.pg)}</div>`,
  check: d => `<div class="f ${d.bg || 'y'}"><h1 class="md">${d.h}</h1><ul class="ck">${d.items.map(x => `<li><b>✓</b><span>${esc(x[0])}<small>${esc(x[1])}</small></span></li>`).join('')}</ul>${foot(d.pg)}</div>`,
  price: d => `<div class="f k"><span class="chip">${esc(d.chip)}</span><h1 class="md" style="color:#fff">${d.h}</h1><div class="tag"><div class="amt"><span style="font-size:60px;font-weight:700">from </span>₹2,500</div><p>60-minute application review · about €27</p><ul>${d.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><p class="note">Guidance from experience. Not visa or legal advice.</p>${foot(d.pg)}</div>`,
  avatar: () => `<div class="big" style="background:#0E2A47"><div style="text-align:center"><span style="font-family:'Inter Display';font-weight:800;font-size:560px;color:#fff;letter-spacing:-.04em;line-height:1">s<span style="color:#E85D3F">.</span></span></div></div>`,
};

const ROUTE = [
  ['Sep', 'APS certificate', 'Start first. It takes weeks.', 1],
  ['Oct', 'University shortlist', 'Realistic, not just famous'],
  ['Nov', 'CV + motivation letter', 'German style, one page each'],
  ['Dec', 'Applications / uni-assist', 'Deadlines differ per university'],
  ['Apr', 'Admission letter', 'Zulassungsbescheid'],
  ['May', 'Blocked account + insurance', 'Sperrkonto, health cover'],
  ['Jun', 'Visa appointment', 'Book as early as possible', 1],
  ['Oct', 'Arrival + Anmeldung', 'Register your address'],
];

const posts = [
  { name: 'post1_intro', slides: [
    ['cover', { h: 'I moved from India to Germany for my Master’s.<br><span class="red">Now I help the next batch apply right.</span>', sub: 'Mechanical engineer · MSc in Germany · now in my 10th year here' }],
  ]},
  { name: 'post2_route', slides: [
    ['cover', { chip: 'Save this', h: 'The German Master’s route, step by step', sub: 'Typical order for a winter-semester intake. Swipe →', pg: '1/3' }],
    ['board', { h: 'Before you fly', rows: ROUTE.slice(0, 4), pg: '2/3' }],
    ['board', { h: 'Admission to arrival', rows: ROUTE.slice(4), pg: '3/3' }],
  ]},
  { name: 'post3_mistakes', slides: [
    ['cover', { bg: 'k', chip: '5 mistakes', h: '<span style="color:#FF8A6B">Mistakes Indian applicants make</span> with German universities', sub: 'I see these again and again. Swipe →', pg: '1/6' }],
    ['point', { n: '1', h: 'Starting the APS late', b: 'The APS certificate comes before almost everything else. Start it before you finalise your shortlist.', pg: '2/6' }],
    ['point', { n: '2', h: 'Only applying to famous names', b: 'The best-known universities get the most applications. Many less famous ones have excellent engineering programmes.', pg: '3/6' }],
    ['point', { n: '3', h: 'One motivation letter for every programme', b: 'Each letter should answer: why this programme, at this university, with your background.', pg: '4/6' }],
    ['point', { n: '4', h: 'A three-page Indian-style CV', b: 'German CVs are short, factual and in reverse order. Personal details like religion or father’s name don’t belong there.', pg: '5/6' }],
    ['point', { n: '5', h: 'Not checking the module match', b: 'Many programmes compare your bachelor’s subjects and credits with their requirements. Read them before you apply.', pg: '6/6' }],
  ]},
  { name: 'post4_cv', slides: [
    ['compare', { h: 'Indian CV vs German CV', a: 'Typical Indian CV', al: ['3–4 pages', 'Career objective at the top', 'Father’s name, religion, marital status', 'Long list of soft skills', 'Signature and declaration'], b: 'German CV', bl: ['1–2 pages', 'Straight into education and experience', 'Contact details only', 'Skills backed by projects', 'Clean, reverse order, dated'] }],
  ]},
  { name: 'post5_first90', slides: [
    ['cover', { chip: 'Just landed?', chipb: 1, h: 'Your first 90 days in Germany', sub: 'The paperwork nobody explains properly. Swipe →', pg: '1/3' }],
    ['check', { h: 'First weeks', items: [['Anmeldung', 'Register your address at the Bürgeramt'], ['Enrolment', 'Complete it at your university'], ['Health insurance', 'Active before enrolment'], ['Bank account', 'For rent, salary and the blocked account payouts']], pg: '2/3', bg: 'w' }],
    ['check', { h: 'First months', items: [['Tax ID by post', 'Arrives after Anmeldung. Keep it safe'], ['Residence permit', 'Apply before your visa expires'], ['Student job rules', 'Know your working-hour limits'], ['Learn basic German', 'Even A2 changes daily life']], pg: '3/3' }],
  ]},
  { name: 'post6_offer', slides: [
    ['price', { chip: 'Now booking', h: 'From shortlist to your first week in Germany', items: ['Application review: shortlist, CV, motivation letter', 'End-to-end support: APS, applications, visa documents, arrival', 'English, Hindi or Marathi', 'DM for end-to-end packages'] }],
  ]},
];

const END = (h) => [{ t: 'cover', d: { bg: 'k', h: '<span style="color:#FF8A6B">' + h + '</span>', sub: 'Follow @studiport_13 · Book a review, link in bio' } }, 3.0];
const reels = [
  { name: 'jan1_aps', scenes: [
    [{ t: 'cover', d: { h: 'What is the APS, and why Indian applicants need it first', sub: 'In 20 seconds' } }, 2.8],
    [{ t: 'point', d: { n: '1', h: 'A check of your Indian degree', b: 'The Academic Evaluation Centre in India verifies your certificates.' } }, 2.8],
    [{ t: 'point', d: { n: '2', h: 'Needed for the student visa', b: 'Many universities also ask for it with your application.' } }, 2.8],
    [{ t: 'point', d: { n: '3', h: 'It takes weeks', b: 'Start before you finalise your university list.' } }, 2.8],
    END('Save this before you start'),
  ]},
  { name: 'jan2_uniassist', scenes: [
    [{ t: 'cover', d: { h: 'uni-assist or direct application?', sub: 'It depends on the university' } }, 2.6],
    [{ t: 'point', d: { n: 'A', h: 'Some universities use uni-assist', b: 'You apply through uni-assist, which checks your documents first.' } }, 2.8],
    [{ t: 'point', d: { n: 'B', h: 'Others use their own portal', b: 'You apply directly on the university website.' } }, 2.8],
    [{ t: 'point', d: { n: '!', h: 'Check every programme page', b: 'The “How to apply” section tells you which one.' } }, 2.8],
    END('One wrong portal costs a semester'),
  ]},
  { name: 'jan3_blocked', scenes: [
    [{ t: 'cover', d: { h: 'The blocked account, explained simply', sub: 'Sperrkonto' } }, 2.6],
    [{ t: 'point', d: { n: '1', h: 'Proof you can pay your living costs', b: 'You deposit a year of living costs before the visa.' } }, 2.8],
    [{ t: 'point', d: { n: '2', h: 'You get a fixed amount each month', b: 'After you arrive, it pays out monthly to your German account.' } }, 2.8],
    [{ t: 'point', d: { n: '3', h: 'The amount changes', b: 'The government sets it. Check the current figure on official sites.' } }, 2.8],
    END('Questions? Ask in the comments'),
  ]},
  { name: 'jan4_intakes', scenes: [
    [{ t: 'cover', d: { h: 'Winter or summer intake?', sub: 'What Indian applicants should know' } }, 2.6],
    [{ t: 'point', d: { n: 'W', h: 'Winter semester starts in October', b: 'Most Master’s programmes start here. Deadlines are often in spring or summer.' } }, 3.0],
    [{ t: 'point', d: { n: 'S', h: 'Summer semester starts in April', b: 'Fewer programmes. Deadlines are often in winter.' } }, 2.8],
    [{ t: 'point', d: { n: '!', h: 'Work backwards', b: 'APS, IELTS and documents need months. Plan a year ahead.' } }, 2.8],
    END('Which intake are you aiming for?'),
  ]},
  { name: 'jan5_letter', scenes: [
    [{ t: 'cover', d: { h: 'A motivation letter in 4 parts', sub: 'For German Master’s programmes' } }, 2.6],
    [{ t: 'point', d: { n: '1', h: 'Why this programme', b: 'Name modules or labs that match what you want to learn.' } }, 2.6],
    [{ t: 'point', d: { n: '2', h: 'Why you fit', b: 'Your projects, thesis or work, backed by facts.' } }, 2.6],
    [{ t: 'point', d: { n: '3', h: 'Your goal', b: 'Where this degree takes you in 3–5 years.' } }, 2.6],
    [{ t: 'point', d: { n: '4', h: 'Keep it to one page', b: 'Clear, specific, no copy-paste between universities.' } }, 2.6],
    END('Want yours reviewed? Link in bio'),
  ]},
  { name: 'jan6_firstweek', scenes: [
    [{ t: 'cover', d: { h: 'Your first week in Germany', sub: 'Do these in this order' } }, 2.4],
    [{ t: 'check', d: { h: 'Week 1', items: [['Anmeldung', 'Book the Bürgeramt appointment early'], ['German SIM card', 'You need a local number for everything'], ['Bank account', 'For rent and blocked account payouts'], ['University enrolment', 'Bring all originals']] } }, 5.0],
    END('Save it for the day you land'),
  ]},

  { name: 'reel1_three_things', scenes: [
    [{ t: 'cover', d: { h: '3 things I wish I knew before applying to German universities', sub: 'From an engineer who did it' } }, 2.8],
    [{ t: 'point', d: { n: '1', h: 'The APS comes first', b: 'Start it before you even finalise your list.' } }, 2.8],
    [{ t: 'point', d: { n: '2', h: 'Famous ≠ best for you', b: 'Apply where your profile actually fits.' } }, 2.8],
    [{ t: 'point', d: { n: '3', h: 'One letter per programme', b: 'Copy-paste motivation letters are easy to spot.' } }, 2.8],
    [{ t: 'cover', d: { bg: 'k', h: '<span style="color:#FF8A6B">Want your application reviewed?</span>', sub: 'Message me. Link in bio.' } }, 3.0],
  ]},
  { name: 'reel2_route', scenes: [
    [{ t: 'cover', d: { h: 'India → Germany Master’s in 15 seconds', sub: 'The route, step by step' } }, 2.4],
    ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => [{ t: 'board', d: { h: 'Your route', rows: ROUTE, show: n } }, n === 8 ? 2.6 : 1.1]),
    [{ t: 'cover', d: { bg: 'k', h: '<span style="color:#FF8A6B">Stuck on one of these?</span>', sub: '60-min application review. Link in bio.' } }, 2.8],
  ]},
];

const BANK = require('./daily_bank.json').concat(require('./daily_bank2.json'));
BANK.forEach((b, i) => reels.push({ name: 'daily/day' + String(i + 1).padStart(2, '0'), scenes: [
  [{ t: 'cover', d: { h: b.t, sub: b.s } }, 2.6],
  ...b.p.map(x => [{ t: 'point', d: { n: x[0], h: x[1], b: '' } }, 2.2]),
  [{ t: 'cover', d: { bg: 'k', h: 'The exact steps depend on <span style="color:#FF8A6B">your profile.</span>', sub: 'DM “GERMANY” to @studiport_13' } }, 3.0],
]}));
BANK.forEach((b, i) => posts.push({ name: 'carousel/c' + String(i + 1).padStart(2, '0'), slides: [
  ['cover', { h: b.t, sub: b.s + ' · swipe →' }],
  ...b.p.map(x => ['point', { n: x[0], h: x[1], b: '' }]),
  ['cover', { bg: 'k', h: 'Save this. <span style="color:#FF8A6B">Share it with a friend.</span>', sub: 'Your exact steps depend on your profile. DM “GERMANY” to @studiport_13' }],
]}));
(async () => {
  const b = await chromium.launch();
  const shot = async (html, w, h, file) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css(w, h)}</style></head><body>${html}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: file, type: 'png' });
    await p.close();
  };
  await shot(T.avatar(), 1080, 1080, path.join(OUT, 'profile_picture.png'));
  for (const post of posts) {
    for (let i = 0; i < post.slides.length; i++) {
      const [t, d] = post.slides[i];
      const f = post.slides.length > 1 ? `${post.name}_${i + 1}.png` : `${post.name}.png`;
      await shot(T[t](d), 1080, 1350, path.join(OUT, f));
    }
  }
  const manifest = {};
  for (const r of reels) {
    manifest[r.name] = [];
    for (let i = 0; i < r.scenes.length; i++) {
      const [{ t, d }, dur] = r.scenes[i];
      const f = path.join(FR, `${r.name.replace('/', '_')}_${String(i).padStart(2, '0')}.png`);
      await shot(T[t](d), 1080, 1920, f);
      manifest[r.name].push([f, dur]);
    }
  }
  fs.writeFileSync(path.join(FR, 'manifest.json'), JSON.stringify(manifest));
  await b.close();
})();
