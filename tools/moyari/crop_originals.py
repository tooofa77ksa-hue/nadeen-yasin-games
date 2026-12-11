# يقصّ كل سؤال من صفحات الملف الأصلي (أسئلة/إجابات النماذج التدريبية) كما هو، بلا إعادة كتابة.
# التشغيل: python3 crop_originals.py q.pdf a.pdf OUTDIR  → OUTDIR/q_<m>_<n>.png و a_<m>_<n>.png و index.json
import pymupdf as fitz,re,json,sys,os
def run(path,tag,out,Z=3.2):
    d=fitz.open(path); model=0; idx=[]
    for pn in range(1,len(d)):
        p=d[pn]; W=p.rect.width; txt=p.get_text()
        m=re.search(r'التدريبي\s*\(\s*(\d+)\s*\)',txt)
        if m: model=int(m.group(1))
        ys=set(); xs=[]
        for dr in p.get_drawings():
            for it in dr['items']:
                if it[0]=='l':
                    a,b=it[1],it[2]
                    if abs(a.y-b.y)<1 and abs(a.x-b.x)>W*0.85: ys.add(a.y); xs+= [min(a.x,b.x),max(a.x,b.x)]
                elif it[0]=='re':
                    r=it[1]
                    if r.width>W*0.85:
                        xs+=[r.x0,r.x1]
                        ys.add(r.y0)
                        if r.height>=3: ys.add(r.y1)
        yy=[]
        for y in sorted(ys):
            if not yy or y-yy[-1]>3: yy.append(y)
        yy=[y for y in yy if 20<y<p.rect.height-14] or yy
        if not yy: continue
        x0=max(0,min(xs)-2) if xs else 20; x1=min(W,max(xs)+2) if xs else W-20
        marks=[]
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines',[]):
                for s in l['spans']:
                    t=s['text'].strip(); bb=s['bbox']
                    mm=re.match(r'^(\d{1,2})(\D.*)$',t)
                    if re.fullmatch(r'\d{1,2}',t) and bb[0]>W-62 and bb[2]<W-18: marks.append((bb[1],'q',int(t)))
                    elif mm and bb[2]>W-45 and bb[2]<W-18 and 'أجب' in mm.group(2): marks.append((bb[1],'s',0)); marks.append((bb[3]+4,'q',int(mm.group(1))))
                    elif mm and bb[2]>W-45 and bb[2]<W-18 and int(mm.group(1))<=15 and not re.match(r'^\d+\s*[%°.,/]',t): marks.append((bb[1],'q',int(mm.group(1))))
                    elif ('أجب عن' in t or 'اختر ال' in t or 'اختر اإل' in t or 'استخدم ما تعلمته' in t) and bb[3]-bb[1]<20: marks.append((bb[1],'s',0))
                    elif re.match(r'^\s*(المجال|املجال)\s*:',t): marks.append((bb[1],'s',0))
        def top(y):
            c=[v for v in yy if v<=y+5]; return c[-1] if c else yy[0]
        starts=sorted(set((top(y),k,n) for y,k,n in marks))
        # لو وقع سؤال وعنوان على الخط نفسه نُبقي السؤال
        byy={}
        for y,k,n in starts:
            if y not in byy or k=='q': byy[y]=(k,n)
        st=sorted(byy.items())
        for i,(y,(k,n)) in enumerate(st):
            if k!='q': continue
            y2=st[i+1][0] if i+1<len(st) else yy[-1]
            if y2-y<12: continue
            clip=fitz.Rect(x0,y-1,x1,y2+1)
            pix=p.get_pixmap(matrix=fitz.Matrix(Z,Z),clip=clip)
            name=f'{tag}_{model}_{n}.png'; pix.save(os.path.join(out,name))
            idx.append({'m':model,'n':n,'pg':pn,'file':name,'h':round(y2-y)})
    return idx
if __name__=='__main__':
    q,a,out=sys.argv[1:4]; os.makedirs(out,exist_ok=True)
    I={'q':run(q,'q',out),'a':run(a,'a',out)}
    json.dump(I,open(os.path.join(out,'index.json'),'w'),ensure_ascii=False)
    for t in 'qa':
        c={}
        for x in I[t]: c.setdefault(x['m'],[]).append(x['n'])
        print(t,{m:v for m,v in sorted(c.items())})
