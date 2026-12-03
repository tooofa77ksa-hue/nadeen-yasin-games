(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var app=$('#app'),D=window.MOY,LET=['أ','ب','ج','د'];
var SEC='math',IDX=0,KEY='moy_gr4_v1',ST={};
try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}
var AD='٠١٢٣٤٥٦٧٨٩';function ar(n){return String(n).replace(/[0-9]/g,function(d){return AD[d]})}
function list(){return D.filter(function(q){return q.sec===SEC})}
/* نص: كسور مرصوصة + معادلات اتجاهها ثابت */
function fmt(s){if(!s)return '';
 s=s.replace(/([٠-٩]+)\/([٠-٩]+)/g,'<span class="fr"><span class="n">$1</span><span class="d">$2</span></span>');
 return s.replace(/[٠-٩(][٠-٩()\s+\-−×÷=<>.،]*[٠-٩)]/g,function(m){return /[+\-−×÷=<>]/.test(m)?'<bdi dir="rtl">'+m+'</bdi>':m})}
function opt(o){return o.indexOf('img:')===0?'<img src="img/'+o.slice(4)+'.webp" alt="">':fmt(o)}
var PRAISE=['ركّزتِ فوصلتِ 🌷','تأنّيتِ فأصبتِ ✨','بتوفيق الله ثم بجهدكِ 💖','قرأتِ جيدًا وأجبتِ بثقة 🌸'];
function praise(){return PRAISE[Math.floor(Math.random()*PRAISE.length)]}
var fsb=$('#fs'),de=document.documentElement;if(fsb&&(de.requestFullscreen||de.webkitRequestFullscreen)){fsb.style.display='block';fsb.onclick=function(){var d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{(de.requestFullscreen||de.webkitRequestFullscreen).call(de)}}}
var snd=$('#snd');if(window.FX&&FX.isMuted&&FX.isMuted())snd.textContent='🔇';snd.onclick=function(){var m=FX.toggle();snd.textContent=m?'🔇':'🔊'};

/* ---------- الرئيسية ---------- */
function home(){
 var cm=D.filter(function(q){return q.sec==='math'}).length,cs=D.filter(function(q){return q.sec==='sci'}).length;
 app.innerHTML='<div class="head"><img class="logo" src="img/trophy.webp" alt=""><h1>قمة الصوف 🧶</h1><div class="sub">تدريب على الاختبار المعياري الأول · الصف الرابع</div></div>'+
 '<div class="games">'+
 '<div class="g yarn paper" id="g1"><div class="ic">🧵📘</div><h2>🧶 تدريب فردي</h2><div class="what"><b>ألعبين وحدكِ.</b> '+ar(cm)+' سؤالًا في الرياضيات و'+ar(cs)+' في العلوم. إذا أخطأتِ نشرح لكِ <b>لماذا</b> اختيارك غلط، ولماذا الجواب الصحيح صحيح، ونجرّب معًا بالحركة.</div><span class="tag">جاهز</span></div>'+
 '<div class="g yarn paper" id="g2" style="animation-delay:.1s"><div class="ic">🌹⭐☁️🦋</div><h2>🏔️ سباق الفرق على القمة</h2><div class="what"><b>للمعلمة والبنات.</b> تفتح المعلمة اللوحة على البروجكتر ويظهر كود، وكل بنت تدخل باسمها، وفرق من ٤ أو ٥ بنات تتسلّق فراشاتها جبل الصوف.</div><span class="tag">قريبًا</span></div>'+
 '</div><div class="note">🌷 لا درجات ولا ترتيب بين الطالبات، والخطأ عندنا «غرزة نعيدها». الأسئلة من اختبار اليوم بعد انتهاء وقته.</div>';
 $('#g1').onclick=function(){if(window.FX)FX.pop();solo()};}

/* ---------- التدريب الفردي ---------- */
function solo(){
 var L=list();
 app.innerHTML='<button class="back" id="bk">→ الرئيسية</button><div class="mtabs"><button class="mtab'+(SEC==='math'?' on':'')+'" data-s="math">➕ الرياضيات</button><button class="mtab'+(SEC==='sci'?' on':'')+'" data-s="sci">🔬 العلوم</button></div><div id="mt" class="mtn"></div><div class="qgrid" id="qg"></div><div id="qv"></div>';
 $('#bk').onclick=home;document.querySelectorAll('.mtab').forEach(function(b){b.onclick=function(){SEC=b.dataset.s;IDX=0;solo()}});
 mountain();grid();show()}
