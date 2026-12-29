# دليل المعلمة: ملف PDF واحد فيه رابط الموقع وروابط الملفات وشرح كل واحد (مع رمز QR لكل رابط).
import qrcode,io,base64,os,subprocess,json
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); BASE='https://tooofa77ksa-hue.github.io/nadeen-yasin-games/'
def qr(u):
    im=qrcode.make(u,box_size=6,border=1); b=io.BytesIO(); im.save(b,'PNG'); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
f=lambda w:base64.b64encode(open(f'{ROOT}/moyari/baloo-{w}.ttf','rb').read()).decode()
def card(color,icon,title,desc,url,n=None):
    u=BASE+url
    return f'''<a class="c" href="{u}" style="--c:{color}"><img src="{qr(u)}"><div><div class="t">{icon} {title}</div><div class="d">{desc}</div><div class="u">{u}</div></div></a>'''
P='#3566c4';B='#2c7f49';E='#a8650f';R='#a6244f'
html=f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:B;font-weight:700;src:url(data:font/ttf;base64,{f(700)})}}@font-face{{font-family:B;font-weight:800;src:url(data:font/ttf;base64,{f(800)})}}
@page{{size:A4;margin:11mm}}*{{box-sizing:border-box}}body{{font-family:B;font-weight:700;margin:0;color:#222;font-size:11pt;line-height:1.5}}
.hd{{border:1.2mm solid {R};border-radius:6mm;padding:5mm 7mm;text-align:center;margin-bottom:4mm}}.hd h1{{margin:0;font-size:23pt;color:#5c0f2e}}.hd div{{color:{R};font-size:12.5pt}}.hd b{{font-size:15pt;color:#5c0f2e}}
h2{{font-size:14pt;color:#fff;background:{R};border-radius:3mm;padding:1mm 5mm;margin:4mm 0 2.5mm}}
.c{{display:flex;gap:4mm;align-items:center;border:.6mm solid var(--c);border-radius:4mm;padding:2.5mm 4mm;margin-bottom:2.5mm;text-decoration:none;color:#222;break-inside:avoid}}.c img{{width:21mm;height:21mm;flex:0 0 auto}}
.t{{font-size:13pt;font-weight:800;color:var(--c)}}.d{{font-size:10.5pt}}.u{{font-size:7.5pt;color:#666;direction:ltr;text-align:right;font-family:monospace}}
ol{{margin:1mm 0;padding-inline-start:6mm}}li{{margin-bottom:.8mm}}.bx{{border:.5mm dashed #999;border-radius:4mm;padding:2.5mm 5mm;margin-bottom:2.5mm;break-inside:avoid}}.bx b{{color:#5c0f2e}}
.two{{display:grid;grid-template-columns:1fr 1fr;gap:0 3mm}}.ft{{text-align:center;font-size:9.5pt;color:#555;margin-top:3mm;break-inside:avoid}}.ft b{{display:block;font-size:13pt;font-weight:800;color:#5c0f2e}}.pb{{page-break-before:always}}
</style></head><body>
<div class="hd"><h1>دليل ملفات وموقع «المعياري علوم»</h1><div>النماذج التدريبية TIMSS 2027 · علوم الصف الرابع الابتدائي</div><div>معلمة المادة: <b>حنان العمري</b></div></div>
<div class="bx">في هذه الورقة <b>كل الروابط</b>: موقع اللعب، وملفات الأسئلة للطباعة. اضغطي على أي بطاقة لفتحها، أو صوّري الرمز المربّع بكاميرا الجوال. الأسئلة في الملفات <b>مقصوصة من ملف الوزارة كما هي</b> (النص والصور والإجابات)، ومرتبة في ثلاثة مجالات: الفيزياء، والأحياء، وعلم الأرض.</div>
<h2>أولًا: موقع اللعب (على البروجكتر أو الأجهزة)</h2>
{card(R,'🧶','موقع المعياري علوم','لعب فردي ولعب مجموعات، في 3 أقسام: الفيزياء (35 سؤال اختيار)، الأحياء (42)، علم الأرض (17)، ومعها قسم مستقل لأسئلة الاختبار المعياري الأول (25).','moyari-sci/')}
<div class="two"><div class="bx"><b>اللعب الفردي:</b><ol><li>نضغط «لعب فردي».</li><li>نختار مجال اليوم.</li><li>تجيب الطالبة، وإذا أخطأت يظهر لها لماذا اختيارها غلط وما الصحيح، ثم تعيد الإجابة بنفسها.</li><li>بلا وقت، وفي النهاية كأس وشهادة تُطبع.</li></ol></div>
<div class="bx"><b>لعب المجموعات:</b><ol><li>المعلمة: «لعب مجموعات» ثم «أنا المعلمة»، فيظهر كود من 4 أرقام.</li><li>تختار مجال اليوم وعدد المجموعات وعدد الأسئلة.</li><li>كل طالبة من جهازها: «لعب مجموعات» ثم «أنا طالبة»، وتكتب الكود واسمها.</li><li>المعلمة: «ابدئي اللعب»، وبعد كل سؤال «اكشفي الإجابة» ثم «السؤال التالي».</li></ol></div></div>
<div class="bx">في لعب المجموعات: تتوزّع البنات تلقائيًا على المجموعات، والسرعة تُحسب، ولا يُعرض اسم من أخطأت (يظهر عدد من أصبن في كل مجموعة فقط). كل الأجهزة تحتاج إلى إنترنت.</div>
<h2>ثانيًا: ملف كل مجال (للطباعة أو العرض)</h2>
{card(P,'⚡','الفيزياء — بالإجابات','40 سؤالًا (اختيار ومقالي) مع الإجابة بالأحمر كما في ملف الإجابات. 8 صفحات.','docs/moyari/sci_phys_answers.pdf')}
{card(P,'⚡','الفيزياء — بلا إجابات','نفس الأسئلة الـ40 بلا إجابات، للطالبات. 8 صفحات.','docs/moyari/sci_phys_questions.pdf')}
<div class="pb"></div>
{card(B,'🌱','الأحياء — بالإجابات','52 سؤالًا (اختيار ومقالي) مع الإجابة بالأحمر. 10 صفحات.','docs/moyari/sci_bio_answers.pdf')}
{card(B,'🌱','الأحياء — بلا إجابات','نفس الأسئلة الـ52 بلا إجابات، للطالبات. 10 صفحات.','docs/moyari/sci_bio_questions.pdf')}
{card(E,'🌍','علم الأرض — بالإجابات','22 سؤالًا (اختيار ومقالي) مع الإجابة بالأحمر. 5 صفحات.','docs/moyari/sci_earth_answers.pdf')}
{card(E,'🌍','علم الأرض — بلا إجابات','نفس الأسئلة الـ22 بلا إجابات، للطالبات. 5 صفحات.','docs/moyari/sci_earth_questions.pdf')}
<h2>ثالثًا: الملف الجامع (المجالات الثلاثة في ملف واحد)</h2>
{card(R,'📕','كل الأسئلة — بالإجابات','114 سؤالًا من النماذج التدريبية الأحد عشر، مرتبة: الفيزياء ثم الأحياء ثم علم الأرض. 24 صفحة.','docs/moyari/sci_tr_teacher_answers.pdf')}
{card(R,'📗','كل الأسئلة — بلا إجابات','نفس الأسئلة الـ114 بالترتيب نفسه، بلا إجابات. 24 صفحة.','docs/moyari/sci_tr_questions.pdf')}
<div class="bx"><b>ملاحظات:</b> فوق كل سؤال في الملفات سطر صغير فيه رقم النموذج والسؤال والصفحة في ملف الوزارة. أسئلة الاختيار وُزّعت على المجالات حسب سطر «المجال» في ملف الإجابات، والأسئلة المقالية حسب نموذجها. في الموقع: الأسئلة المقالية غير موجودة (اختيار من متعدد فقط)، والشرح الذي يظهر عند الخطأ من صياغة المُعِدّة وليس من ملف الوزارة.</div>
<div class="ft">إعداد: عواطف الجهني · متجر إتقان · وثيقة العمل الحر<br>للطلبات والتواصل (واتساب): 0580908077<br>بالنيّة نبدأ… وبالإتقان نُسلّم<b>لا تنسوني من دعوة بظهر الغيب لي ولوالديّ ولأولادي 🤲</b></div>
</body></html>'''
open('/tmp/claude-0/s/965671451012/scratchpad/guide.html','w',encoding='utf8').write(html)
js="const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///tmp/claude-0/s/965671451012/scratchpad/guide.html');await p.evaluate(()=>document.fonts.ready);await p.pdf({path:'"+ROOT+"/docs/moyari/guide.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});await b.close()})()"
subprocess.run(['node','-e',js],check=True,cwd='/tmp/claude-0/s/965671451012/scratchpad/t')
print('ok')
