// ملفات PDF للمعلمة من «النماذج التدريبية TIMSS 2027 علوم رابع»: كل سؤال مقصوص من الملف الأصلي كما هو (بلا إعادة كتابة)،
// ومرتب حسب المجال فقط. الخطوات: 1) python3 crop_originals.py q.pdf a.pdf DIR ثم تحويل الصور إلى jpg (عرض 1400)
// 2) node build_pdf.js DIR   → docs/moyari/*.pdf
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'../..'),MOY=ROOT+'/moyari/',OUT=ROOT+'/docs/moyari/',DIR=path.resolve(process.argv[2]);
global.window={};['data_phys.js','data_bio.js','data_earth.js'].forEach(f=>require(MOY+f));
const MC={};window.MOY.filter(q=>q.src==='tr').forEach(q=>MC[q.m+'_'+q.n]={dom:q.dom,a:q.a});
MC['2_8']={dom:'bio',a:1}; // موجود في الملف، وجوابه الرسمي (ب)
const IDX=JSON.parse(fs.readFileSync(DIR+'/index.json'));
const M1={6:'bio',7:'phys',8:'phys'};
const domOf=(m,n)=>MC[m+'_'+n]?MC[m+'_'+n].dom:(m===1?M1[n]:(m<=6?'bio':(m<=8?'earth':'phys')));
const LET=['أ','ب','ج','د'];
const DOMS=[['phys','الفيزياء','⚡','#3566c4','#e8f0ff'],['bio','الأحياء','🌱','#2c7f49','#e6f6ea'],['earth','علم الأرض','🌍','#a8650f','#fdf0dc']];
const TEAMS=[['مجموعة الطاقة','⚡','#3566c4'],['مجموعة النبات','🌱','#2c7f49'],['مجموعة الأرض','🌍','#a8650f'],['مجموعة الفراشة','🦋','#7a52bd']];
const TEACHER='حنان العمري';
const img=f=>'data:image/jpeg;base64,'+fs.readFileSync(DIR+'/'+f.replace('.png','.jpg')).toString('base64');
const font=w=>fs.readFileSync(MOY+'baloo-'+w+'.ttf').toString('base64');
const CSS=`@font-face{font-family:B;font-weight:700;src:url(data:font/ttf;base64,${font(700)})}@font-face{font-family:B;font-weight:800;src:url(data:font/ttf;base64,${font(800)})}
@page{size:A4;margin:11mm 10mm 19mm}*{box-sizing:border-box}body{font-family:B,sans-serif;font-weight:700;direction:rtl;color:#1d1d1d;margin:0;font-size:11.5pt;line-height:1.5}
.cover{height:255mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;page-break-after:always;border:2.5mm solid #a6244f;border-radius:8mm;padding:10mm}
.cover h1{font-size:30pt;color:#5c0f2e;margin:0 0 4mm}.cover h2{font-size:17pt;color:#a6244f;margin:0 0 8mm;font-weight:700}.cover .bx{display:flex;gap:6mm;margin:6mm 0}.cover .bx div{border-radius:5mm;color:#fff;padding:5mm 7mm;font-size:15pt;min-width:42mm}.cover .bx b{display:block;font-size:26pt}.cover p{font-size:11.5pt;color:#444;max-width:150mm}
.tch{margin-top:10mm;border-top:.6mm solid #a6244f;border-bottom:.6mm solid #a6244f;padding:3mm 14mm;font-size:22pt;font-weight:800;color:#5c0f2e}.tch small{display:block;font-size:11pt;font-weight:700;color:#a6244f}
.dh{page-break-before:always;border-radius:5mm;color:#fff;padding:5mm 7mm;font-size:22pt;font-weight:800;margin-bottom:4mm;display:flex;justify-content:space-between;align-items:center}.dh small{font-size:12pt;font-weight:700}
.q{break-inside:avoid;border:.5mm solid var(--c);border-radius:3mm;margin:0 0 4mm;overflow:hidden;background:#fff}
.qh{background:var(--bg);padding:.8mm 4mm;display:flex;justify-content:space-between;font-size:9.5pt;color:var(--c)}.qh b{font-size:11.5pt}
.q img{display:block;width:100%}
.gh{border-radius:5mm;color:#fff;padding:4mm 6mm;margin-bottom:3mm;display:flex;justify-content:space-between;align-items:center}.gh .n{font-size:21pt;font-weight:800}.gh .d{font-size:13pt}
.nm{border:.4mm dashed #777;border-radius:3mm;padding:2mm 4mm;margin-bottom:3mm;font-size:10.5pt}.nm span{display:inline-block;border-bottom:.3mm dotted #555;width:34mm;height:5mm;margin:0 2mm}
.ans{break-inside:avoid;border:.5mm solid #555;border-radius:3mm;padding:2mm 4mm;margin-top:2mm}.ans table{border-collapse:collapse;width:100%;font-size:11pt}.ans td{border:.3mm solid #777;text-align:center;padding:1.2mm;height:8mm}.ans td.h{background:#eee;font-weight:800}
.tsg{text-align:center;margin-top:3mm;font-size:11.5pt;font-weight:800;color:#5c0f2e}.tsg span{border-top:.4mm solid #a6244f;padding:1mm 8mm 0}
.pb{page-break-before:always}.key{font-size:11pt}.key table{border-collapse:collapse;margin:2mm 0 5mm;width:100%}.key td,.key th{border:.3mm solid #777;padding:1mm 2mm;text-align:center}.key th{background:#eee}`;
const FOOT=`<div style="width:100%;text-align:center;direction:rtl;font-family:sans-serif;color:#555;line-height:1.35"><div style="font-size:8.5px">النماذج التدريبية TIMSS 2027 · علوم الصف الرابع · معلمة المادة: ${TEACHER} — إعداد: عواطف الجهني · متجر إتقان · وثيقة العمل الحر · للطلبات والتواصل (واتساب): 0580908077 · بالنيّة نبدأ… وبالإتقان نُسلّم</div><div style="font-size:17px;font-weight:bold;color:#5c0f2e">لا تنسوني من دعوة بظهر الغيب لي ولوالديّ ولأولادي 🤲</div></div>`;
const list=(tag,d,mcOnly)=>IDX[tag].filter(x=>domOf(x.m,x.n)===d&&(!mcOnly||MC[x.m+'_'+x.n])).sort((a,b)=>a.m-b.m||a.n-b.n);
const card=(x,no,d)=>`<div class="q" style="--c:${d[3]};--bg:${d[4]}"><div class="qh"><b>${no}</b><span>النموذج التدريبي ${x.m} · سؤال ${x.n} · ص${x.pg}</span></div><img src="${img(x.file)}"></div>`;
function book(tag){const ans=tag==='a';let h=`<div class="cover"><h1>النماذج التدريبية TIMSS 2027</h1><h2>علوم الصف الرابع الابتدائي · مرتبة حسب المجال${ans?' · بالإجابات':' · بلا إجابات'}</h2><div class="bx">${DOMS.map(d=>`<div style="background:${d[3]}">${d[2]} ${d[1]}<b>${list(tag,d[0]).length}</b>سؤالًا</div>`).join('')}</div><p>الأسئلة هنا مقصوصة من الملف الأصلي كما هي، دون أي تغيير في نصها أو صورها${ans?' أو إجاباتها':''}، ومكبّرة ومرتبة في ثلاثة مجالات فقط. مع كل سؤال رقم نموذجه وسؤاله وصفحته في الملف الأصلي.</p><div class="tch"><small>معلمة المادة</small>${TEACHER}</div><p style="margin-top:6mm;font-size:10.5pt;color:#555">إعداد: عواطف الجهني · متجر إتقان · وثيقة العمل الحر<br>للطلبات والتواصل (واتساب): 0580908077<br>بالنيّة نبدأ… وبالإتقان نُسلّم</p></div>`;
 DOMS.forEach(d=>{const L=list(tag,d[0]);h+=`<div class="dh" style="background:${d[3]}"><span>${d[2]} مجال ${d[1]}</span><small>${L.length} سؤالًا</small></div>`+L.map((x,i)=>card(x,i+1,d)).join('')});return h}