function grid(){var h='';list().forEach(function(q,i){var s=ST[q.id],c=s?(s.solved&&s.first?'ok':'re'):'';h+='<button class="'+(i===IDX?'cur ':'')+c+'" data-i="'+i+'">'+ar(i+1)+'</button>'});$('#qg').innerHTML=h;
 document.querySelectorAll('#qg button').forEach(function(b){b.onclick=function(){IDX=+b.dataset.i;grid();show()}})}
function show(){
 var L=list(),q=L[IDX],tried={};
 var h='<div class="qbox yarn paper"><div class="qno">سؤال '+ar(IDX+1)+' من '+ar(L.length)+'</div>'+
  (q.q?'<div class="qtext">'+fmt(q.q)+'</div>':'<div class="qtext">اقرئي السؤال من الصورة:</div>')+
  (q.tbl?'<div>'+fmt(q.tbl)+'</div>':'')+(q.img?'<img class="qimg" src="img/'+q.img+'.webp" alt="">':'')+
  '<div id="os">';
 q.o.forEach(function(o,i){h+='<button class="mopt" data-i="'+i+'"><span class="lt">'+LET[i]+'</span><span>'+opt(o)+'</span></button>'});
 h+='</div><div id="fb"></div><div id="lab"></div><div class="nav"><button class="btn sm" id="pv">→ السابق</button><button class="btn sm g2" id="nx">التالي ←</button></div></div>';
 $('#qv').innerHTML=h;
 $('#pv').onclick=function(){if(IDX>0){IDX--;grid();show()}};$('#nx').onclick=function(){if(IDX<L.length-1){IDX++;grid();show()}else{if(window.FX)FX.win();$('#fb').innerHTML='<div class="mfb right"><h4>🏆 وصلتِ إلى القمة!</h4>أنهيتِ قسم '+(SEC==='math'?'الرياضيات':'العلوم')+'. بتوفيق الله ثم بجهدكِ.</div>'}};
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
   $('#fb').innerHTML='<div class="mfb wrong"><h4>اخترتِ: <bdi>'+opt(q.o[i]).replace(/<img[^>]*>/,'(الشكل '+LET[i]+')')+'</bdi></h4>'+
    '<div>'+fmt(q.w[i])+'</div><div class="ask"><span class="lbl">🤔 اسألي نفسكِ:</span> '+fmt(q.ask)+'</div>'+
    '<div><span class="lbl">✅ الصحيح:</span> '+LET[q.a]+') '+opt(q.o[q.a]).replace(/<img[^>]*>/,'(الشكل '+LET[q.a]+')')+'</div><div><span class="lbl">لماذا؟</span> '+fmt(q.why)+'</div>'+
    '<div class="mini">الآن اختاري الإجابة الصحيحة بنفسكِ 👆</div></div>';
   if(q.lab&&LAB[q.lab.t])LAB[q.lab.t]($('#lab'),q.lab)}
  window.scrollTo&&setTimeout(function(){var f=$('#fb');f&&f.scrollIntoView&&f.scrollIntoView({behavior:'smooth',block:'nearest'})},50)}});
}


/* ---------- جبل الصوف: الفراشة تتسلّق مع كل حل ---------- */
var PATH=[[74,84],[60,82],[45,82],[30,81],[25,74],[32,68],[48,65],[63,64],[68,58],[62,52],[48,52],[38,48],[37,42],[45,39],[55,37],[60,33],[57,26],[52,22],[50,19],[50,12]];
function pt(f){var n=PATH.length-1,t=Math.max(0,Math.min(1,f))*n,i=Math.min(n-1,Math.floor(t)),r=t-i;return[PATH[i][0]+(PATH[i+1][0]-PATH[i][0])*r,PATH[i][1]+(PATH[i+1][1]-PATH[i][1])*r]}
function solvedCount(){return list().filter(function(q){return ST[q.id]&&ST[q.id].solved}).length}
function mountain(){var el=$('#mt');if(!el)return;var n=list().length;
 el.innerHTML='<img class="mt-bg" src="img/w_mountain.webp" alt=""><img class="mt-fly" id="fly" src="../timss/img/butterfly.webp" alt=""><img class="mt-yarn" id="yarn" src="img/w_yarn.webp" alt=""><div class="mt-cnt" id="mcnt"></div>';
 place(true);flap(900)}
