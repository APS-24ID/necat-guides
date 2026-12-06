# Makes the KRAS part of meddata.js: the measured positions drawn at the opening and at stop 1 of the guide
# "How does a structure become a medicine?". The other parts of meddata.js (top, btk) are kept as they are.
#   9O0R  human KRAS with GDP and adagrasib (MRTX849) in the switch-II pocket   (24-ID-E, 1.8 A)
#   9O0N  human KRAS with GDP and MRTX1133 in the same pocket                   (24-ID-C, 1.4 A)
# Both from Alexander et al., J Biol Chem 301:110331 (2025). 9O0N is laid on 9O0R by the alpha carbons of the
# amino acids the two have in common, so one protein can be drawn with either molecule.
# Run as:  python3 -I mkmed.py <folder of cif files> meddata.js [tilt]
import sys,os,json
import numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import mkcif

SRC=sys.argv[1];OUT=sys.argv[2];TILT=float(sys.argv[3]) if len(sys.argv)>3 else 0.6
def lig(d,chain,comp):
    k=[k for k in d['lig'] if k[0]==chain and k[1]==comp][0];at=d['lig'][k]
    B=mkcif.bonds(d['txt'],comp);idx={a[0]:i for i,a in enumerate(at)}
    b=[[idx[x],idx[y],2 if o.upper().startswith('DOUB') else 1] for x,y,o in B if x in idx and y in idx]
    return comp,[a[1] for a in at],np.array([a[2] for a in at],float),b

r=mkcif.read(os.path.join(SRC,'9O0R.cif'),clean=True);n=mkcif.read(os.path.join(SRC,'9O0N.cif'),clean=True)
A=r['ch']['A'];N=n['ch']['A']
PA=np.array(A['p'],float);PN=np.array(N['p'],float)
com=[x for x in A['n'] if x in N['n']]
X=np.array([PN[N['n'].index(x)] for x in com]);Y=np.array([PA[A['n'].index(x)] for x in com])
cx,cy=X.mean(0),Y.mean(0);U,S,Vt=np.linalg.svd((X-cx).T@(Y-cy));D=np.diag([1,1,np.sign(np.linalg.det(Vt.T@U.T))])
R=Vt.T@D@U.T;fitN=lambda P:(P-cx)@R.T+cy
rms=np.sqrt(((fitN(X)-Y)**2).sum(1).mean())

ada=lig(r,'A','A1B7W');gdp=lig(r,'A','GDP');mrt=lig(n,'A','6IC')
c=PA.mean(0);v=ada[2].mean(0)-c;v/=np.linalg.norm(v)
# the page: the pocket toward the top right and turned partly toward the reader, the protein's long axis across the page
w,vecs=np.linalg.eigh(np.cov((PA-c).T));ax0=vecs[:,2]
ax0=ax0-v*(ax0@v);ax0/=np.linalg.norm(ax0);z0=np.cross(ax0,v)
z=np.cos(TILT)*z0+np.sin(TILT)*v;y=v-z*(v@z);y/=np.linalg.norm(y);x=np.cross(y,z)
x=np.cos(0.5)*x+np.sin(0.5)*y;y=np.cross(z,x)
T=lambda P:np.stack([(P-c)@x,(P-c)@y,(P-c)@z],-1)
def L(m,P=None):
    P=m[2] if P is None else P
    # f: the same molecule alone, turned so that its widest face is toward the reader, for the key beside the figure
    Q=T(P);q0=Q.mean(0);ev,ax=np.linalg.eigh(np.cov((Q-q0).T));F=(Q-q0)@ax[:,::-1]
    return {'n':m[0],'e':m[1],'p':[round(float(q),2) for q in Q.ravel()],'f':[round(float(q),2) for q in F.ravel()],'b':m[3]}
ix=lambda lo,hi:[i for i,k in enumerate(A['n']) if lo<=k<=hi]
K={'ch':{'p':[int(round(q*10)) for q in T(PA).ravel()],'s':A['s'],'g':[i for i in range(1,len(A['n'])) if A['n'][i]-A['n'][i-1]!=1]},
   'sw2':ix(60,76),'sw1':ix(30,38),'g12':A['n'].index(12),
   'gdp':L(gdp),'ada':L(ada),'mrt':L(mrt,fitN(mrt[2]))}
