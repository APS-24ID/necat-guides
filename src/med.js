// ---------- the guide "How does a structure become a medicine?" (Introductory level) ----------
// Four stops, one figure and one control at each. The script is the drawing kit, introkit.js, meddata.js and this file.
// Every figure is drawn from measured positions.
const DMUT='#52606b',dsm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
// the chain helpers cen() and segs() are in introkit.js
const TC=cen(MDD.top.ch.p).map(v=>v/10),TSEG=segs(MDD.top.ch),BC=cen(MDD.btk.ch.p).map(v=>v/10),BSEG=segs(MDD.btk.ch);
// ---------- KRAS, a protein that drives many cancers, from entries 9O0R and 9O0N measured at NE-CAT ----------
// The protein and GDP are from 9O0R. Adagrasib is from 9O0R; MRTX1133 is from 9O0N, laid on 9O0R by the alpha carbons (meddata.js).
const KC=cen(MDD.kras.ch.p).map(v=>v/10),KSW=new Set(MDD.kras.sw2),
  KSEG=(()=>{const ch=MDD.kras.ch,n=ch.p.length/3,cut=[0].concat(ch.g||[],[n]),S=segs(ch);let k=0;return S.map(g=>{while(cut[k+1]-cut[k]<3)k++;const o=cut[k];k++;return Object.assign(g,{o});});})();
const KMOL=[MDD.kras.ada,MDD.kras.mrt],KCOL=['#ee8a2b','#c2569b'],KHALO=['#fff0d8','#f8e0ee'];
// where a molecule's center lies, and the turn that puts the protein on the page
const molC=M=>{const n=M.p.length/3,c=[0,0,0];for(let i=0;i<M.p.length;i+=3)for(let d=0;d<3;d++)c[d]+=M.p[i+d]/n;return c;};
const kT=(cx,cy,s)=>p=>[cx+(p[0]-KC[0])*s,cy-(p[1]-KC[1])*s,p[2]-KC[2]];
// the protein as a tube, the switch-II loop that lines the pocket in violet, and GDP in grey. Returns where GDP and amino acid 12 are on the page
function drawKras(c,T,s,o={}){
  KSEG.forEach(g=>gTube(c,g.P,g.H,T,s,i=>{const z=T(g.P[i])[2],k=Math.max(0,Math.min(1,0.5+0.5*z/22)),j=g.o+i;
    if(o.sw&&KSW.has(j))return mbMix('#8a6cc4','#d9cdf0',k);
    return g.S[i]==='H'?mbMix('#6f9ad0','#c6d9f0',k):g.S[i]==='E'?mbMix('#6a9e86','#cde0d4',k):mbMix('#8d979e','#d5dbdf',k);}));
  const gd=drawLig(c,MDD.kras.gdp,T,s,'#9aa4ab');
  const i12=MDD.kras.g12,p=MDD.kras.ch.p,q=T([p[i12*3]/10,p[i12*3+1]/10,p[i12*3+2]/10]);
  return {gdp:gd,g12:[q[0],q[1]]};}
// the extent of the protein on the page
function kBox(T){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;KSEG.forEach(g=>g.P.forEach(p=>{const q=T(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}));return {x0,x1,y0,y1};}
// a molecule moved by dx, dy (in angstroms on the page) from where the crystal shows it
const shiftT=(T,s,dx,dy)=>p=>{const q=T(p);return [q[0]+dx*s,q[1]-dy*s,q[2]];};

// ---------- opening figure: a medicine finds its pocket ----------
if($('medHeroCv')){
fig('medHeroCv',w=>w<560?0.95:2.8,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,s=Math.min(w*(narrow?0.74:0.34),h*0.80)/40,x=w*0.5,y=h*0.56,u=t%9,k=dsm((u-1)/4);
  const T=kT(x,y,s);drawKras(c,T,s,{sw:k>0.9});
  const b=drawLig(c,KMOL[0],shiftT(T,s,(1-k)*30,(1-k)*14),s,KCOL[0],k>0.9?KHALO[0]:null);
  cap(c,k<0.98?'a medicine looks for its place':'it fits, and the protein is held still',narrow?8:12,narrow?15:19,'left',fs);
  if(!narrow){const B=kBox(T);tag(c,'a protein: KRAS',B.x0+s*2,B.y1+s*0.5,'right',fs-1);tag(c,k<0.5?'a medicine: adagrasib':'in its pocket',b[0]+s*4,b[1]-s*4,'left',fs-1,'#b85a0c');}
});
}

