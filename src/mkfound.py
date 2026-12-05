# Makes founddata.js: the measured positions drawn by the guide "What has been found at NE-CAT?".
# Reads mmCIF entries from the Protein Data Bank and writes only what the figures need, in a compact form.
#   6CT9  human cGAS on DNA                                        (24-ID-C, 2.26 A)
#   9MEY  RIT1 with GDP, held by the Kelch domain of LZTR1         (24-ID-E, 2.95 A)
#   4OD5  a UbiA-family enzyme with both ingredients bound         (24-ID-E)
#   9CJP  the SARS-CoV-2 main protease, a resistant form, with nirmatrelvir (24-ID-C, 1.71 A)
#   9CXW  human FN3K with ADP and a sugar that mimics its substrate (24-ID-E, 1.80 A)
# Run as:  python3 -I mkfound.py <folder of cif files> founddata.js
import sys,os,math,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import mkcif

def sub(a,b):return [a[i]-b[i] for i in range(3)]
def cen(P):
    n=len(P);return [sum(p[i] for p in P)/n for i in range(3)]
def norm(v):
    L=math.sqrt(sum(x*x for x in v)) or 1.0;return [x/L for x in v]
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def dot(a,b):return sum(a[i]*b[i] for i in range(3))

def axes(P):
    """the three principal axes of a set of points, longest first"""
    c=cen(P);M=[[0.0]*3 for _ in range(3)]
    for p in P:
        d=sub(p,c)
        for i in range(3):
            for j in range(3):M[i][j]+=d[i]*d[j]
    A=[r[:] for r in M];out=[]
    for _ in range(3):
        v=[1.0,0.3,0.7]
        for _ in range(200):
            w=[sum(A[i][j]*v[j] for j in range(3)) for i in range(3)];v=norm(w)
        lam=dot(v,[sum(A[i][j]*v[j] for j in range(3)) for i in range(3)])
        out.append(v)
        for i in range(3):
            for j in range(3):A[i][j]-=lam*v[i]*v[j]
    return out

def frame(xa,ya):
    """a right-handed frame with xa along the page and ya up it"""
    x=norm(xa);y=norm(sub(ya,[dot(ya,x)*k for k in x]));z=cross(x,y)
    return lambda p:[dot(p,x),dot(p,y),dot(p,z)]

def pack(P,c,T,s=10):
    out=[]
    for p in P:
        q=T(sub(p,c))
        out+= [int(round(q[i]*s)) for i in range(3)]
    return out
def packf(P,c,T):
    out=[]
    for p in P:
        q=T(sub(p,c))
        out+=[round(q[i],2) for i in range(3)]
    return out

def gaps(n):
    return [i for i in range(1,len(n)) if n[i]-n[i-1]!=1]

def ligand(d,key,c,T):
    """one small molecule: its atoms, elements and the bonds the entry gives"""
    at=d['lig'][key];nm=key[1]
    B=mkcif.bonds(d['txt'],nm)
    idx={a[0]:i for i,a in enumerate(at)}
    b=[[idx[x],idx[y],2 if o.upper().startswith('DOUB') else 1] for x,y,o in B if x in idx and y in idx]
    return {'n':nm,'e':[a[1] for a in at],'p':packf([a[2] for a in at],c,T),'b':b}

def pick(d,chain,comp):
    k=[k for k in d['lig'] if k[0]==chain and k[1]==comp]
    if not k:raise SystemExit('no %s on chain %s'%(comp,chain))
    return k[0]

def allatoms(d,chain):
    at=mkcif.rows(d['txt'],'_atom_site',['group_PDB','label_atom_id','label_comp_id','auth_asym_id','auth_seq_id','Cartn_x','Cartn_y','Cartn_z','type_symbol'])
    out=[]
    for r in at:
        if r['auth_asym_id']!=chain or r['type_symbol'].upper()=='H' or r['label_comp_id'] in ('HOH','DOD'):continue
        out.append((r['auth_seq_id'],[float(r['Cartn_x']),float(r['Cartn_y']),float(r['Cartn_z'])]))
    return out

SRC=sys.argv[1];OUT=sys.argv[2]
F={}

# ---------- 1. human cGAS on DNA ----------
d=mkcif.read(os.path.join(SRC,'6CT9.cif'))
prot=d['ch']['A'];B=d['na']['B'];C=d['na']['C']
dnaP=B['p']+C['p']
ax=axes(dnaP)                              # the duplex runs along its longest axis
up=norm(sub(cen(prot['p']),cen(dnaP)))     # the protein sits to one side of it
T=frame(ax[0],up);c=cen(dnaP+prot['p'])
step=max(dot(sub(p,q),norm(ax[0])) for p in dnaP for q in dnaP)
F['gas']={'ch':{'p':pack(prot['p'],c,T),'s':prot['s'],'g':gaps(prot['n'])},
          'dna':[{'p':pack(B['p'],c,T)},{'p':pack(C['p'],c,T)}],
          'step':round(step,1)}
print('6CT9 cGAS %d residues, DNA %d + %d units, duplex seen over %.1f A'%(len(prot['n']),len(B['n']),len(C['n']),step))