print('9O0R KRAS %d residues; adagrasib %d atoms, %d bonds; 9O0N laid on it over %d alpha carbons, rms %.2f A; MRTX1133 %d atoms'%(
  len(A['n']),len(ada[1]),len(ada[3]),len(com),rms,len(mrt[1])))
print('distance between the two drug centers %.2f A'%np.linalg.norm(ada[2].mean(0)-fitN(mrt[2]).mean(0)))
t=open(OUT).read();i=t.index('const MDD=');D=json.loads(t[i+10:t.rindex(';')])
D['kras']=K
head=t[:i].replace('// For each chain:',"// kras: human KRAS with GDP and adagrasib in the switch-II pocket (entry 9O0R, 24-ID-E), and MRTX1133 from entry 9O0N (24-ID-C)\n//      laid on it by its alpha carbons; sw1 and sw2 the switch loops, g12 amino acid 12. Made by mkmed.py.\n// For each chain:") if 'kras:' not in t[:i] else t[:i]
open(OUT,'w').write(head+'const MDD='+json.dumps(D,separators=(',',':'))+';\n')
print('wrote',OUT,os.path.getsize(OUT))

# ---------- the ribosome of stop 2: 9O3H and 9O3K, Thermus thermophilus 70S with erythromycin, measured on 24-ID-C ----------
#   9O3H  the chain fMet-Arg-Cys on the P-site tRNA and lysine on the A-site tRNA: the pattern + X +   (2.65 A)
#   9O3K  the chain fMet-Ala-Cys with the same lysine: no pattern                                      (2.7 A)
# Syroegin et al., Nat Commun 16:9685 (2025), Yury Polikanov's laboratory. Needs scipy, to find the tunnel.
# The first of the two ribosomes in each crystal is used (chains whose names begin with 1). 9O3K is laid on 9O3H by the
# phosphorus atoms of the large RNA. The page: the tunnel runs down the page, and the cut is a slab about 12 A thick that
# follows the tunnel, so the tunnel shows as a channel through the cut face.
from scipy.spatial import cKDTree
def atoms(path):
    A=[]
    for l in open(path):
        if l.startswith(('ATOM','HETATM')):
            f=l.split()
            if f[20]!='1' or not f[18].startswith('1') or f[2]=='H' or f[4] not in ('.','A'):continue
            A.append((f[18],f[16],f[5],f[19].strip('"'),f[2],float(f[10]),float(f[11]),float(f[12])))
    return A
H=atoms(os.path.join(SRC,'9O3H.cif'));Kk=atoms(os.path.join(SRC,'9O3K.cif'))
SUB30={'1a'}|{'1'+ch for ch in 'bcdefghijklmnopqrstu'}
TRNA={'1w':'a','1x':'p','1y':'e'}
SKIP=('HOH','MG','K','ZN')
def xyz(A,f):return np.array([a[5:8] for a in A if f(a)],float)
# lay 9O3K on 9O3H
pH={a[1]:a[5:8] for a in H if a[0]=='1A' and a[3]=='P'};pK={a[1]:a[5:8] for a in Kk if a[0]=='1A' and a[3]=='P'}
com=[k for k in pH if k in pK];X=np.array([pK[k] for k in com]);Y=np.array([pH[k] for k in com]);cx,cy=X.mean(0),Y.mean(0)
U,S,Vt=np.linalg.svd((X-cx).T@(Y-cy));R2=Vt.T@np.diag([1,1,np.sign(np.linalg.det(Vt.T@U.T))])@U.T
Kk=[a[:5]+tuple((np.array(a[5:8])-cx)@R2.T+cy) for a in Kk]
# the tunnel: from the last link of the chain, step by step toward the most open space, until outside
ptc=xyz(H,lambda a:a[0]=='1z' and a[1]=='3' and a[3]=='C')[0]
ery=xyz(H,lambda a:a[2]=='ERY').mean(0)
W50=xyz(H,lambda a:a[0] not in SUB30 and a[0] not in TRNA and a[0] not in ('1v','1z') and a[2] not in SKIP+('ERY',))
tr=cKDTree(W50);d=(ery-ptc)/np.linalg.norm(ery-ptc);p=ptc.copy();path=[p.copy()]
C=np.random.default_rng(0).normal(size=(4000,3));C/=np.linalg.norm(C,axis=1)[:,None]
for k in range(70):
    ok=C[C@d>np.cos(np.radians(40))];cand=p+ok*2.0;cl,_=tr.query(cand)
    i=np.argmax(cl-0.3*np.linalg.norm(cand-(p+2*d),axis=1));p=cand[i];d=0.6*d+0.4*ok[i];d/=np.linalg.norm(d);path.append(p.copy())
    if cl[i]>14:break