// ---------- stop 1: a medicine is a molecule that fits ----------
if($('dFitCv')){
let K=0,T0=-9,TN=0;
const SAY=[['KRAS with a cysteine at 12 (G12C)','a medicine, approved in 2022'],['KRAS with an aspartate at 12 (G12D)','an experimental molecule'],['two forms of KRAS','the same pocket, two different fits']];
const NM=['adagrasib','MRTX1133'];
const F=fig('dFitCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h,t}=f;TN=t;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,top=narrow?34:40,
  s=(narrow?Math.min(w*0.86,(h-top)*0.86):Math.min(w*0.56,(h-top)*0.92))/42,x=w*(narrow?0.5:0.40),y=top+(h-top)*0.52,e=playing?dsm((t-T0)/1.4):1;
  const T=kT(x,y,s),k=drawKras(c,T,s,{sw:true}),B=kBox(T);
  const show=K===2?[0,1]:[K];let b=null;
  show.forEach(i=>{const d=K===2?0:(1-e);b=drawLig(c,KMOL[i],shiftT(T,s,d*24,d*12),s,KCOL[i],K===2?null:KHALO[i]);});
  disc(c,k.g12[0],k.g12[1],Math.max(4,0.7*s),YEL,1.6);
  const pc=T(molC(KMOL[0])),ly=Math.max(top+fs,B.y0-fs*1.2);
  line(c,pc[0],pc[1],pc[0]+s*6,ly+fs*0.4,1.4);tag(c,narrow?'the pocket':'the switch-II pocket',pc[0]+s*6,ly,'center',fs-1,'#6b4fa8');
  line(c,k.g12[0],k.g12[1],B.x1+s*0.6,k.g12[1]-s*2,1.4);tag(c,narrow?'12':'amino acid 12',B.x1+s*0.8,k.g12[1]-s*2,'left',fs-1);
  if(!narrow){line(c,k.gdp[0],k.gdp[1],k.gdp[0],B.y1+fs*0.8,1.4);tag(c,'GDP',k.gdp[0],B.y1+fs*1.3,'center',fs-1,DMUT);
    const mx=w*0.85;show.forEach((i,j)=>{const M={p:KMOL[i].f,e:KMOL[i].e,b:KMOL[i].b},MC=[0,0,0],yy=K===2?top+(h-top)*(0.3+0.42*j):top+(h-top)*0.45,ms=Math.min(w*0.2,(h-top)*(K===2?0.32:0.5))/16,
      MT=p=>[mx+(p[0]-MC[0])*ms,yy-(p[1]-MC[1])*ms,p[2]-MC[2]];drawLig(c,M,MT,ms,KCOL[i]);txt(c,NM[i],mx,yy+ms*9,fs,'center',INK);});
    if(K!==2)txt(c,'the molecule alone',mx,top+(h-top)*0.45+Math.min(w*0.2,(h-top)*0.5)/16*9+fs*1.3,fs-2,'center',DMUT);}
  else tag(c,K===2?'both molecules':NM[K],w*0.5,h-fs*1.1,'center',fs-1,K===1?'#9b3b77':'#b85a0c');
  cap(c,K===2?(narrow?'one pocket, two molecules':'one pocket, two molecules made to fill it'):(narrow?NM[K]+' in its pocket':NM[K]+' in the pocket, as the crystal shows it'),narrow?8:12,narrow?15:19,'left',fs);
});
choice('dF',x=>{K=+x;T0=TN;setT('dFf',SAY[K][0]);setT('dFw',SAY[K][1]);F.w&&F.draw(F);});
}