# ---------- 2. RIT1 held by the Kelch domain of LZTR1 ----------
d=mkcif.read(os.path.join(SRC,'9MEY.cif'))
rit=d['ch']['A'];kel=d['ch']['B']
# the two proteins side by side on the page: x from one to the other, y the direction that spreads them most across it
apart=sub(cen(rit['p']),cen(kel['p']))
P=rit['p']+kel['p'];c=cen(P)
xh=norm(apart)
perp=[sub(p,[dot(sub(p,c),xh)*k for k in xh]) for p in P]
T=frame(apart,axes(perp)[0])
A1=allatoms(d,'A');B1=[p for _,p in allatoms(d,'B')]
touch=set()
for sq,p in A1:
    for q in B1:
        if abs(p[0]-q[0])<4.5 and abs(p[1]-q[1])<4.5 and abs(p[2]-q[2])<4.5 and \
           (p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2<20.25:
            touch.add(int(sq));break
F['ras']={'rit':{'p':pack(rit['p'],c,T),'s':rit['s'],'g':gaps(rit['n']),
                 't':[i for i,n in enumerate(rit['n']) if n in touch]},
          'kel':{'p':pack(kel['p'],c,T),'s':kel['s'],'g':gaps(kel['n'])},
          'gdp':ligand(d,pick(d,'A','GDP'),c,T)}
print('9MEY RIT1 %d residues (%d in contact), LZTR1 Kelch %d residues'%(len(rit['n']),len(touch),len(kel['n'])))

# ---------- 3. the enzyme in the membrane ----------
d=mkcif.read(os.path.join(SRC,'4OD5.cif'))
ch=d['ch']['A']
run=[];i=0;s=ch['s']
while i<len(s):
    if s[i]=='H':
        j=i
        while j+1<len(s) and s[j+1]=='H':j+=1
        if j-i>=12:run.append(norm(sub(ch['p'][j],ch['p'][i])))
        i=j+1
    else:i+=1
nrm=[0.0,0.0,0.0]
for v in run:
    k=1 if dot(v,run[0])>=0 else -1
    for i in range(3):nrm[i]+=k*v[i]
nrm=norm(nrm)
side=norm(cross(nrm,[0.17,0.61,0.77]))
T=frame(side,nrm);c=cen(ch['p'])
F['mem']={'ch':{'p':pack(ch['p'],c,T),'s':ch['s'],'g':gaps(ch['n'])},
          'tail':ligand(d,pick(d,'A','GST'),c,T),'ring':ligand(d,pick(d,'A','PHB'),c,T),'nh':len(run)}
print('4OD5 enzyme %d residues, %d long helices give the membrane normal'%(len(ch['n']),len(run)))

# ---------- 4. the SARS-CoV-2 main protease with nirmatrelvir ----------
d=mkcif.read(os.path.join(SRC,'9CJP.cif'))
a=d['ch']['A'];b=d['ch']['B']
P=a['p']+b['p'];c=cen(P);ax=axes(P);T=frame(ax[0],ax[1])
ch_=[x for x in mkcif.changes(d['txt'])]
# the amino acids that differ from the natural protease, as the entry records them
mut=sorted({n for n,db,mo,det in ch_ if db!=mo and db not in ('?','UNK')})
F['cov']={'a':{'p':pack(a['p'],c,T),'s':a['s'],'g':gaps(a['n']),
               'm':[i for i,n in enumerate(a['n']) if n in mut]},
          'b':{'p':pack(b['p'],c,T),'s':b['s'],'g':gaps(b['n'])},
          'drug':ligand(d,pick(d,'A','4WI'),c,T),
          'drug2':ligand(d,pick(d,'B','4WI'),c,T),
          'mut':mut}
print('9CJP protease %d + %d residues, changed amino acids %s, drug %d atoms'%(
    len(a['n']),len(b['n']),mut,len(F['cov']['drug']['e'])))

# ---------- 5. FN3K, which takes sugar off a protein ----------
d=mkcif.read(os.path.join(SRC,'9CXW.cif'))
ch=d['ch']['A'];c=cen(ch['p']);ax=axes(ch['p']);T=frame(ax[0],ax[1])
sug=[k for k in d['lig'] if k[0]=='A' and k[1] not in ('ADP','SO4','GOL','MG','EDO','CL','NA')]
F['fnk']={'ch':{'p':pack(ch['p'],c,T),'s':ch['s'],'g':gaps(ch['n'])},
          'adp':ligand(d,pick(d,'A','ADP'),c,T),
          'sugar':ligand(d,sug[0],c,T)}
print('9CXW FN3K %d residues, ADP %d atoms, sugar %s %d atoms'%(
    len(ch['n']),len(F['fnk']['adp']['e']),sug[0][1],len(F['fnk']['sugar']['e'])))

head=("// The measured positions drawn by the guide \"What has been found at NE-CAT?\". Made by mkfound.py from entries\n"
      "// 6CT9 (human cGAS on DNA, 24-ID-C), 9MEY (RIT1 with GDP held by LZTR1, 24-ID-E), 4OD5 (a UbiA-family enzyme with\n"
      "// both of its ingredients, 24-ID-E), 9CJP (a resistant SARS-CoV-2 main protease with nirmatrelvir, 24-ID-C),\n"
      "// and 9CXW (human FN3K with ADP and a sugar, 24-ID-E).\n"
      "// Chain and DNA positions are in tenths of an angstrom; the small molecules are in angstroms. 'g' marks where a chain\n"
      "// breaks, 's' is the secondary structure, 't' the amino acids of RIT1 that touch LZTR1, 'm' the changed amino acids of\n"
      "// the protease, and 'b' the bonds, 2 for a double.\n")
open(OUT,'w').write(head+'const FDD='+json.dumps(F,separators=(',',':'))+';\n')
print('wrote',OUT,os.path.getsize(OUT),'bytes')