var FL=null,FO=true,FSRC=['../timss/img/butterfly.webp','img/w_fly2.webp'];(function(){FSRC.forEach(function(s){var i=new Image();i.src=s})})();
function flap(ms){if(FL)clearInterval(FL);FL=setInterval(function(){var f=$('#fly');if(!f){clearInterval(FL);return}FO=!FO;f.src=FSRC[FO?0:1]},ms)}
function place(first){var el=$('#fly');if(!el)return;var n=list().length,s=solvedCount(),p=pt(s/n);el.style.left=p[0]+'%';el.style.top=p[1]+'%';
 var y=$('#yarn');if(y){var q=pt(Math.max(0,s-1)/n);y.style.left=q[0]+'%';y.style.top=(q[1]+4)+'%';if(!first){y.classList.remove('roll');void y.offsetWidth;y.classList.add('roll')}}
 var c=$('#mcnt');if(c)c.innerHTML='🧶 '+ar(s)+' / '+ar(n)}
function climb(){var el=$('#fly');if(el){el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')}flap(140);setTimeout(function(){flap(900)},1100);place(false);
 if(solvedCount()===list().length)setTimeout(finish,900)}
function finish(){if(window.FX)FX.bravo();
 var sec=SEC==='math'?'الرياضيات':'العلوم';
 var o=document.createElement('div');o.className='fin';o.innerHTML='<div class="fin-in"><img class="fin-tro" src="../timss/img/trophy.webp" alt=""><h2>🏆 وصلتِ إلى القمة!</h2><div>أنهيتِ كل أسئلة '+sec+'.</div><div class="mini">بتوفيق الله ثم بجهدكِ 💖</div><button class="btn" id="cb">🎖️ شهادتي</button> <button class="btn p2" id="cx">إغلاق</button></div>';
 document.body.appendChild(o);playVoice(['g_praise3']);
 $('#cx').onclick=function(){o.remove()};$('#cb').onclick=function(){o.remove();cert(sec)}}
function cert(sec){var o=document.createElement('div');o.className='fin';
 o.innerHTML='<div class="cert"><img class="cert-bg" src="img/w_frame.webp" alt=""><div class="cert-tx"><img class="cert-rb" src="img/w_ribbon.webp" alt=""><div class="cert-h">شهادة بطلة</div><div>تُمنح هذه الشهادة إلى</div><input id="cn" class="cert-in" placeholder="اكتبي اسمكِ هنا" maxlength="30"><div>لإتمامها تدريب '+sec+'<br>في الاختبار المعياري الأول</div><img class="cert-md" src="img/w_medal.webp" alt=""><div class="cert-m">ركّزتِ فوصلتِ · بتوفيق الله ثم بجهدكِ</div><div class="cert-f">إعداد: عواطف الجهني · جهد شخصي لوجه الله</div></div></div><div class="fin-btns"><button class="btn" id="pr">🖨️ طباعة</button> <button class="btn p2" id="cx2">إغلاق</button></div>';
 document.body.appendChild(o);$('#cx2').onclick=function(){o.remove()};$('#pr').onclick=function(){window.print()}}

/* ---------- صوت سارة (يشتغل إذا وُجدت الملفات) ---------- */
var CUR=null;
function playVoice(list){if(window.FX&&FX.isMuted&&FX.isMuted())return;var i=0;if(CUR){try{CUR.pause()}catch(e){}}
 (function next(){if(i>=list.length)return;var a=new Audio('voice/mp3/'+list[i++]+'.mp3');CUR=a;a.onended=next;a.onerror=function(){};var p=a.play();if(p&&p.catch)p.catch(function(){})})()}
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

/* ---------- سباق الفرق (شكل أول) ---------- */
var TEAMS=[['فريق الورد','🌹','#e8798f'],['فريق النجوم','⭐','#d99a1f'],['فريق الغيوم','☁️','#4f9fd6'],['فريق الفراشات','🦋','#8b66c9']];
function teamHome(){
 app.innerHTML='<button class="back" id="bk">→ الرئيسية</button><div class="head"><h1>🏔️ سباق الفرق</h1><div class="sub">هذا شكل أول للعرض فقط، والاتصال بين الأجهزة يأتي في الخطوة التالية</div></div>'+
 '<div class="games"><div class="g yarn paper" id="t"><h2>أنا المعلمة: افتحي اللوحة</h2><div class="what">تظهر على البروجكتر جبال الصوف وكود الغرفة.</div></div>'+
 '<div class="g yarn paper" id="j"><h2>أنا طالبة: أدخل بالكود</h2><div class="what">أكتب الكود واسمي وأختار فريقي.</div></div></div>';
 $('#bk').onclick=home;$('#t').onclick=board;$('#j').onclick=join}
function board(){
 app.innerHTML='<button class="back" id="bk">→ رجوع</button><div class="yarn paper qbox"><div class="mini" style="text-align:center">أدخلن على الجهاز الكود، ثم اكتبن الاسم</div><div class="mcode">٤٧٢٩</div>'+
 '<div class="mtm">'+TEAMS.map(function(t,i){return '<div class="t" style="background:'+t[2]+'">'+t[1]+' '+t[0]+'<small>'+['اسم ١ · اسم ٢ · اسم ٣ · اسم ٤ · اسم ٥','اسم ١ · اسم ٢ · اسم ٣ · اسم ٤','اسم ١ · اسم ٢ · اسم ٣ · اسم ٤ · اسم ٥','اسم ١ · اسم ٢ · اسم ٣ · اسم ٤'][i]+'</small></div>'}).join('')+'</div>'+
 '<div style="font-weight:800;margin:.3rem 0">جبل الصوف 🏔️ (ارتفاع كل فراشة = إجابات فريقها الصحيحة)</div>'+
 TEAMS.map(function(t,i){var w=[62,48,70,35][i];return '<div>'+t[1]+' '+t[0]+'<div class="mt"><i style="width:'+w+'%;background:'+t[2]+'"></i></div></div>'}).join('')+
 '<div class="pv">⚠️ هذا مجرد رسم للشكل. هنا تظهر أسماء البنات اللواتي دخلن بالكود.</div></div>';
 $('#bk').onclick=teamHome}
function join(){
 app.innerHTML='<button class="back" id="bk">→ رجوع</button><div class="yarn paper qbox"><h2>ندخل بالكود</h2><input class="codein" inputmode="numeric" maxlength="4" placeholder="٠٠٠٠" style="width:100%;font:800 2rem \'B\';text-align:center;border-radius:1rem;border:.15rem solid var(--pink);margin:.3rem 0"><input placeholder="اكتبي اسمكِ" style="width:100%;font:800 1.2rem \'B\';text-align:center;border-radius:1rem;border:.15rem solid var(--pink);margin:.3rem 0;padding:.3rem"><div class="mini">اختاري فريقكِ:</div><div class="mtm">'+
 TEAMS.map(function(t){return '<div class="t" style="background:'+t[2]+'">'+t[1]+'<small>'+t[0]+'</small></div>'}).join('')+'</div><div class="pv">⚠️ شكل أول للعرض فقط. لا يُحفظ اسم أي طالبة.</div></div>';
 $('#bk').onclick=teamHome}

/* الأرقام إنجليزية (1 2 3) في كل الصفحة: طلب ولية الأمر */
(function(){var M={'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','٫':'.'},R=/[٠-٩٫]/g;
function fix(n){if(n.nodeType===3){if(R.test(n.nodeValue)){R.lastIndex=0;n.nodeValue=n.nodeValue.replace(R,function(c){return M[c]})}R.lastIndex=0}else if(n.nodeType===1){if(n.placeholder&&R.test(n.placeholder)){n.placeholder=n.placeholder.replace(R,function(c){return M[c]})}R.lastIndex=0;for(var c=n.firstChild;c;c=c.nextSibling)fix(c)}}
fix(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)})}).observe(document.body,{childList:true,subtree:true,characterData:true})})();
home();
})();