function groups(){let h='',key=`<div class="key"><h2 style="color:#5c0f2e">مفتاح إجابات أوراق المجموعات (للمعلمة ${TEACHER})</h2>`;let first=true;
 DOMS.forEach(d=>{const L=list('q',d[0],true);key+=`<h3 style="color:${d[3]}">${d[2]} ${d[1]}</h3><table><tr><th>المجموعة</th><th>الإجابات بالترتيب (من ملف الإجابات)</th></tr>`;
  TEAMS.forEach((t,ti)=>{const S=L.filter((_,i)=>i%4===ti);
   h+=`<div class="${first?'':'pb'}"><div class="gh" style="background:${t[2]}"><span class="n">${t[1]} ${t[0]}</span><span class="d">${d[2]} مجال ${d[1]} · ${S.length} أسئلة</span></div><div class="nm">أسماء المجموعة: <span></span><span></span><span></span><span></span><span></span></div>`+S.map((x,i)=>card(x,i+1,d)).join('')+`<div class="ans"><b>إجابات المجموعة:</b><table><tr>${S.map((_,i)=>`<td class="h">${i+1}</td>`).join('')}</tr><tr>${S.map(()=>'<td></td>').join('')}</tr></table></div><div class="tsg"><span>معلمة المادة: ${TEACHER}</span></div></div>`;first=false;
   key+=`<tr><td>${t[1]} ${t[0]}</td><td>${S.map((x,i)=>`${i+1}) ${LET[MC[x.m+'_'+x.n].a]}`).join(' &nbsp;·&nbsp; ')}</td></tr>`});key+='</table>'});
 return [h,key+'</div>']}
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 async function pdf(body,name){await p.setContent(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.pdf({path:OUT+name,format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:FOOT});console.log(name,Math.round(fs.statSync(OUT+name).size/1024)+'KB')}
 await pdf(book('a'),'sci_tr_teacher_answers.pdf');await pdf(book('q'),'sci_tr_questions.pdf');
 // ملف مستقل لكل مجال (بإجابات وبلا إجابات): طلب المعلمة «مجال اليوم»
 for(const d of DOMS)for(const tag of ['a','q']){const L=list(tag,d[0]);
  await pdf(`<div class="dh" style="background:${d[3]};page-break-before:auto"><span>${d[2]} مجال ${d[1]} — ${tag==='a'?'بالإجابات':'بلا إجابات'}</span><small>${L.length} سؤالًا · معلمة المادة: ${TEACHER}</small></div>`+L.map((x,i)=>card(x,i+1,d)).join(''),`sci_${d[0]}_${tag==='a'?'answers':'questions'}.pdf`)}
 await b.close()})();
