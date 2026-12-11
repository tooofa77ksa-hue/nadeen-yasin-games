// يولّد ملفات PDF من أسئلة النماذج التدريبية (علوم رابع): ملف المعلمة + أوراق المجموعات + مفتاحها
// التشغيل: node tools/moyari/build_pdf.js   (المخرجات في docs/moyari/)
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'../..'),MOY=ROOT+'/moyari/',OUT=ROOT+'/docs/moyari/';
global.window={};['data_phys.js','data_bio.js','data_earth.js'].forEach(f=>require(MOY+f));
const Q=window.MOY.filter(q=>q.src==='tr');
const LET=['أ','ب','ج','د'];
const DOMS=[['phys','الفيزياء','⚡','#3566c4','#e8f0ff'],['bio','الأحياء','🌱','#2c7f49','#e6f6ea'],['earth','علم الأرض','🌍','#a8650f','#fdf0dc']];
const TEAMS=[['مجموعة الطاقة','⚡','#3566c4'],['مجموعة النبات','🌱','#2c7f49'],['مجموعة الأرض','🌍','#a8650f'],['مجموعة الفراشة','🦋','#7a52bd']];
const en=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.');
const fmt=s=>en(s||'').replace(/(\d[\d\s+\-−×÷=.]*[+\-−×÷=][\d\s+\-−×÷=.]*\d)/g,'<bdi dir="rtl">$1</bdi>');
const img=n=>'data:image/webp;base64,'+fs.readFileSync(MOY+'img/'+n+'.webp').toString('base64');
const font=w=>fs.readFileSync(MOY+'baloo-'+w+'.ttf').toString('base64');
const CSS=`@font-face{font-family:B;font-weight:700;src:url(data:font/ttf;base64,${font(700)})}@font-face{font-family:B;font-weight:800;src:url(data:font/ttf;base64,${font(800)})}
@page{size:A4;margin:12mm 11mm 14mm}*{box-sizing:border-box}body{font-family:B,sans-serif;font-weight:700;direction:rtl;color:#1d1d1d;margin:0;font-size:11.5pt;line-height:1.55}
.cover{height:262mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;page-break-after:always;border:2.5mm solid #a6244f;border-radius:8mm;padding:10mm}
.cover h1{font-size:30pt;color:#5c0f2e;margin:0 0 4mm}.cover h2{font-size:17pt;color:#a6244f;margin:0 0 8mm;font-weight:700}.cover .bx{display:flex;gap:6mm;margin:6mm 0}.cover .bx div{border-radius:5mm;color:#fff;padding:5mm 7mm;font-size:15pt;min-width:42mm}.cover .bx b{display:block;font-size:26pt}.cover p{font-size:11.5pt;color:#444;max-width:150mm}
.dh{page-break-before:always;border-radius:5mm;color:#fff;padding:5mm 7mm;font-size:22pt;font-weight:800;margin-bottom:4mm;display:flex;justify-content:space-between;align-items:center}.dh small{font-size:12pt;font-weight:700}
.q{break-inside:avoid;border:.5mm solid var(--c);border-radius:4mm;margin:0 0 4mm;overflow:hidden;background:#fff}
.qh{background:var(--bg);padding:1.2mm 4mm;display:flex;justify-content:space-between;font-size:9.5pt;color:var(--c)}.qh b{font-size:12pt}
.qb{padding:2.5mm 4mm 3mm}.qt{font-size:12.5pt;font-weight:800;margin-bottom:2mm}
.qi{display:block;margin:2mm auto;max-height:52mm;max-width:92%;border:.3mm solid #ccc;border-radius:2mm}
table.mtbl{border-collapse:collapse;margin:2mm auto;font-size:10.5pt}.mtbl th,.mtbl td{border:.3mm solid #888;padding:1mm 3mm;text-align:center}.mtbl th{background:var(--bg)}
.os{display:grid;grid-template-columns:1fr 1fr;gap:1.5mm 3mm;margin-top:2mm}.o{border:.3mm solid #bbb;border-radius:2.5mm;padding:1.2mm 2.5mm;display:flex;gap:2mm;align-items:flex-start;font-size:11pt}
.o .l{flex:0 0 6.5mm;height:6.5mm;border-radius:50%;border:.4mm solid #555;display:flex;align-items:center;justify-content:center;font-size:10pt;font-weight:800;background:#fff}
.o.ok{background:#d9f5dd;border:.6mm solid #1d7a35}.o.ok .l{background:#1d7a35;color:#fff;border-color:#1d7a35}
.why{margin-top:2mm;padding:1.5mm 3mm;border-radius:2.5mm;background:#fff8dc;border:.3mm dashed #c9a400;font-size:10.5pt}.why b{color:#8a6a00}
.ft{position:fixed;bottom:-9mm;left:0;right:0;text-align:center;font-size:7.5pt;color:#999;font-weight:700}
.gh{border-radius:5mm;color:#fff;padding:4mm 6mm;margin-bottom:3mm;display:flex;justify-content:space-between;align-items:center}.gh .n{font-size:21pt;font-weight:800}.gh .d{font-size:13pt}
.nm{border:.4mm dashed #777;border-radius:3mm;padding:2mm 4mm;margin-bottom:3mm;font-size:10.5pt}.nm span{display:inline-block;border-bottom:.3mm dotted #555;width:34mm;height:5mm;margin:0 2mm}
.rule{background:#eef9f2;border-radius:3mm;padding:1.5mm 4mm;margin-bottom:3mm;font-size:10.5pt;color:#1d5c33}
.ans{break-inside:avoid;border:.5mm solid #555;border-radius:3mm;padding:2mm 4mm;margin-top:2mm}.ans table{border-collapse:collapse;width:100%;font-size:11pt}.ans td{border:.3mm solid #777;text-align:center;padding:1.2mm;height:8mm}.ans td.h{background:#eee;font-weight:800}
.tch{margin-top:10mm;border-top:.6mm solid #a6244f;border-bottom:.6mm solid #a6244f;padding:3mm 14mm;font-size:22pt;font-weight:800;color:#5c0f2e;letter-spacing:.2mm}.tch small{display:block;font-size:11pt;font-weight:700;color:#a6244f}.tsg{text-align:center;margin-top:3mm;font-size:11.5pt;font-weight:800;color:#5c0f2e}.tsg span{border-top:.4mm solid #a6244f;padding:1mm 8mm 0}
.pb{page-break-before:always}.key{font-size:11pt}.key table{border-collapse:collapse;margin:2mm 0 5mm;width:100%}.key td,.key th{border:.3mm solid #777;padding:1mm 2mm;text-align:center}.key th{background:#eee}`;
const FT='';const FOOT='<div style="font-size:7px;width:100%;text-align:center;color:#999;direction:rtl;font-family:sans-serif">النماذج التدريبية TIMSS 2027 · علوم الصف الرابع · مرتبة حسب المجال · معلمة المادة: حنان العمري — إعداد: عواطف الجهني · جهد شخصي لوجه الله · اللهم تقبّله منا واجعله نافعاً &nbsp;·&nbsp; <span class="pageNumber"></span></div>';
function qcard(q,no,d,ans){return `<div class="q" style="--c:${d[3]};--bg:${d[4]}"><div class="qh"><b>${no}</b><span>النموذج التدريبي ${q.m} · سؤال ${q.n} · ص${q.pg}</span></div><div class="qb"><div class="qt">${fmt(q.q)}</div>${q.tbl?fmt(q.tbl):''}${q.img?`<img class="qi" src="${img(q.img)}">`:''}<div class="os">${q.o.map((o,i)=>`<div class="o${ans&&i===q.a?' ok':''}"><span class="l">${LET[i]}</span><span>${fmt(o)}</span></div>`).join('')}</div>${ans?`<div class="why"><b>✅ الإجابة: ${LET[q.a]}</b> — ${fmt(q.why)}</div>`:''}</div></div>`}
const byDom=d=>Q.filter(q=>q.dom===d).sort((a,b)=>a.m-b.m||a.n-b.n);
function teacher(ans){let h=`<div class="cover"><h1>النماذج التدريبية TIMSS 2027</h1><h2>علوم الصف الرابع الابتدائي · مرتبة حسب المجال${ans?' · نسخة المعلمة (بالإجابات)':' · نسخة الأسئلة (بلا إجابات)'}</h2><div class="bx">${DOMS.map(d=>`<div style="background:${d[3]}">${d[2]} ${d[1]}<b>${byDom(d[0]).length}</b>سؤالًا</div>`).join('')}</div><p>أسئلة الاختيار من متعدد في النماذج التدريبية الأحد عشر (إدارة تعليم جدة، 1448هـ)، أعيد ترتيبها في ثلاثة مجالات: الفيزياء، والأحياء، وعلم الأرض، بخط واضح وصور مكبّرة. المجال مأخوذ من سطر «المجال» في ملف الإجابات، ومع كل سؤال رقم نموذجه وسؤاله وصفحته في الملف الأصلي.${ans?' الإجابة الصحيحة مظلّلة بالأخضر كما في ملف الإجابات، وتحتها سبب مختصر.':''}</p><div class="tch"><small>معلمة المادة</small>حنان العمري</div><p style="margin-top:6mm;font-size:10pt;color:#777">إعداد: عواطف الجهني · جهد شخصي لوجه الله</p></div>`;
 DOMS.forEach(d=>{const L=byDom(d[0]);h+=`<div class="dh" style="background:${d[3]}"><span>${d[2]} مجال ${d[1]}</span><small>${L.length} سؤالًا</small></div>`+L.map((q,i)=>qcard(q,i+1,d,ans)).join('')});return h}