// ---------- stop 2: an antibiotic in the ribosome ----------
if($('dRiboCv')){
// The real thing: the ribosome of Thermus thermophilus with erythromycin, entries 9O3H and 9O3K measured on 24-ID-C (meddata.js).
// Left, the whole ribosome cut open along the tunnel: its outline pale, the cut face darker, the three tRNAs and the mRNA as tubes
// through their phosphorus atoms. Right, the active site atom by atom, from one entry or the other.
const RB=MDD.ribo;let ON=0;
const C50=['#e3e8ec','#a9bccb'],C30=['#f5ecc9','#dcc57e'],TCOL={a:'#5aa469',p:'#2f6db5',e:'#a3acb3'},PEP='#ee8a2b',PEPH='#fff0d8',ERY='#d8412f';
// the extent of the close-up, over both entries, so that the view stays still when the chain is changed
const ZBOX=(()=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;[RB.mot,RB.ord].forEach(D=>[D.pep.z,D.lys.z].forEach(p=>{for(let i=0;i<p.length;i+=3){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1]);}}));return {x0,x1,y0,y1};})();
// the extent of the outline, in angstroms on the page
const EXT=(()=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;RB.sil.forEach(g=>{for(let i=0;i<g.length;i+=3){const r=g[i],s=g[i+1],n=g[i+2];x0=Math.min(x0,s*3-RB.R0);x1=Math.max(x1,(s+n)*3-RB.R0);y1=Math.max(y1,RB.R0-r*3);y0=Math.min(y0,RB.R0-(r+1)*3);}});return {x0,x1,y0,y1};})();
// a grid of occupied cells, drawn as runs with round ends so that the edge is smooth; ink first for an outline
function runs(c,g,cell,X0,Y0,s,col,ink){c.save();c.lineCap='round';const draw=(w,cc)=>{c.strokeStyle=cc;c.lineWidth=w;c.beginPath();
  for(let i=0;i<g.length;i+=3){const r=g[i],a=g[i+1],n=g[i+2],y=Y0+((r+0.5)*cell-RB.R0)*s,xa=X0+((a+0.5)*cell-RB.R0)*s,xb=X0+((a+n-0.5)*cell-RB.R0)*s;c.moveTo(xa,y);c.lineTo(xb,y);}c.stroke();};
  if(ink)draw(cell*s*1.5+3,INK);draw(cell*s*1.5,col);c.restore();}
function trace(c,p,X0,Y0,s,col){const P=[];for(let i=0;i<p.length;i+=3)P.push([X0+p[i]*s,Y0-p[i+1]*s]);c.save();c.lineCap='round';c.lineJoin='round';
  [[Math.max(2.4,1.6*s)+2,INK],[Math.max(2.4,1.6*s),col]].forEach(([lw,cc])=>{c.strokeStyle=cc;c.lineWidth=lw;c.beginPath();P.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();});c.restore();
  return P;}