path=np.array(path)
yv=-(path[-1]-path[0]);yv/=np.linalg.norm(yv)
dev=path-path[0];dev=dev-np.outer(dev@yv,yv);_,vv=np.linalg.eigh(dev.T@dev);xv=vv[:,2]
# x so that the A site is to the left of the E site
a_c=xyz(H,lambda a:a[0]=='1w').mean(0);e_c=xyz(H,lambda a:a[0]=='1y').mean(0)
if (e_c-a_c)@xv<0:xv=-xv
zv=np.cross(xv,yv)
TT=lambda P:np.stack([(P-ptc)@xv,(P-ptc)@yv,(P-ptc)@zv],-1)
tun=TT(path)
def ztun(y):return np.interp(-y,-tun[:,1],tun[:,2])
def sh(o,dy,dx):
    out=np.zeros_like(o);n=o.shape[0]
    out[max(0,dy):n+min(0,dy),max(0,dx):n+min(0,dx)]=o[max(0,-dy):n+min(0,-dy),max(0,-dx):n+min(0,-dx)];return out
def grid(P,cell,R0,close=0):
    """occupied cells of a square grid over the page, as runs per row: [row, start, length, ...]. close: fill small holes,
    by growing the occupied cells this many times and shrinking them back, so a slice reads as a solid face"""
    gx=np.floor((P[:,0]+R0)/cell).astype(int);gy=np.floor((R0-P[:,1])/cell).astype(int);n=int(2*R0/cell)
    occ=np.zeros((n,n),bool);m=(gx>=0)&(gx<n)&(gy>=0)&(gy<n);occ[gy[m],gx[m]]=True
    N8=[(a,b) for a in (-1,0,1) for b in (-1,0,1)]
    for _ in range(close):occ=np.any([sh(occ,a,b) for a,b in N8],0)
    for _ in range(close):occ=np.all([sh(occ,a,b) for a,b in N8],0)
    out=[]
    for r in range(n):
        row=occ[r];c=0
        while c<n:
            if row[c]:
                s=c
                while c<n and row[c]:c+=1
                out+=[r,s,c-s]
            else:c+=1
    return out
allA=[a for a in H if a[2] not in SKIP]
P50=TT(xyz(allA,lambda a:a[0] not in SUB30 and a[0] not in TRNA and a[0] not in ('1v','1z')));P30=TT(xyz(allA,lambda a:a[0] in SUB30))
R0=float(np.ceil(max(np.abs(np.concatenate([P50,P30])[:,:2]).max(),1)/10)*10+10)
cut=lambda P:P[np.abs(P[:,2]-ztun(P[:,1]))<6]
def trace(A,ch):
    Q=[a for a in A if a[0]==ch and a[3]=='P'];return [round(float(v),1) for v in TT(np.array([a[5:8] for a in Q])).ravel()]
def dbonds(at):
    """bonds by distance, for the small parts drawn atom by atom"""
    P=np.array([a[5:8] for a in at]);b=[]
    for i in range(len(P)):
        for j in range(i+1,len(P)):
            lim=1.95 if 'S' in (at[i][4],at[j][4]) or 'P' in (at[i][4],at[j][4]) else 1.75
            if np.linalg.norm(P[i]-P[j])<lim:b.append([i,j,1])
    return b
def part(A,f,name):
    at=[a for a in A if f(a)];return {'n':name,'e':[a[4] for a in at],'p':[round(float(v),2) for v in TT(np.array([a[5:8] for a in at])).ravel()],'b':dbonds(at)}
