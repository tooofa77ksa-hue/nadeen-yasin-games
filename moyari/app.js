(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var app=$('#app'),D=window.MOY,LET=['أ','ب','ج','د'];
var CFG=window.MOY_CFG||{sub:'math'},B=CFG.base||'',SCI=CFG.sub==='sci';
var SEC=CFG.sub,DOM='',SRC='',IDX=0,KEY='moy_gr4_v1',ST={};
var DOMS=[['phys','الفيزياء','⚡','#4f7fd6'],['bio','الأحياء','🌱','#3f9a5c'],['earth','علم الأرض','🌍','#c9822a']];
/* الاختبارات الفعلية توضع على جنب، وكل اختبار جديد يُضاف هنا بمصدره (src) */
var TESTS=[['t1','المعياري الأول']];
var SDOM={bio:[1,2,3,4,5,6,7,8,9,10,24],phys:[11,12,13,14,15,16,17,18,19],earth:[20,21,22,23,25]};
D.forEach(function(q){if(q.sec==='sci'&&!q.dom)for(var k in SDOM)if(SDOM[k].indexOf(+q.id.slice(1))>=0)q.dom=k;if(!q.src)q.src='t1'});
function domName(){for(var j=0;j<TESTS.length;j++)if(TESTS[j][0]===DOM)return 'الاختبار '+TESTS[j][1];for(var i=0;i<DOMS.length;i++)if(DOMS[i][0]===DOM)return DOMS[i][1];return SCI?'العلوم':'الرياضيات'}
var SUBN=SCI?'العلوم':'الرياضيات';
try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
var AD='٠١٢٣٤٥٦٧٨٩';function ar(n){return String(n).replace(/[0-9]/g,function(d){return AD[d]})}
/* العلوم: المجالات الثلاثة من النماذج التدريبية، و«الاختبار المعياري الأول» قسم على جنب */
function pool(dom){return D.filter(function(q){if(q.sec!==SEC)return false;if(!SCI||!dom)return true;return q.src===dom||(q.src==='tr'&&q.dom===dom)})}
function list(){return pool(DOM)}
/* نص: كسور مرصوصة + معادلات اتجاهها ثابت */
function fmt(s){if(!s)return '';
 s=s.replace(/([٠-٩]+)\/([٠-٩]+)/g,'<span class="fr"><span class="n">$1</span><span class="d">$2</span></span>');
 return s.replace(/[٠-٩(][٠-٩()\s+\-−×÷=<>.،]*[٠-٩)]/g,function(m){return /[+\-−×÷=<>]/.test(m)?'<bdi dir="rtl">'+m+'</bdi>':m})}
function opt(o){return o.indexOf('img:')===0?'<img src="'+B+'img/'+o.slice(4)+'.webp" alt="">':fmt(o)}
var PRAISE=['ركّزتِ فوصلتِ 🌷','تأنّيتِ فأصبتِ ✨','بتوفيق الله ثم بجهدكِ 💖','قرأتِ جيدًا وأجبتِ بثقة 🌸'];
function praise(){return PRAISE[Math.floor(Math.random()*PRAISE.length)]}
var fsb=$('#fs'),de=document.documentElement;if(fsb&&(de.requestFullscreen||de.webkitRequestFullscreen)){fsb.style.display='block';fsb.onclick=function(){var d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{(de.requestFullscreen||de.webkitRequestFullscreen).call(de)}}}
var snd=$('#snd');if(window.FX&&FX.isMuted&&FX.isMuted())snd.textContent='🔇';snd.onclick=function(){var m=FX.toggle();snd.textContent=m?'🔇':'🔊'};

/* ---------- الرئيسية ---------- */
function home(){
 var n=pool().length;setGreen(false);
 app.innerHTML='<div class="head"><img class="logo" src="'+B+'img/trophy.webp" alt=""><h1>قمة الصوف 🧶 '+SUBN+'</h1><div class="sub">تدريب على الاختبار المعياري · '+SUBN+' · الصف الرابع</div></div>'+
 '<div class="games">'+
 '<div class="g yarn paper" id="g1"><div class="ic">🧵📘</div><h2>🧶 لعب فردي</h2><div class="what"><b>تلعبين وحدكِ.</b> '+ar(n)+' سؤالًا في '+SUBN+(SCI?' في ٣ مجالات: الفيزياء، والأحياء، وعلم الأرض، ومعها الاختبار المعياري الأول':'')+'. إذا أخطأتِ نشرح لكِ <b>لماذا</b> اختياركِ غلط، ولماذا الجواب الصحيح صحيح.</div><span class="tag">بلا وقت</span></div>'+
 '<div class="g yarn paper" id="g2" style="animation-delay:.1s"><div class="ic">'+TEAMS.slice(0,4).map(function(t){return t[1]}).join('')+'</div><h2>🏔️ لعب مجموعات</h2><div class="what"><b>للمعلمة والبنات.</b> تفتح المعلمة اللوحة على البروجكتر ويظهر كود، وكل بنت تدخل بالكود واسمها، وتتوزّع البنات على '+(SCI?'مجموعات الفضاء':'الفرق')+'، والسرعة تُحسب.</div><span class="tag">سباق</span></div>'+
 '</div><div class="note">🌷 الخطأ عندنا «غرزة نعيدها»، ولا يُعرض اسم من أخطأت.</div>';
 $('#g1').onclick=function(){if(window.FX)FX.pop();DOM='';SRC='';IDX=0;solo()};$('#g2').onclick=function(){if(window.FX)FX.pop();teamHome()}}
var GR0=$('#green')?$('#green').innerHTML:'';function setGreen(race){var g=$('#green');if(g)g.innerHTML=race?'🏁 لعب المجموعات: الجواب جواب المجموعة، اقرئي جيدًا ثم أجيبي، والسرعة تُحسب':GR0}

/* ---------- التدريب الفردي ---------- */
function domPick(title,cb,back){
 app.innerHTML='<button class="back" id="bk">→ رجوع</button><div class="head"><h1>'+title+'</h1><div class="sub">كل الأسئلة تكون من المجال الذي نختاره فقط</div></div><div class="doms">'+
 DOMS.map(function(d){return '<button class="dom yarn" data-d="'+d[0]+'" style="--c:'+d[3]+'"><span class="de">'+d[2]+'</span><b>'+d[1]+'</b><small>'+ar(pool(d[0]).length)+' سؤالًا</small></button>'}).join('')+'</div><div class="sidebox"><div class="sidet">📄 ما جاء في الاختبارات المعيارية</div>'+TESTS.map(function(t){return '<button class="dom side yarn" data-d="'+t[0]+'"><b>'+t[1]+'</b><small>'+ar(pool(t[0]).length)+' سؤالًا</small></button>'}).join('')+'<div class="sidet sm">المعياري الثاني يُضاف هنا بعد اختباره</div></div>';
 $('#bk').onclick=back;document.querySelectorAll('.dom').forEach(function(b){b.onclick=function(){if(window.FX)FX.pop();cb(b.dataset.d)}})}
function solo(){
 if(SCI&&!DOM)return domPick('ما مجال اليوم؟',function(d){DOM=d;SRC='';IDX=0;solo()},home);
 app.innerHTML='<button class="back" id="bk">→ '+(SCI?'المجالات':'الرئيسية')+'</button><div class="mhd">'+(SCI?(/^t\d/.test(DOM)?'':'مجال ')+domName():'الرياضيات')+'</div><div id="mt" class="mtn"></div><div class="qgrid" id="qg"></div><div id="qv"></div>';
 $('#bk').onclick=function(){if(SCI){DOM='';solo()}else home()};
 mountain();grid();show()}
function qsrc(q){return q.src==='tr'?'<div class="qsrc">النموذج التدريبي '+ar(q.m)+' · سؤال '+ar(q.n)+' · ص'+ar(q.pg)+'</div>':''}
function qbody(q){return (q.q?'<div class="qtext">'+fmt(q.q)+'</div>':'<div class="qtext">اقرئي السؤال من الصورة:</div>')+(q.tbl?'<div class="tblw">'+fmt(q.tbl)+'</div>':'')+(q.img?'<img class="qimg" src="'+B+'img/'+q.img+'.webp" alt="">':'')}
function otxt(q,i){return opt(q.o[i]).replace(/<img[^>]*>/,'(الشكل '+LET[i]+')')}
function wrongHTML(q,i){return '<h4>اخترتِ: <bdi>'+otxt(q,i)+'</bdi></h4><div>'+fmt(q.w[i])+'</div><div class="ask"><span class="lbl">🤔 اسألي نفسكِ:</span> '+fmt(q.ask)+'</div><div><span class="lbl">✅ الصحيح:</span> '+LET[q.a]+') '+otxt(q,q.a)+'</div><div><span class="lbl">لماذا؟</span> '+fmt(q.why)+'</div>'}
function grid(){var h='';list().forEach(function(q,i){var s=ST[q.id],c=s?(s.solved&&s.first?'ok':'re'):'';h+='<button class="'+(i===IDX?'cur ':'')+c+'" data-i="'+i+'">'+ar(i+1)+'</button>'});$('#qg').innerHTML=h;
 document.querySelectorAll('#qg button').forEach(function(b){b.onclick=function(){IDX=+b.dataset.i;grid();show()}})}
function show(){
 var L=list(),q=L[IDX],tried={};
 var h='<div class="qbox yarn paper"><div class="qno">سؤال '+ar(IDX+1)+' من '+ar(L.length)+'</div>'+qsrc(q)+qbody(q)+'<div id="os">';
 q.o.forEach(function(o,i){h+='<button class="mopt" data-i="'+i+'"><span class="lt">'+LET[i]+'</span><span>'+opt(o)+'</span></button>'});
 h+='</div><div id="fb"></div><div id="lab"></div><div class="nav"><button class="btn sm" id="pv">→ السابق</button><button class="btn sm g2" id="nx">التالي ←</button></div></div>';
 $('#qv').innerHTML=h;
 $('#pv').onclick=function(){if(IDX>0){IDX--;grid();show()}};$('#nx').onclick=function(){if(IDX<L.length-1){IDX++;grid();show()}else{if(window.FX)FX.win();$('#fb').innerHTML='<div class="mfb right"><h4>🏆 وصلتِ إلى القمة!</h4>أنهيتِ أسئلة '+domName()+'. بتوفيق الله ثم بجهدكِ.</div>'}};
 var done=false;
 document.querySelectorAll('.mopt').forEach(function(b){b.onclick=function(){
  if(done)return;var i=+b.dataset.i;
  if(i===q.a){var first=!Object.keys(tried).length;done=true;b.classList.add('good');document.querySelectorAll('.mopt').forEach(function(x){if(x!==b)x.classList.add('dim')});
   ST[q.id]={first:ST[q.id]&&ST[q.id].first===false?false:first,solved:true};save();grid();climb();voiceRight(q,first);
   if(window.FX){if(first)FX.correct(1);else FX.ding()}
   $('#fb').innerHTML='<div class="mfb right"><h4>'+(first?praise():'أحسنتِ! أعدتِها بنفسكِ 🌷')+'</h4>'+
    '<div><span class="lbl">لماذا هذا هو الصحيح؟</span> '+fmt(q.why)+'</div>'+(q.real?'<div class="real"><span class="lbl">🌍 في حياتكِ:</span> '+fmt(q.real)+'</div>':'')+(q.fun?'<div class="fun"><span class="lbl">💭 هل تعلمين؟</span> '+fmt(q.fun)+'</div>':'')+'</div>';
   if(q.lab)LAB[q.lab.t]&&LAB[q.lab.t]($('#lab'),q.lab)}
  else{tried[i]=1;b.classList.add('bad','dim');ST[q.id]={first:false,solved:!!(ST[q.id]&&ST[q.id].solved)};save();grid();if(window.FX)FX.oops();voiceWrong(q);
   $('#fb').innerHTML='<div class="mfb wrong">'+wrongHTML(q,i)+
    '<div class="mini">الآن اختاري الإجابة الصحيحة بنفسكِ 👆</div></div>';
   if(q.lab&&LAB[q.lab.t])LAB[q.lab.t]($('#lab'),q.lab)}
  window.scrollTo&&setTimeout(function(){var f=$('#fb');f&&f.scrollIntoView&&f.scrollIntoView({behavior:'smooth',block:'nearest'})},50)}});
}


/* ---------- جبل الصوف: الفراشة تتسلّق مع كل حل ---------- */
var PATH=[[74,84],[60,82],[45,82],[30,81],[25,74],[32,68],[48,65],[63,64],[68,58],[62,52],[48,52],[38,48],[37,42],[45,39],[55,37],[60,33],[57,26],[52,22],[50,19],[50,12]];
function pt(f){var n=PATH.length-1,t=Math.max(0,Math.min(1,f))*n,i=Math.min(n-1,Math.floor(t)),r=t-i;return[PATH[i][0]+(PATH[i+1][0]-PATH[i][0])*r,PATH[i][1]+(PATH[i+1][1]-PATH[i][1])*r]}
function solvedCount(){return list().filter(function(q){return ST[q.id]&&ST[q.id].solved}).length}
function mountain(){var el=$('#mt');if(!el)return;var n=list().length;
 el.innerHTML='<img class="mt-bg" src="'+B+'img/w_mountain.webp" alt=""><img class="mt-fly" id="fly" src="'+B+'img/butterfly.webp" alt=""><img class="mt-yarn" id="yarn" src="'+B+'img/w_yarn.webp" alt=""><div class="mt-cnt" id="mcnt"></div>';
 place(true);flap(900)}
var FL=null,FO=true,FSRC=[B+'img/butterfly.webp',B+'img/w_fly2.webp'];(function(){FSRC.forEach(function(s){var i=new Image();i.src=s})})();
function flap(ms){if(FL)clearInterval(FL);FL=setInterval(function(){var f=$('#fly');if(!f){clearInterval(FL);return}FO=!FO;f.src=FSRC[FO?0:1]},ms)}
function place(first){var el=$('#fly');if(!el)return;var n=list().length,s=solvedCount(),p=pt(s/n);el.style.left=p[0]+'%';el.style.top=p[1]+'%';
 var y=$('#yarn');if(y){var q=pt(Math.max(0,s-1)/n);y.style.left=q[0]+'%';y.style.top=(q[1]+4)+'%';if(!first){y.classList.remove('roll');void y.offsetWidth;y.classList.add('roll')}}
 var c=$('#mcnt');if(c)c.innerHTML='🧶 '+ar(s)+' / '+ar(n)}
function climb(){var el=$('#fly');if(el){el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')}flap(140);setTimeout(function(){flap(900)},1100);place(false);
 if(solvedCount()===list().length)setTimeout(finish,900)}
function finish(){if(window.FX)FX.bravo();
 var sec=domName();
 var o=document.createElement('div');o.className='fin';o.innerHTML='<div class="fin-in"><img class="fin-tro" src="'+B+'img/trophy.webp" alt=""><h2>🏆 وصلتِ إلى القمة!</h2><div>أنهيتِ كل أسئلة '+sec+'.</div><div class="mini">بتوفيق الله ثم بجهدكِ 💖</div><button class="btn" id="cb">🎖️ شهادتي</button> <button class="btn p2" id="cx">إغلاق</button></div>';
 document.body.appendChild(o);playVoice(['g_praise3']);
 $('#cx').onclick=function(){o.remove()};$('#cb').onclick=function(){o.remove();cert(sec)}}
function cert(sec,team){var o=document.createElement('div');o.className='fin';
 o.innerHTML='<div class="cert"><img class="cert-bg" src="'+B+'img/w_frame.webp" alt=""><div class="cert-tx"><img class="cert-rb" src="'+B+'img/w_ribbon.webp" alt=""><div class="cert-h">'+(team?'شهادة الفريق البطل':'شهادة بطلة')+'</div><div>تُمنح هذه الشهادة إلى</div><input id="cn" class="cert-in" placeholder="اكتبي اسمكِ هنا" maxlength="30" value="'+(team||'')+'"><div>'+(team?'لفوزها في لعب المجموعات: ':'لإتمامها تدريب ')+sec+'<br>تدريب الاختبار المعياري</div><img class="cert-md" src="'+B+'img/w_medal.webp" alt=""><div class="cert-m">ركّزتِ فوصلتِ · بتوفيق الله ثم بجهدكِ</div><div class="cert-f">إعداد: عواطف الجهني · جهد شخصي لوجه الله</div></div></div><div class="fin-btns"><button class="btn" id="pr">🖨️ طباعة</button> <button class="btn p2" id="cx2">إغلاق</button></div>';
 document.body.appendChild(o);$('#cx2').onclick=function(){o.remove()};$('#pr').onclick=function(){window.print()}}

/* ---------- صوت سارة (يشتغل إذا وُجدت الملفات) ---------- */
var CUR=null;
function playVoice(list){if(window.FX&&FX.isMuted&&FX.isMuted())return;var i=0;if(CUR){try{CUR.pause()}catch(e){}}
 (function next(){if(i>=list.length)return;var a=new Audio(B+'voice/mp3/'+list[i++]+'.mp3');CUR=a;a.onended=next;a.onerror=function(){};var p=a.play();if(p&&p.catch)p.catch(function(){})})()}
function voiceRight(q,first){playVoice([first?'g_praise'+(1+Math.floor(Math.random()*4)):'g_again',q.id+'_why'])}
function voiceWrong(q){playVoice([q.id+'_ask',q.id+'_why'])}

/* ---------- تجارب متحركة ---------- */
var LAB={};
LAB.place=function(el,c){var n=c.n,step=c.step||0,names=['الآحاد','العشرة (١٠)','المئات','الألوف','عشرة آلاف'];
 function draw(prev){var s=String(n),h='<h4>🔬 جرّبي بيدكِ'+(step?': كل ضغطة تضيف '+ar(step):': لوحة المنازل')+'</h4><div class="digits">';
  for(var i=0;i<s.length;i++){var pos=s.length-1-i,chg=prev!=null&&String(prev).padStart(s.length,'0')[i]!==s[i];h+='<div class="dg"><div class="box'+(chg?' chg':'')+'">'+ar(s[i])+'</div><div class="nm">'+names[pos]+'</div></div>'}
  h+='</div><div class="mini">نقرأ المنازل من اليمين: الآحاد أولًا ←</div>';
  if(step)h+='<div class="row"><button id="pl">+ '+ar(step)+'</button><button class="alt" id="rs">من البداية</button></div><div class="mini">العدد الآن: <b>'+ar(n)+'</b></div>';
  el.className='lab';el.innerHTML=h;
  if(step){$('#pl').onclick=function(){var p=n;n+=step;if(window.FX)FX.pop();draw(p)};$('#rs').onclick=function(){n=c.n;draw()}}}
 draw()};
LAB.frac=function(el,c){var on=[];for(var i=0;i<c.s;i++)on.push(i);
 function draw(){var h='<h4>🔬 اضغطي على الأجزاء لتظليلها</h4><div class="fbar">';for(var i=0;i<c.d;i++)h+='<i data-i="'+i+'" class="'+(on.indexOf(i)>=0?'on':'')+'"></i>';
  h+='</div><div>مظلّل: '+fmt(ar(on.length)+'/'+ar(c.d))+' · غير مظلّل: '+fmt(ar(c.d-on.length)+'/'+ar(c.d))+'</div>';el.className='lab';el.innerHTML=h;
  el.querySelectorAll('i').forEach(function(b){b.onclick=function(){var i=+b.dataset.i,k=on.indexOf(i);if(k>=0)on.splice(k,1);else on.push(i);draw()}})}draw()};
LAB.fracden=function(el){var d=5;function draw(){var h='<h4>🔬 حرّكي المقام وشاهدي الجزء</h4><div class="fbar">';for(var i=0;i<d;i++)h+='<i class="'+(i<2?'on':'')+'"></i>';
  h+='</div><div>'+fmt(ar(2)+'/'+ar(d))+' = '+ar((2/d).toFixed(2)).replace('.','٫')+'</div><div class="row"><button id="mn">− جزء</button><button id="pl">+ جزء</button></div><div class="mini">كلما زاد عدد الأجزاء صغر كل جزء</div>';el.className='lab';el.innerHTML=h;
  $('#mn').onclick=function(){if(d>3)d--;draw()};$('#pl').onclick=function(){if(d<14)d++;draw()}}draw()};
LAB.range=function(el,c){var v=100;function draw(){var ok=v>c.lo&&v<c.hi;el.className='lab';el.innerHTML='<h4>🔬 حرّكي الطول</h4><input type="range" min="100" max="150" value="'+v+'" id="rg" style="width:90%"><div style="font-size:1.3rem;font-weight:800">'+ar(v)+' سم → '+(ok?'✅ يركب':'❌ لا يركب')+'</div><div class="mini">بين '+ar(c.lo)+' و'+ar(c.hi)+' دون الطرفين</div>';
  $('#rg').oninput=function(){v=+this.value;draw()};}draw()};
LAB.rect=function(el){var w=6;function draw(){var p=2*(12+w);el.className='lab';el.innerHTML='<h4>🔬 غيّري العرض وراقبي المحيط</h4><input type="range" min="4" max="14" value="'+w+'" id="rg" style="width:90%"><div style="font-size:1.1rem;font-weight:800"><bdi dir="rtl">'+ar(2)+' × ('+ar(12)+' + '+ar(w)+') = '+ar(p)+'</bdi> '+(p===40?'✅':'')+'</div><div class="mini">العرض: '+ar(w)+' م — نريد المحيط ٤٠</div>';
  $('#rg').oninput=function(){w=+this.value;draw()};}draw()};
LAB.cubes=function(el){var s='<h4>🔬 عدّي المكعبات</h4><div class="cubes"><div class="lay"><b class="t"></b><b class="t"></b></div><div class="mini">الطبقة العلوية: ٢</div><div class="lay">';for(var i=0;i<6;i++)s+='<b></b>';s+='</div><div class="mini">الطبقة السفلى: ٣ صفوف × ٢ = ٦</div></div><div style="font-weight:800"><bdi dir="rtl">٦ + ٢ = ٨</bdi></div>';el.className='lab';el.innerHTML=s};
LAB.addtest=function(el,c){function draw(r,a){var h='<h4>🔬 ابدئي من '+ar(c.start)+' وجرّبي</h4><div class="row">';c.adds.forEach(function(x,i){h+='<button data-i="'+i+'">+ '+ar(x)+'</button>'});h+='</div>';
  if(r!=null)h+='<div style="font-size:1.1rem;font-weight:800"><bdi dir="rtl">'+ar(c.start)+' + '+ar(a)+' = '+ar(r)+'</bdi> '+(r===c.target?'✅ هو '+ar(c.target):'❌ المطلوب '+ar(c.target))+'</div>';
  el.className='lab';el.innerHTML=h;el.querySelectorAll('button').forEach(function(b){b.onclick=function(){var a=c.adds[+b.dataset.i];draw(c.start+a,a)}})}draw()};
LAB.bars=function(el,c){var h='<h4>🔬 قارني أطوال الأجزاء المظلّلة</h4>';c.fr.forEach(function(f,i){h+='<div class="mini" style="text-align:right">'+c.lab[i]+' ('+fmt(ar(f[0])+'/'+ar(f[1]))+')</div><div class="fbar" style="gap:0">';for(var k=0;k<f[1];k++)h+='<i style="cursor:default;border-radius:0" class="'+(k<f[0]?'on':'')+'"></i>';h+='</div>'});el.className='lab';el.innerHTML=h};
LAB.sym=function(el){var L=['H','T','A','F'],h='<h4>🔬 اطوي الحرف وانظري إلى نصفيه</h4><div class="letters4">';L.forEach(function(x){var ok=x!=='F';h+='<div class="c"><div class="pr"><span>'+x+'</span><span>'+x+'</span></div><small>'+(ok?'✅ ينطبق':'❌ لا ينطبق')+'</small></div>'});h+='</div><div class="mini">النصف الأيمن هو انعكاس النصف الأيسر</div>';el.className='lab';el.innerHTML=h};
LAB.machine=function(el){var a=5,h='<h4>🔬 آلة النمط: × ٢ ثم + ١</h4><div class="row" id="mr"><b class="big">'+ar(a)+'</b></div><div class="row"><button id="go">شغّلي الآلة</button><button class="alt" id="rs">من البداية</button></div>';
 el.className='lab';el.innerHTML=h;
 $('#go').onclick=function(){a=a*2+1;if(window.FX)FX.pop();$('#mr').insertAdjacentHTML('beforeend','<span>←</span><b class="big">'+ar(a)+'</b>')};$('#rs').onclick=function(){a=5;$('#mr').innerHTML='<b class="big">'+ar(a)+'</b>'}};
LAB.shadow=function(el){var x=20;function draw(){var sx=x,left=sx>50,len=Math.abs(50-sx)*1.1;
 var sh=len<4?'<ellipse cx="100" cy="102" rx="18" ry="4" fill="#222"/>':(left?'<rect x="'+(100-len-9)+'" y="98" width="'+(len+18)+'" height="7" fill="#222" rx="3"/>':'<rect x="'+(91)+'" y="98" width="'+(len+18)+'" height="7" fill="#222" rx="3"/>');
 var cx=20+sx*1.6;
 el.className='lab';el.innerHTML='<h4>🔬 حرّكي الشمس وشاهدي الظل</h4><svg viewBox="0 0 200 120" width="100%" style="max-height:9rem"><rect x="0" y="105" width="200" height="15" fill="#cfe6b8"/>'+sh+'<rect x="91" y="62" width="18" height="43" fill="#d5d5d5" stroke="#555"/><circle cx="'+cx+'" cy="'+(20+Math.abs(sx-50)*0.1)+'" r="9" fill="#f4d03f" stroke="#c9a400"/></svg><input type="range" min="0" max="100" value="'+x+'" id="rg" style="width:90%"><div class="mini">الظل دائمًا في الجهة المعاكسة للشمس</div>';
 $('#rg').oninput=function(){x=+this.value;draw()}}draw()};

/* ---------- لعب المجموعات: المعلمة على البروجكتر، وكل بنت تدخل بالكود واسمها ---------- */
var TEAMS=SCI?[['مجموعة الشمس','☀️','#e39a1c'],['مجموعة القمر','🌙','#6f7fc9'],['مجموعة النجوم','⭐','#c98a00','star'],['مجموعة الكواكب','🪐','#b0649b'],['مجموعة المجرّة','🌌','#3f6fb5']]
 :[['فريق الورد','🌹','#e8798f','rose'],['فريق النجوم','⭐','#d99a1f','star'],['فريق الغيوم','☁️','#4f9fd6','cloud'],['فريق الفراشات','🦋','#8b66c9','butterfly'],['فريق الفراولة','🍓','#d9534f','strawberry']];
var LOCAL=/[?&]local=1/.test(location.search),NET=null,H=null,C=null,PID='moy4'+CFG.sub;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function loadPeer(cb,err){if(LOCAL||window.Peer)return cb();var s=document.createElement('script');s.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';s.onload=cb;s.onerror=function(){err('تعذّر الاتصال بخدمة الربط. تأكدي من الإنترنت ثم أعيدي.')};document.head.appendChild(s)}
function netClose(){if(NET){try{NET.close()}catch(e){}}NET=null;H=null;C=null}
/* قناة المعلمة */
function netHost(code,onMsg,onOpen,onErr){
 if(LOCAL){var ch=new BroadcastChannel(PID+code);ch.onmessage=function(e){var m=e.data;if(m.to==='host')onMsg(m.from,m.d)};setTimeout(onOpen,0);
  return{send:function(id,d){ch.postMessage({to:id,d:d})},all:function(d){ch.postMessage({to:'*',d:d})},close:function(){ch.close()}}}
 var peer=new Peer(PID+code),cs={};
 peer.on('open',onOpen);peer.on('error',function(e){onErr(e.type)});
 peer.on('connection',function(c){cs[c.peer]=c;c.on('data',function(d){onMsg(c.peer,d)});c.on('close',function(){delete cs[c.peer]})});
 return{send:function(id,d){try{cs[id]&&cs[id].send(d)}catch(e){}},all:function(d){for(var k in cs)try{cs[k].send(d)}catch(e){}},close:function(){peer.destroy()}}}
/* قناة الطالبة */
function netJoin(code,onMsg,onOpen,onErr){
 if(LOCAL){var id='p'+Math.random().toString(36).slice(2,8),ch=new BroadcastChannel(PID+code);ch.onmessage=function(e){var m=e.data;if(m.to===id||m.to==='*')onMsg(m.d)};setTimeout(onOpen,0);
  return{send:function(d){ch.postMessage({to:'host',from:id,d:d})},close:function(){ch.close()}}}
 var peer=new Peer(),c=null;
 peer.on('error',function(e){onErr(e.type)});
 peer.on('open',function(){c=peer.connect(PID+code,{reliable:true});c.on('open',onOpen);c.on('data',onMsg);c.on('close',function(){onErr('closed')})});
 return{send:function(d){try{c&&c.open&&c.send(d)}catch(e){}},close:function(){peer.destroy()}}}

function teamHome(){netClose();setGreen(true);
 app.innerHTML='<button class="back" id="bk">→ الرئيسية</button><div class="head"><h1>🏔️ لعب المجموعات</h1><div class="sub">المعلمة تفتح اللوحة على البروجكتر، وكل بنت تدخل من جهازها</div></div>'+
 '<div class="games"><div class="g yarn paper" id="t"><div class="ic">👩‍🏫</div><h2>أنا المعلمة: أفتح اللوحة</h2><div class="what">يظهر كود من ٤ أرقام'+(SCI?'، وأختار مجال اليوم':'')+'، وتتوزّع البنات على المجموعات.</div></div>'+
 '<div class="g yarn paper" id="j"><div class="ic">'+TEAMS.map(function(t){return t[1]}).join('')+'</div><h2>أنا طالبة: أدخل بالكود</h2><div class="what">أكتب الكود واسمي، وأعرف مجموعتي.</div></div></div>'+
 '<div class="note">💡 كل الأجهزة تحتاج إلى إنترنت.</div>';
 $('#bk').onclick=home;$('#t').onclick=hostStart;$('#j').onclick=joinScreen}

/* ===== المعلمة ===== */
function goFull(){try{var d=document;if(!(d.fullscreenElement||d.webkitFullscreenElement)){var f=de.requestFullscreen||de.webkitRequestFullscreen;f&&f.call(de)}}catch(e){}}
function hostStart(){goFull();
 app.innerHTML='<div class="note">جارٍ تجهيز الغرفة… 🧶</div>';
 loadPeer(function(){var code=String(Math.floor(1000+Math.random()*9000));
  H={code:code,P:{},order:[],nT:4,dom:SCI?'':'-',n:10,phase:'lobby',qs:[],qi:0,ans:{},sc:[0,0,0,0,0],gain:null};
  NET=netHost(code,hostMsg,hostDraw,function(t){if(t==='unavailable-id'){netClose();hostStart()}else{app.innerHTML='<div class="note">تعذّر فتح الغرفة ('+esc(t)+'). تأكدي من الإنترنت. <button class="btn sm" id="rt">أعيدي</button></div>';$('#rt').onclick=hostStart}})},
 function(m){app.innerHTML='<div class="note">'+m+' <button class="btn sm" id="rt">أعيدي</button></div>';$('#rt').onclick=hostStart})}
function members(t){return H.order.filter(function(id){return H.P[id].team===t})}
function assign(){H.order.forEach(function(id,i){H.P[id].team=i%H.nT})}
function tellLobby(id){NET.send(id,{t:'lobby',team:H.P[id].team,dom:H.dom})}
function hostMsg(id,m){if(!H||!m)return;
 if(m.t==='join'){if(!H.P[id]){if(H.order.length>=40){NET.send(id,{t:'full'});return}
   var cnt=[];for(var t=0;t<H.nT;t++)cnt.push(members(t).length);var tm=cnt.indexOf(Math.min.apply(null,cnt));
   H.P[id]={name:String(m.name||'').slice(0,20),team:tm};H.order.push(id);if(window.FX)FX.pop()}
  if(H.phase==='lobby'){tellLobby(id);hostDraw()}else{tellLobby(id);if(H.phase==='q')NET.send(id,qMsg());hostCount()}}
 else if(m.t==='ans'&&H.phase==='q'&&m.qi===H.qi&&H.P[id]&&!H.ans[id]){H.ans[id]={i:m.i,ms:Date.now()-H.t0};hostCount()}}
function hostCount(){var el=$('#hc');if(el)el.innerHTML='أجابت '+ar(Object.keys(H.ans).length)+' من '+ar(H.order.length)}
function qMsg(){return{t:'q',qi:H.qi,n:H.qs.length,id:H.qs[H.qi].id,dom:H.dom}}
function mtBoard(){var mx=Math.max(1,H.qs.length*15),h='<div class="mtn mtn-h"><img class="mt-bg" src="'+B+'img/w_mountain.webp" alt="">';
 for(var t=0;t<H.nT;t++){var p=pt(H.sc[t]/mx);h+='<div class="mt-tm" style="left:'+(p[0]+(t-(H.nT-1)/2)*5)+'%;top:'+p[1]+'%;background:'+TEAMS[t][2]+'">'+TEAMS[t][1]+'</div>'}
 return h+'</div>'}
function scBoard(){var h='<div class="scb">';for(var t=0;t<H.nT;t++){var g=H.gain?H.gain[t]:null;h+='<div class="t" style="background:'+TEAMS[t][2]+'">'+TEAMS[t][1]+' '+TEAMS[t][0]+'<b>'+ar(H.sc[t])+'</b>'+(g?'<small>أصابت '+ar(g.ok)+' من '+ar(g.n)+' · +'+ar(g.pts)+'</small>':'')+'</div>'}return h+'</div>'}
/* لوحة المعلمة تُضبط لتظهر كاملة في شاشة واحدة بلا تمرير */
function hfit(){if(window.innerWidth<1000)return;document.querySelectorAll('.hfit').forEach(function(f){var p=f.parentNode,cs=getComputedStyle(p),av=p.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),z=1;f.style.zoom=1;
 if(f.getBoundingClientRect().height<=av+1)return;var lo=.4,hi=1;for(var k=0;k<8;k++){z=(lo+hi)/2;f.style.zoom=z;if(f.getBoundingClientRect().height<=av)lo=z;else hi=z}f.style.zoom=lo})}
window.addEventListener('resize',function(){if(H&&$('.hgrid'))hfit()});
function hostDraw(){if(!H)return;var h='<button class="back" id="bk">→ إنهاء الغرفة</button>';
 if(H.phase==='lobby'){
  h+='<div class="yarn paper qbox"><div class="mini" style="text-align:center">من «أنا طالبة» اكتبن هذا الكود ثم الاسم</div><div class="mcode">'+H.code+'</div>';
  if(SCI)h+='<div class="hrow"><b>مجال اليوم:</b> '+DOMS.map(function(d){return '<button class="chip dm'+(H.dom===d[0]?' on':'')+'" data-d="'+d[0]+'">'+d[2]+' '+d[1]+' ('+ar(pool(d[0]).length)+')</button>'}).join('')+'<button class="chip dm'+(H.dom==='t1'?' on':'')+'" data-d="t1">📄 المعياري الأول ('+ar(pool('t1').length)+')</button></div>';
  h+='<div class="hrow"><b>عدد المجموعات:</b> '+[2,3,4,5].map(function(k){return '<button class="chip nt'+(H.nT===k?' on':'')+'" data-k="'+k+'">'+ar(k)+'</button>'}).join('')+'</div>'+
  '<div class="hrow"><b>عدد الأسئلة:</b> '+[5,10,15,20,999].map(function(k){return '<button class="chip nq'+(H.n===k?' on':'')+'" data-k="'+k+'">'+(k===999?'كل أسئلة المجال':ar(k))+'</button>'}).join('')+'</div>'+
  '<div class="mtm">';for(var t=0;t<H.nT;t++)h+='<div class="t" style="background:'+TEAMS[t][2]+'">'+TEAMS[t][1]+' '+TEAMS[t][0]+'<small>'+(members(t).map(function(id){return esc(H.P[id].name)}).join(' · ')||'…')+'</small></div>';
  h+='</div><div class="mini" style="text-align:center">عدد الطالبات: '+ar(H.order.length)+'</div><div class="nav"><button class="btn g2" id="go">ابدئي اللعب ←</button></div><div class="mini" id="hm" style="text-align:center"></div></div>'}
 else if(H.phase==='q'||H.phase==='reveal'){var q=H.qs[H.qi],rv=H.phase==='reveal';
  var nb='<div class="nav"><button class="btn g2 big2" id="nx">'+(rv?(H.qi<H.qs.length-1?'السؤال التالي ←':'النتيجة 🏆'):'اكشفي الإجابة')+'</button></div>';
  h+='<div class="hgrid"><div class="hcol"><div class="hfit">'+mtBoard()+scBoard()+(rv?'':'<div class="hcnt" id="hc"></div>')+nb+'</div></div><div class="qbox yarn paper"><div class="hfit"><div class="qno">سؤال '+ar(H.qi+1)+' من '+ar(H.qs.length)+' · '+domName()+'</div>'+qsrc(q)+qbody(q)+'<div id="os">';
  q.o.forEach(function(o,i){h+='<div class="mopt show'+(rv?(i===q.a?' good':' dim'):'')+'"><span class="lt">'+LET[i]+'</span><span>'+opt(o)+'</span></div>'});
  h+='</div>'+(rv?'<div class="mfb right"><div><span class="lbl">لماذا هذا هو الصحيح؟</span> '+fmt(q.why)+'</div></div>':'')+'</div></div></div>'}
 else{var mx=Math.max.apply(null,H.sc.slice(0,H.nT)),win=[];for(var t2=0;t2<H.nT;t2++)if(H.sc[t2]===mx)win.push(t2);
  h+='<div class="yarn paper qbox" style="text-align:center"><img class="fin-tro" src="'+B+'img/trophy.webp" alt=""><h2>🏆 '+win.map(function(t){return TEAMS[t][1]+' '+TEAMS[t][0]}).join(' و')+'</h2><div>وصلت إلى القمة أولًا، وكل المجموعات اجتهدت 🌷</div>'+scBoard()+
  '<div class="nav"><button class="btn" id="cb">🎖️ شهادة المجموعة</button><button class="btn g2" id="ag">لعبة جديدة (نفس البنات)</button></div></div>';H.win=win}
 app.innerHTML=h;$('#bk').onclick=function(){NET.all({t:'bye'});teamHome()};hfit();app.querySelectorAll('.hgrid img').forEach(function(im){if(!im.complete)im.onload=hfit});
 if(H.phase==='lobby'){
  document.querySelectorAll('.dm').forEach(function(b){b.onclick=function(){H.dom=b.dataset.d;DOM=H.dom;H.order.forEach(tellLobby);hostDraw()}});
  document.querySelectorAll('.nt').forEach(function(b){b.onclick=function(){H.nT=+b.dataset.k;assign();H.order.forEach(tellLobby);hostDraw()}});
  document.querySelectorAll('.nq').forEach(function(b){b.onclick=function(){H.n=+b.dataset.k;hostDraw()}});
  $('#go').onclick=function(){if(SCI&&!H.dom){$('#hm').textContent='اختاري مجال اليوم أولًا 🌷';return}if(!H.order.length){$('#hm').textContent='ننتظر دخول أول طالبة بالكود… 🧶';return}hostGo()}}
 else if(H.phase==='q'){hostCount();$('#nx').onclick=hostReveal}
 else if(H.phase==='reveal'){$('#nx').onclick=function(){if(H.qi<H.qs.length-1){H.qi++;hostAsk()}else hostEnd()}}
 else{$('#cb').onclick=function(){cert(domName(),TEAMS[H.win[0]][0])};$('#ag').onclick=function(){H.phase='lobby';H.sc=[0,0,0,0,0];H.gain=null;H.order.forEach(tellLobby);hostDraw()}}}
function hostGo(){DOM=SCI?H.dom:'';var L=pool(DOM).slice();for(var i=L.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=L[i];L[i]=L[j];L[j]=x}
 H.qs=L.slice(0,Math.min(H.n,L.length));H.qi=0;H.sc=[0,0,0,0,0];hostAsk()}
function hostAsk(){H.phase='q';H.ans={};H.gain=null;H.t0=Date.now();NET.all(qMsg());hostDraw()}
function hostReveal(){var q=H.qs[H.qi];H.gain=[];
 for(var t=0;t<H.nT;t++){var M=members(t),sum=0,ok=0;M.forEach(function(id){var a=H.ans[id];if(a&&a.i===q.a){ok++;sum+=10+Math.max(0,5-Math.floor(a.ms/6000))}});
  var pts=M.length?Math.round(sum/M.length):0;H.sc[t]+=pts;H.gain.push({ok:ok,n:M.length,pts:pts})}
 H.phase='reveal';H.order.forEach(function(id){var a=H.ans[id],t=H.P[id].team;NET.send(id,{t:'rev',qi:H.qi,a:q.a,mine:a?a.i:-1,sc:H.sc[t],pts:H.gain[t].pts})});
 if(window.FX)FX.ding();hostDraw()}
function hostEnd(){H.phase='end';var mx=Math.max.apply(null,H.sc.slice(0,H.nT));H.order.forEach(function(id){var t=H.P[id].team;NET.send(id,{t:'end',sc:H.sc[t],win:H.sc[t]===mx})});
 if(window.FX)FX.win();hostDraw();var w=TEAMS[H.sc.indexOf(mx)];playVoice(w[3]?['g_win_'+w[3]]:[])}

/* ===== الطالبة ===== */
function joinScreen(){
 app.innerHTML='<button class="back" id="bk">→ رجوع</button><div class="yarn paper qbox"><h2 style="text-align:center">ندخل بالكود</h2><input class="jin" id="ci" inputmode="numeric" maxlength="4" placeholder="0000" dir="ltr"><input class="jin nm" id="nm" maxlength="20" placeholder="اكتبي اسمكِ"><div class="nav"><button class="btn g2" id="jn">دخول ←</button></div><div class="mini" id="jm" style="text-align:center"></div></div>';
 $('#bk').onclick=teamHome;
 $('#jn').onclick=function(){var code=$('#ci').value.replace(/[٠-٩]/g,function(d){return AD.indexOf(d)}).trim(),name=$('#nm').value.trim();
  if(!/^\d{4}$/.test(code)){$('#jm').textContent='اكتبي الكود المكوّن من 4 أرقام';return}if(!name){$('#jm').textContent='اكتبي اسمكِ 🌷';return}
  $('#jm').textContent='نتصل… 🧶';C={name:name,team:null,sc:0};
  loadPeer(function(){var to=setTimeout(function(){if(C&&C.team==null&&$('#jm'))$('#jm').textContent='لم نصل إلى الغرفة. تأكدي من الكود ثم أعيدي.'},10000);
   NET=netJoin(code,function(m){clearTimeout(to);cliMsg(m)},function(){NET.send({t:'join',name:name})},function(t){var el=$('#jm')||$('#cst');if(el)el.textContent=t==='peer-unavailable'?'ما وجدنا هذه الغرفة. تأكدي من الكود 🌷':(t==='closed'?'انقطع الاتصال بالمعلمة 🌷':'تعذّر الاتصال ('+t+')')})},
  function(m){$('#jm').textContent=m})}}
function cliHead(){var T=TEAMS[C.team];return '<div class="chead" style="background:'+T[2]+'">'+T[1]+' '+T[0]+' · '+esc(C.name)+'<b>'+ar(C.sc)+' نقطة</b></div>'}
function cliMsg(m){if(!C||!m)return;
 if(m.t==='full'){$('#jm')&&($('#jm').textContent='الغرفة ممتلئة 🌷');return}
 if(m.t==='bye'){netClose();teamHome();return}
 if(m.t==='lobby'){C.team=m.team;C.sc=0;if(m.dom&&m.dom!=='-')DOM=m.dom;var T=TEAMS[C.team];
  app.innerHTML='<div class="head"><div class="bigem">'+T[1]+'</div><h1>'+T[0]+'</h1><div class="sub">أهلًا '+esc(C.name)+'! أنتِ في '+T[0]+'</div></div><div class="note" style="text-align:center">ننتظر أن تبدأ المعلمة اللعب 🧶<br>الجواب جواب المجموعة: اقرئي جيدًا ثم أجيبي، والسرعة تُحسب.</div><div class="mini" id="cst" style="text-align:center"></div>';return}
 if(C.team==null)return;
 if(m.t==='q'){if(m.dom&&m.dom!=='-')DOM=m.dom;var q=null;D.forEach(function(x){if(x.id===m.id)q=x});if(!q)return;C.q=q;C.qi=m.qi;
  var h=cliHead()+'<div class="qbox yarn paper"><div class="qno">سؤال '+ar(m.qi+1)+' من '+ar(m.n)+'</div>'+qbody(q)+'<div id="os">';
  q.o.forEach(function(o,i){h+='<button class="mopt" data-i="'+i+'"><span class="lt">'+LET[i]+'</span><span>'+opt(o)+'</span></button>'});
  app.innerHTML=h+'</div><div id="fb"></div><div class="mini" id="cst" style="text-align:center"></div></div>';window.scrollTo(0,0);
  document.querySelectorAll('.mopt').forEach(function(b){b.onclick=function(){if(C.sent===m.qi)return;C.sent=m.qi;var i=+b.dataset.i;b.classList.add('pick');document.querySelectorAll('.mopt').forEach(function(x){if(x!==b)x.classList.add('dim')});
   NET.send({t:'ans',qi:m.qi,i:i});if(window.FX)FX.pop();$('#fb').innerHTML='<div class="mfb wait">سُجّلت إجابتكِ 🧶 ننتظر باقي البنات…</div>'}});return}
 if(m.t==='rev'&&C.q&&m.qi===C.qi){var q2=C.q;C.sc=m.sc;var ok=m.mine===q2.a,bs=document.querySelectorAll('.mopt');bs.forEach(function(x,i){x.classList.remove('pick');x.classList.toggle('dim',i!==q2.a);if(i===q2.a)x.classList.add('good');if(i===m.mine&&!ok)x.classList.add('bad')});C.sent=m.qi;
  var ch=$('.chead');if(ch)ch.outerHTML=cliHead();
  $('#fb').innerHTML=ok?'<div class="mfb right"><h4>'+praise()+'</h4><div><span class="lbl">لماذا هذا هو الصحيح؟</span> '+fmt(q2.why)+'</div></div>':
   '<div class="mfb wrong">'+(m.mine>=0?wrongHTML(q2,m.mine):'<h4>لم تصل إجابتكِ هذه المرة</h4><div><span class="lbl">✅ الصحيح:</span> '+LET[q2.a]+') '+otxt(q2,q2.a)+'</div><div><span class="lbl">لماذا؟</span> '+fmt(q2.why)+'</div>')+'</div>';
  if(window.FX){if(ok)FX.correct(1);else FX.oops()}
  $('#cst').innerHTML='مجموعتكِ كسبت +'+ar(m.pts)+' في هذا السؤال';return}
 if(m.t==='end'){C.sc=m.sc;var T2=TEAMS[C.team];if(window.FX){if(m.win)FX.win();else FX.ding()}
  app.innerHTML=cliHead()+'<div class="yarn paper qbox" style="text-align:center"><img class="fin-tro" src="'+B+'img/trophy.webp" alt=""><h2>'+(m.win?'🏆 '+T2[0]+' وصلت إلى القمة!':'أحسنتنّ يا '+T2[0]+' 🌷')+'</h2><div>مجموع نقاط مجموعتكِ: <b>'+ar(m.sc)+'</b></div><div class="mini">بتوفيق الله ثم بجهدكنّ 💖</div></div><div class="mini" id="cst" style="text-align:center">ننتظر المعلمة للعبة جديدة…</div>'}}

/* الأرقام إنجليزية (1 2 3) في كل الصفحة: طلب ولية الأمر */
(function(){var M={'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','٫':'.'},R=/[٠-٩٫]/g;
function fix(n){if(n.nodeType===3){if(R.test(n.nodeValue)){R.lastIndex=0;n.nodeValue=n.nodeValue.replace(R,function(c){return M[c]})}R.lastIndex=0}else if(n.nodeType===1){if(n.placeholder&&R.test(n.placeholder)){n.placeholder=n.placeholder.replace(R,function(c){return M[c]})}R.lastIndex=0;for(var c=n.firstChild;c;c=c.nextSibling)fix(c)}}
fix(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
home();
})();