const F=fig('dRiboCv',w=>w<560?0.62:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,top=narrow?34:40,
  // the overview: the whole ribosome
  ow=narrow?w*0.9:w*0.46,oh=narrow?(h-top)*0.52:h-top-fs*1.6,s=Math.min(ow/(EXT.x1-EXT.x0),oh/(EXT.y1-EXT.y0)),
  X0=(narrow?w*0.5:w*0.27)-(EXT.x0+EXT.x1)/2*s,Y0=top+(narrow?oh*0.5:oh*0.5+fs*0.4)+(EXT.y0+EXT.y1)/2*s;
  runs(c,RB.sil[0],3,X0,Y0,s,C50[0],true);runs(c,RB.sil[1],3,X0,Y0,s,C30[0],true);runs(c,RB.cut[0],2,X0,Y0,s,C50[1]);runs(c,RB.cut[1],2,X0,Y0,s,C30[1]);
  // the tunnel's path, found in the structure as the most open way out (meddata.js), as a light band over the cut face
  {const TU=[];for(let i=0;i<RB.tun.length;i+=2)TU.push([X0+RB.tun[i]*s,Y0-RB.tun[i+1]*s]);c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(255,255,255,0.6)';c.lineWidth=Math.max(5,9*s);c.beginPath();TU.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore();}
  const TP={};['e','p','a'].forEach(k=>TP[k]=trace(c,RB.trna[k],X0,Y0,s,TCOL[k]));trace(c,RB.mrna,X0,Y0,s,'#52606b');
  const T0=p=>[X0+p[0]*s,Y0-p[1]*s,p[2]];drawLig(c,RB.ery,T0,s,ERY);drawLig(c,RB.mot.pep,T0,s,PEP);
  // labels
  const TU=[];for(let i=0;i<RB.tun.length;i+=2)TU.push([X0+RB.tun[i]*s,Y0-RB.tun[i+1]*s]);
  const L=TU[TU.length-1],M=TU[Math.floor(TU.length*0.55)];
  if(!narrow){tag(c,'large subunit, cut open',X0+EXT.x0*s+fs*0.2,Y0-EXT.y0*s-fs*0.2,'left',fs-2,DMUT);tag(c,'small subunit',X0+EXT.x0*s+fs*0.2,Y0-EXT.y1*s+fs*0.9,'left',fs-2,DMUT);}
  line(c,M[0],M[1],M[0]+fs*4,M[1]+fs*1.2,1.4);tag(c,'the tunnel',M[0]+fs*4.2,M[1]+fs*1.2,'left',fs-1);
  const ec=T0(cen(RB.ery.p));line(c,ec[0],ec[1],ec[0]-fs*4,ec[1]+fs*2.2,1.4);tag(c,'erythromycin',ec[0]-fs*4.2,ec[1]+fs*2.2,'right',fs-1,ERY);
  const tl=k=>{const P=TP[k],q=P[Math.floor(P.length*0.42)];return q;};
  if(!narrow){[['a','A site'],['p','P site'],['e','E site']].forEach(([k,nm],j)=>{const q=tl(k),ty=Y0-EXT.y1*s-fs*0.2+fs*1.5*j*0;});}
  // a box round the active site, and lines out to the close-up
  const pc=T0(RB.mot.c),bx=Math.max(14,9*s);pen(c,1.6,INK);c.strokeRect(pc[0]-bx,pc[1]-bx,2*bx,2*bx);
  // the close-up
  const D=ON?RB.mot:RB.ord,ix=narrow?w*0.05:w*0.56,iy=narrow?top+oh+fs*1.4:top+4,iw=narrow?w*0.9:w*0.41,ih=narrow?h-iy-fs*1.4:h-top-12;
  rectF(c,ix,iy,iw,ih,'#ffffff',1.6);pen(c,1.2,'#9aa4ab');c.beginPath();
  if(narrow){c.moveTo(pc[0]-bx,pc[1]+bx);c.lineTo(ix,iy);c.moveTo(pc[0]+bx,pc[1]+bx);c.lineTo(ix+iw,iy);}else{c.moveTo(pc[0]+bx,pc[1]-bx);c.lineTo(ix,iy);c.moveTo(pc[0]+bx,pc[1]+bx);c.lineTo(ix,iy+ih);}c.stroke();
  // the close-up has a view of its own (the 'z' positions): the lysine on the left, the chain on the right
  const hd=fs*1.8,ZB=ZBOX,zs=Math.min((iw-fs)/(ZB.x1-ZB.x0),(ih-hd-fs*2.6)/(ZB.y1-ZB.y0)),cxi=ix+iw*0.5-(ZB.x0+ZB.x1)/2*zs,cyi=iy+hd+(ih-hd-fs*2)*0.5+(ZB.y0+ZB.y1)/2*zs,Z=p=>[cxi+p[0]*zs,cyi-p[1]*zs,p[2]],
    zl=M=>({p:M.z,e:M.e,b:M.b});
  c.save();c.beginPath();c.rect(ix+1,iy+1,iw-2,ih-2);c.clip();
  drawLig(c,zl(D.lys),Z,zs,TCOL.a,'#e2f1dd');
  // the amino acid before the last: arginine, with its charge, in the + X + chain; alanine in the ordinary one
  const mid={p:[],e:[],b:[]},map={};D.mid.forEach((i,k)=>{map[i]=k;mid.p.push(D.pep.z[i*3],D.pep.z[i*3+1],D.pep.z[i*3+2]);mid.e.push(D.pep.e[i]);});
  D.pep.b.forEach(([i,j,o])=>{if(i in map&&j in map)mid.b.push([map[i],map[j],o]);});
  drawLig(c,mid,Z,zs,'#2f6db5','#d6e4f5');drawLig(c,zl(D.pep),Z,zs,PEP);
  const n=Z(D.zn),cc=Z(D.zc);pen(c,2,INK);c.setLineDash([4,4]);c.beginPath();c.moveTo(n[0],n[1]);c.lineTo(cc[0],cc[1]);c.stroke();c.setLineDash([]);
  disc(c,n[0],n[1],Math.max(4,0.5*zs),'#2f6db5',1.4);disc(c,cc[0],cc[1],Math.max(4,0.5*zs),'#9aa4ab',1.4);
  tag(c,D.d.toFixed(1)+' Å',(n[0]+cc[0])/2,Math.max(n[1],cc[1])+fs*1.6,'center',fs,ON?RED:INK);
  const mc=Z(cen(mid.p));line(c,mc[0],mc[1],mc[0]-zs*4,mc[1]+zs*0.4,1.2);tag(c,ON?(narrow?'Arg, +':'arginine, charged +'):'alanine',mc[0]-zs*4.2,mc[1]+zs*0.4,'right',fs-1,'#2f6db5');
  tag(c,narrow?'the chain':'the end of the chain',ix+iw-fs*0.4,iy+ih-fs*1.0,'right',fs-1,'#b85a0c');tag(c,narrow?'lysine':'lysine, next to join',ix+fs*0.4,iy+ih-fs*1.0,'left',fs-1,'#2e7d3f');
  c.restore();txt(c,narrow?'the active site':'the active site, close up',ix+iw/2,iy+fs*1.0,fs-1,'center',DMUT);
  cap(c,ON?(narrow?'+ X + : the chain stalls':'the chain ends in + X + : the lysine is held too far to join'):(narrow?'an ordinary chain':'an ordinary chain: the lysine is close enough to join'),narrow?8:12,narrow?15:19,'left',fs);
},false);
choice('dR',x=>{ON=+x;const D=ON?RB.mot:RB.ord;setT('dRs',ON?'fMet-Arg-Cys':'fMet-Ala-Cys');setT('dRd',D.d.toFixed(1)+' Å');setT('dRb',ON?'too far: the ribosome stalls':'close enough: the next link is joined');F.w&&F.draw(F);});
}