# the close-up has a view of its own: the lysine to the left of the chain, the spread of the atoms across the page
_pp=xyz(H,lambda a:(a[0]=='1z' and a[2]!='HOH') or (a[0]=='1x' and a[2]=='8AN'));_ll=xyz(H,lambda a:a[0]=='1w' and a[2]=='A1B8A')
_zx=_pp.mean(0)-_ll.mean(0);_zx/=np.linalg.norm(_zx);_all=np.concatenate([_pp,_ll]);_zo=_all.mean(0);_dv=_all-_zo;_dv=_dv-np.outer(_dv@_zx,_zx)
_,_zz=np.linalg.eigh(_dv.T@_dv);_zy=_zz[:,2];_zz3=np.cross(_zx,_zy)
ZZ=lambda P:np.stack([(P-_zo)@_zx,(P-_zo)@_zy,(P-_zo)@_zz3],-1)
def zpart(A,f):
    at=[a for a in A if f(a)];return [round(float(v),2) for v in ZZ(np.array([a[5:8] for a in at])).ravel()]
def near(A):
    """the parts of the active site drawn atom by atom: the chain on the P-site tRNA with the tRNA's last unit, and the lysine with the A-site tRNA's last unit"""
    pep=part(A,lambda a:(a[0]=='1z' and a[2]!='HOH') or (a[0]=='1x' and a[2]=='8AN'),'chain')
    lys=part(A,lambda a:a[0]=='1w' and a[2]=='A1B8A','lysine')
    n=xyz(A,lambda a:a[0]=='1w' and a[2]=='A1B8A' and a[3]=='N')[0];c=xyz(A,lambda a:a[0]=='1z' and a[1]=='3' and a[3]=='C')[0]
    mid=[i for i,a in enumerate([a for a in A if (a[0]=='1z' and a[2]!='HOH') or (a[0]=='1x' and a[2]=='8AN')]) if a[0]=='1z' and a[1]=='2']
    pep['z']=zpart(A,lambda a:(a[0]=='1z' and a[2]!='HOH') or (a[0]=='1x' and a[2]=='8AN'));lys['z']=zpart(A,lambda a:a[0]=='1w' and a[2]=='A1B8A')
    return {'zn':[round(float(v),2) for v in ZZ(n[None])[0]],'zc':[round(float(v),2) for v in ZZ(c[None])[0]],'pep':pep,'lys':lys,'n':[round(float(v),2) for v in TT(n[None])[0]],'c':[round(float(v),2) for v in TT(c[None])[0]],'mid':mid,'d':round(float(np.linalg.norm(n-c)),2)}
RB={'R0':R0,'sil':[grid(P50,3.0,R0),grid(P30,3.0,R0)],'cut':[grid(cut(P50),2.0,R0,1),grid(cut(P30),2.0,R0,1)],
    'trna':{k:trace(H,ch) for ch,k in TRNA.items()},'mrna':trace(H,'1v'),'tun':[round(float(v),1) for v in tun[:,:2].ravel()],
    'ery':part(H,lambda a:a[2]=='ERY','erythromycin'),'mot':near(H),'ord':near(Kk)}
print('9O3H ribosome: tunnel %.0f A in %d steps, depth of the tunnel varies %.1f A; 9O3K laid on it, rms %.2f A over %d P atoms'%(
    np.linalg.norm(np.diff(path,axis=0),axis=1).sum(),len(path),np.ptp(tun[:,2]),np.sqrt(((X-cx)@R2.T+cy-Y).__pow__(2).sum(1).mean()),len(com)))
print('lysine to the last link of the chain: + X + %.2f A, ordinary %.2f A'%(RB['mot']['d'],RB['ord']['d']))
t=open(OUT).read();i=t.index('const MDD=');D=json.loads(t[i+10:t.rindex(';')]);D['ribo']=RB
head=t[:i]
if 'ribo:' not in head:head=head.replace('// For each chain:',"// ribo: the Thermus thermophilus ribosome with erythromycin, entries 9O3H (+X+ chain) and 9O3K (ordinary chain, laid on 9O3H), both 24-ID-C:\n//      the outline and a cut through the tunnel as grids, the three tRNAs and the mRNA as their phosphorus atoms, the tunnel's path,\n//      and the active site atom by atom. Made by mkmed.py.\n// For each chain:")
open(OUT,'w').write(head+'const MDD='+json.dumps(D,separators=(',',':'))+';\n')
print('wrote',OUT,os.path.getsize(OUT))
