# Makes designdata.js, the structures drawn at the last stop of "What is protein design?", from four Protein Data Bank entries:
# 9CTE (a designed enzyme with its iron-containing ring), 7OPB (the IL-7 receptor with a designed binder, chains A and D),
# 7JH5 (Co-LOCKR, a designed switch, chain A) and 5IM5 (the designed cage I53-40, all 120 chains made from the 30 deposited ones by its BIOMT records).
# Input: a text file of lines "<entry>|<PDB record>" holding the CA atoms, HELIX, SHEET, HETATM and REMARK 350 records of each entry.
# Usage: python3 -I mkdesign.py pdb-design-extract.txt designdata.js
import sys,json,numpy as np,collections
L=[l.rstrip('\n').split('|',1) for l in open(sys.argv[1])]
R=collections.defaultdict(list)
for k,r in L:R[k].append(r)
def chain(e,c):
    A=[(int(r[22:26]),[float(r[30:38]),float(r[38:46]),float(r[46:54])]) for r in R[e] if r.startswith('ATOM') and r[21]==c]
    hel=[(int(r[21:25]),int(r[33:37])) for r in R[e] if r.startswith('HELIX') and r[19]==c]
    sh=[(int(r[22:26]),int(r[33:37])) for r in R[e] if r.startswith('SHEET') and r[21]==c]
    ss=''.join('H' if any(a<=n<=b for a,b in hel) else 'E' if any(a<=n<=b for a,b in sh) else '-' for n,_ in A)
    return [n for n,_ in A],np.array([p for _,p in A]),ss
def view(pts):
    cen=pts.mean(0);u,s,vt=np.linalg.svd(pts-cen,full_matrices=False);Rm=vt.copy()
    if np.linalg.det(Rm)<0:Rm[2]*=-1
    return lambda a:(np.asarray(a)-cen)@Rm.T
def pack(P,ss,num=None):
    seg=[i for i in range(1,len(P)) if np.linalg.norm(P[i]-P[i-1])>4.4]
    d={'p':[int(round(v*10)) for v in np.asarray(P).flatten()],'s':ss,'g':seg}
    if num is not None:d['n']=[num[0],num[-1]]
    return d
out={}
# the enzyme, and the ring it holds (heavy atoms only; bonds by distance)
n,P,ss=chain('9CTE','A');H=[r for r in R['9CTE'] if r.startswith('HETATM') and r[17:20]=='WUP' and r[76:78].strip()!='H']
Q=np.array([[float(r[30:38]),float(r[38:46]),float(r[46:54])] for r in H]);el=[r[76:78].strip() for r in H]
tf0=view(P)
# turn the view about its long axis so that the face of the ring looks toward the reader
Ql=tf0(Q);u,sv,vt=np.linalg.svd(Ql-Ql.mean(0));nrm=vt[2];ang=np.arctan2(nrm[1],nrm[2]);c_,s_=np.cos(ang),np.sin(ang);Rx=np.array([[1,0,0],[0,c_,-s_],[0,s_,c_]])
tf=lambda a:tf0(a)@Rx.T
print('ring normal after turning',np.round(Rx@nrm,2),file=sys.stderr)
out['enz']={'ch':[pack(tf(P),ss)],'lig':{'p':[int(round(v*10)) for v in tf(Q).flatten()],'e':el,
  'b':[[i,j] for i in range(len(Q)) for j in range(i+1,len(Q)) if np.linalg.norm(Q[i]-Q[j])<(2.3 if 'FE' in (el[i],el[j]) else 1.75)]}}
# the receptor and the binder that touches it
nA,PA,sA=chain('7OPB','A');nD,PD,sD=chain('7OPB','D');tf=view(np.vstack([PA,PD]))
out['bind']={'ch':[pack(tf(PA),sA),pack(tf(PD),sD)]}
# the switch: the last helix is the latch
n,P,ss=chain('7JH5','A');tf=view(P);out['sw']={'ch':[pack(tf(P),ss,n)],'latch':[n.index(243),n.index(286)]}
# the cage: apply each BIOMT operation to every deposited chain
ops=collections.defaultdict(dict)
for r in R['5IM5']:
    if r.startswith('REMARK 350   BIOMT'):
        f=r.split();row=int(f[2][-1]);k=int(f[3]);ops[k][row]=[float(x) for x in f[4:8]]
M=[np.array([ops[k][1],ops[k][2],ops[k][3]]) for k in sorted(ops)]
comp1=[c for c in 'KMOQSABCDEFGHIJ'];comp2=[c for c in 'PTNVWUYZX241LR3']
allch=[]
for m in M:
    for c in comp1+comp2:
        n,P,ss=chain('5IM5',c);allch.append((c in comp2,P@m[:,:3].T+m[:,3],ss))
cen=np.vstack([p for _,p,_ in allch]).mean(0)
# kept as the 30 deposited chains and the four operations, applied by the page: a quarter of the size
dep=[(c in comp2,chain('5IM5',c)) for c in comp1+comp2]
out['cage']={'ch':[dict(pack(P-cen,ss),k=int(k)) for k,(n,P,ss) in dep],'ops':[[round(float(v),5) for v in m[:,:3].flatten()]+[round(float(v),3) for v in (m[:,3]+m[:,:3]@cen-cen)] for m in M]}
# check: the page puts chain P of operation m at m.R (P - cen) + t, which must equal m.R P + m.t - cen
for m,o in zip(M,out['cage']['ops']):
    Rm=np.array(o[:9]).reshape(3,3);t=np.array(o[9:]);P=dep[0][1][1]
    assert np.allclose((P-cen)@Rm.T+t,P@m[:,:3].T+m[:,3]-cen,atol=0.01)
# report
for k,v in out.items():
    pts=np.vstack([np.array(c['p']).reshape(-1,3)/10 for c in v['ch']]) if k!='cage' else np.vstack([p-cen for _,p,_ in allch]);print(k,len(v['ch']),'chains',len(pts),'residues','extent',np.round(pts.max(0)-pts.min(0),1),file=sys.stderr)
print('ligand atoms',len(out['enz']['lig']['e']),'bonds',len(out['enz']['lig']['b']),file=sys.stderr)
open(sys.argv[2],'w').write('// Structures for the last stop of "What is protein design?", from the Protein Data Bank: enz, a designed enzyme with the iron-containing ring it holds (9CTE);\n'
 '// bind, the IL-7 receptor with a designed binder (7OPB, chains A and D); sw, the designed switch Co-LOCKR (7JH5, chain A; latch: the last helix);\n'
 '// cage, the designed cage I53-40 (5IM5): the 30 deposited chains (k = 1 for the second of its two designed proteins) and ops, four operations [rotation by rows, then\n// translation] that each place all 30 to make the 120 chains of the cage, centered on the cage. It was measured on 24-ID-C.\n'
 '// For each chain: p, the central carbon of every amino acid as x, y, z in tenths of an angstrom; s, H for helix, E for strand; g, where the chain has a gap.\n'
 '// Made by mkdesign.py from the entries.\nconst DD='+json.dumps(out,separators=(',',':'))+';\n')