// ---------- stop 3: find a pocket, design for it, check ----------
if($('dPockCv')){
// The real thing: the part of human topoisomerase II beta that burns ATP, and the three molecules found in its new pocket.
// Entries 9BQA (BNS22), 9BQC (obex 5c) and 9BQD (topobexin), each laid on 9BQ8 so that the protein is drawn once and the
// molecules can be swapped in place. AMPPNP, a molecule that stands in for ATP, is drawn grey where ATP binds.
let S=0;const SAY=['a molecule sitting in the new pocket, more than 20 Å from where ATP binds','a molecule drawn to fill the same pocket better','topobexin, the molecule the group took forward'];
const NM=['BNS22','obex 5c','topobexin'];
const F=fig('dPockCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,
  top=narrow?34:40,px=narrow?w*0.5:w*0.40,py=top+(h-top)*0.5,s=(narrow?Math.min(w*0.9,(h-top)*0.9):Math.min(w*0.64,(h-top)*1.0))/76,
  T=p=>[px+(p[0]-TC[0])*s,py-(p[1]-TC[1])*s,p[2]-TC[2]];
  TSEG.forEach(g=>gTube(c,g.P,g.H,T,s,i=>{const z=T(g.P[i])[2],k=Math.max(0,Math.min(1,0.5+0.5*z/26));
    return g.S[i]==='H'?mbMix('#6f9ad0','#c6d9f0',k):g.S[i]==='E'?mbMix('#6a9e86','#cde0d4',k):mbMix('#8d979e','#d5dbdf',k);}));
  const a=drawLig(c,MDD.top.anp,T,s,'#9aa4ab'),M=MDD.top.mols[S],b=drawLig(c,M,T,s,'#ee8a2b','#fff0d8');
  // the two sites, the distance between them, and labels placed clear of the protein
  c.save();pen(c,3.4,'#ffffff');c.globalAlpha=0.6;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.restore();
  pen(c,1.8,DMUT);c.setLineDash([5,4]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([]);
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;TSEG.forEach(g=>g.P.forEach(p=>{const q=T(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}));
  const ly=Math.max(top+fs,y0-fs*1.4),by=Math.min(h-fs*1.6,y1+fs*1.6);
  line(c,b[0],b[1],b[0],ly+fs*0.4,1.4);tag(c,narrow?'the obex pocket':'the new pocket: the obex',b[0],ly,'center',fs-1,'#b85a0c');
  line(c,a[0],a[1],a[0],by-fs*0.4,1.4);tag(c,narrow?'where ATP binds':'where the enzyme burns ATP',a[0],by,'center',fs-1,DMUT);
  tag(c,narrow?'20 Å':'more than 20 Å apart',(a[0]+b[0])/2+fs*3.4,(a[1]+b[1])/2,'left',fs-2,DMUT);
  if(!narrow){const mx=w*0.86,R=Math.min(w*0.22,(h-top)*0.44),ms=R/13,MC=cen(M.p),MT=p=>[mx+(p[0]-MC[0])*ms,py-(p[1]-MC[1])*ms,p[2]-MC[2]];
    drawLig(c,M,MT,ms,'#ee8a2b');txt(c,NM[S],mx,py+R*0.82,fs,'center');txt(c,'the molecule alone',mx,py+R*0.82+fs*1.3,fs-2,'center',DMUT);}
  else tag(c,NM[S],w*0.5,h-fs*1.1,'center',fs-1,'#b85a0c');
  cap(c,['a pocket nobody had seen','a molecule designed for it','the one they took forward'][S],narrow?8:12,narrow?15:19,'left',fs);
},false);
choice('dP',x=>{S=+x;setT('dPs',SAY[S]);F.w&&F.draw(F);});
}

// ---------- stop 4: predict, then measure ----------
if($('dFunCv')){
// The structure at the end of the funnel is the real one: the kinase of human BTK with the molecule YS1, entry 9ZLJ.
let S=0;const ST=[[906000,'molecules considered by the computer'],[390,'picked by the prediction program'],[13,'made in the laboratory and tested'],[3,'latched on to the protein'],[2,'sat where the program predicted']];
const F=fig('dFunCv',w=>w<560?1.0:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,
  x0=w*(narrow?0.08:0.045),bw=w*(narrow?0.84:0.40),y0=narrow?40:46,rh=(h-y0-12)/5;
  ST.forEach(([n,s2],i)=>{const k=Math.log10(n+1)/Math.log10(906001),ww=bw*(0.1+0.9*k),on=i<=S;c.globalAlpha=on?1:0.25;rectF(c,x0+(bw-ww)/2,y0+i*rh+3,ww,rh-6,i===S?YEL:'#c6d9f0',2);txt(c,n.toLocaleString('en-US'),x0+bw/2,y0+i*rh+rh*(narrow?0.36:0.5),fs+1,'center');c.globalAlpha=on?1:0.4;if(!narrow)txt(c,s2,x0+bw+10,y0+i*rh+rh/2,fs-2,'left',DMUT);else txt(c,s2,x0+bw/2,y0+i*rh+rh*0.72,fs-2,'center',DMUT);c.globalAlpha=1;});
  if(!narrow){const px=w*0.80,py=y0+(h-y0-12)*0.48,s=Math.min(w*0.30,(h-y0)*0.86)/62,
    T=p=>[px+(p[0]-BC[0])*s,py-(p[1]-BC[1])*s,p[2]-BC[2]];
    c.globalAlpha=S>=3?1:0.32;
    BSEG.forEach(g=>gTube(c,g.P,g.H,T,s,i=>{const z=T(g.P[i])[2],k=Math.max(0,Math.min(1,0.5+0.5*z/22));
      return g.S[i]==='H'?mbMix('#6f9ad0','#c6d9f0',k):g.S[i]==='E'?mbMix('#6a9e86','#cde0d4',k):mbMix('#8d979e','#d5dbdf',k);}));
    if(S>=3){const b=drawLig(c,MDD.btk.mol,T,s,'#ee8a2b','#fff0d8');
      if(S>=4){let ty=1e9;BSEG.forEach(g=>g.P.forEach(p=>{ty=Math.min(ty,T(p)[1]);}));ty=Math.max(y0+fs*0.2,ty-fs*1.4);
        line(c,b[0],b[1],b[0],ty+fs*0.4,1.4);tag(c,'where the crystal shows it',b[0],ty,'center',fs-1,'#b85a0c');}}
    c.globalAlpha=1;
    txt(c,S>=3?'the protein, BTK, with the molecule on it':'the protein the molecules were made for',px,h-10,fs-2,'center',DMUT);}
  cap(c,narrow?'from a library to a crystal':'from a library of molecules to a crystal structure',narrow?8:12,narrow?15:19,'left',fs);
},false);
bind('dS',v=>'step '+(v+1).toFixed(0)+' of 5',()=>{S=+$('dS').value;setT('dSn',ST[S][0].toLocaleString('en-US'));setT('dSw',ST[S][1]);F.w&&F.draw(F);});
}
capK();
})();