function groups(){let h='',key='<div class="key"><h2 style="color:#5c0f2e">مفتاح إجابات أوراق المجموعات (للمعلمة حنان العمري)</h2>';let first=true;
 DOMS.forEach(d=>{const L=byDom(d[0]);key+=`<h3 style="color:${d[3]}">${d[2]} ${d[1]}</h3><table><tr><th>المجموعة</th><th>الإجابات بالترتيب</th></tr>`;
  TEAMS.forEach((t,ti)=>{const S=L.filter((_,i)=>i%4===ti);
   h+=`<div class="${first?'':'pb'}"><div class="gh" style="background:${t[2]}"><span class="n">${t[1]} ${t[0]}</span><span class="d">${d[2]} مجال ${d[1]} · ${S.length} أسئلة</span></div><div class="nm">أسماء المجموعة: <span></span><span></span><span></span><span></span><span></span></div><div class="rule">🤝 نقرأ السؤال معًا، ونتشاور بهدوء، ثم نختار إجابة واحدة للمجموعة ونحوّط حرفها. نسأل أنفسنا: «ما المطلوب؟ ولماذا هذه الإجابة؟»</div>`+S.map((q,i)=>qcard(q,i+1,d,false)).join('')+`<div class="ans"><b>إجابات المجموعة:</b><table><tr>${S.map((_,i)=>`<td class="h">${i+1}</td>`).join('')}</tr><tr>${S.map(()=>'<td></td>').join('')}</tr></table></div><div class="tsg"><span>معلمة المادة: حنان العمري</span></div></div>`;first=false;
   key+=`<tr><td>${t[1]} ${t[0]}</td><td>${S.map((q,i)=>`${i+1}) ${LET[q.a]}`).join(' &nbsp;·&nbsp; ')}</td></tr>`});key+='</table>'});
 return [h,key+'</div>']}
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 async function pdf(body,name){await p.setContent(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${FT}${body}</body></html>`,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.pdf({path:OUT+name,format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:FOOT});console.log(name,Math.round(fs.statSync(OUT+name).size/1024)+'KB')}
 await pdf(teacher(true),'sci_tr_teacher_answers.pdf');await pdf(teacher(false),'sci_tr_questions.pdf');
 const [g,k]=groups();await pdf(g,'sci_tr_groups_sheets.pdf');await pdf(k,'sci_tr_groups_key.pdf');await b.close()})();
