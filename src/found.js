// ---------- the guide "What has been found at NE-CAT?" (Introductory level) ----------
// Four stories, one figure and one control at each. The script is the drawing kit, introkit.js, founddata.js and this file.
// Every protein and molecule here is drawn from measured positions (founddata.js). Where a drawing shows something that was
// not measured -- a second copy of a complex, or a molecule on its way in -- the figure says so.
const FMU='#52606b',fsm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
// the color of one amino acid: a palette for the chain, shaded by how far away it is
const PAL={blue:['#6f9ad0','#c6d9f0'],green:['#6a9e86','#cde0d4'],grey:['#98a1a8','#dfe4e7'],sand:['#c8a33c','#efdca6']};
// one palette for each protein, so that two proteins in the same drawing can be told apart. The shape of the chain is
// carried by the thickness of the tube, which gTube takes from the helices, not by a second color.
const chCol=(T,P,pal,ss)=>i=>{const z=T(P[i])[2],k=Math.max(0,Math.min(1,0.5+0.5*z/26)),p=PAL[pal];
  return mbMix(p[0],p[1],ss&&ss[i]==='-'?Math.min(1,k+0.22):k);};
// a run of points in tenths of an angstrom, as a chain ready to draw
const pts=p=>{const P=[];for(let i=0;i<p.length;i+=3)P.push([p[i]/10,p[i+1]/10,p[i+2]/10]);return P;};
// a view that fits everything given into a box, keeping the shape
function fitT(L,x,y,W,H){let a=[1e9,1e9],b=[-1e9,-1e9];
  L.forEach(P=>P.forEach(p=>{for(let d=0;d<2;d++){a[d]=Math.min(a[d],p[d]);b[d]=Math.max(b[d],p[d]);}}));
  const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,s=Math.min(W/Math.max(8,b[0]-a[0]),H/Math.max(8,b[1]-a[1]));
  return {s:s,T:p=>[x+(p[0]-cx)*s,y-(p[1]-cy)*s,p[2]]};}
const allP=SEG=>SEG.reduce((a,g)=>a.concat(g.P),[]);
const ligP=M=>{const P=[];for(let i=0;i<M.p.length;i+=3)P.push([M.p[i],M.p[i+1],M.p[i+2]]);return P;};
const mid=P=>{const n=P.length;return [0,1,2].map(d=>P.reduce((a,p)=>a+p[d],0)/n);};
const shift=(T,dx,dy)=>p=>{const q=T(p);return [q[0]+dx,q[1]+dy,q[2]];};
// a label set clear of the drawing, joined to the thing it names by a thin line
function lead(c,T,p,dx,dy,text,side,fs,col){const q=T(p),x2=q[0]+dx,y2=q[1]+dy;
  line(c,q[0],q[1],x2,y2-(dy>0?fs*0.4:-fs*0.4),1.4);tag(c,text,x2,y2,side,fs,col);}
// draw a whole chain, in the pieces that were seen
function chain(c,SEG,T,s,col,wid){SEG.forEach(g=>gTube(c,g.P,g.H,T,s,col&&col(g),wid));}

// the four findings, ready to draw
const GAS={ch:segs(FDD.gas.ch),dna:FDD.gas.dna.map(d=>pts(d.p)),step:FDD.gas.step};
const RAS={rit:segs(FDD.ras.rit),kel:segs(FDD.ras.kel),touch:new Set(FDD.ras.rit.t),gdp:FDD.ras.gdp};
const MEM={ch:segs(FDD.mem.ch),tail:FDD.mem.tail,ring:FDD.mem.ring};
const COV={a:segs(FDD.cov.a),b:segs(FDD.cov.b),drug:FDD.cov.drug,drug2:FDD.cov.drug2,mut:new Set(FDD.cov.a.m),at:FDD.cov.mut};
const FNK={ch:segs(FDD.fnk.ch),adp:FDD.fnk.adp,sugar:FDD.fnk.sugar};
COV.a.forEach((g,n)=>{g.off=COV.a.slice(0,n).reduce((a,s)=>a+s.P.length,0);});
// where the changed amino acids of the protease are, in the order the entry gives them
const COVMUT=()=>{const out=[];COV.a.forEach(g=>g.P.forEach((p,i)=>{if(COV.mut.has(g.off+i))out.push(p);}));return out;};
RAS.rit.forEach((g,n)=>{g.off=RAS.rit.slice(0,n).reduce((a,s)=>a+s.P.length,0);});
const ritCol=T=>g=>i=>RAS.touch.has(g.off+i)?YEL:chCol(T,g.P,'green')(i);

if($('foundHeroCv')){
fig('foundHeroCv',w=>w<560?1.1:3.0,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,k=Math.floor((t%20)/4),
  L=['a sensor that raises the alarm when DNA is in the wrong place','a protein that marks others for destruction','an enzyme that works inside a membrane','a drug jammed into the scissors of a virus','an enzyme that takes sugar off a protein'],
  x=w/2,y=h*0.55,W=narrow?w*0.8:w*0.46,H=h*0.66;
  if(k===0){const {T,s}=fitT([allP(GAS.ch)].concat(GAS.dna),x,y,W,H);
    GAS.dna.forEach(P=>gTube(c,P,P.map(()=>false),T,s,()=>'#7ea3d6',2.6));
    chain(c,GAS.ch,T,s,g=>chCol(T,g.P,'blue',g.S));}
  if(k===1){const {T,s}=fitT([allP(RAS.kel),allP(RAS.rit)],x,y,W,H);
    chain(c,RAS.kel,T,s,g=>chCol(T,g.P,'blue',g.S));chain(c,RAS.rit,T,s,ritCol(T));drawLig(c,RAS.gdp,T,s*1.5,'#ee8a2b');}
  if(k===2){const {T,s}=fitT([allP(MEM.ch)],x,y,W,H);
    c.fillStyle='#f3e4b8';c.fillRect(0,T([0,15,0])[1],w,30*s);line(c,0,T([0,15,0])[1],w,T([0,15,0])[1],2);line(c,0,T([0,-15,0])[1],w,T([0,-15,0])[1],2);
    chain(c,MEM.ch,T,s,g=>chCol(T,g.P,'blue',g.S));drawLig(c,MEM.tail,T,s*1.6,'#ee8a2b','#fff0d8');drawLig(c,MEM.ring,T,s*1.6,'#2f6db5','#e6eefb');}
  if(k===3){const {T,s}=fitT([allP(COV.a),allP(COV.b)],x,y,W,H);
    chain(c,COV.b,T,s,g=>chCol(T,g.P,'green',g.S));chain(c,COV.a,T,s,g=>chCol(T,g.P,'blue',g.S));
    drawLig(c,COV.drug,T,s*1.4,'#ee8a2b','#fff0d8');drawLig(c,COV.drug2,T,s*1.4,'#ee8a2b','#fff0d8');}
  if(k===4){const {T,s}=fitT([allP(FNK.ch)],x,y,W,H);
    chain(c,FNK.ch,T,s,g=>chCol(T,g.P,'blue',g.S));
    drawLig(c,FNK.adp,T,s*1.5,'#8d979e');drawLig(c,FNK.sugar,T,s*1.5,'#ee8a2b','#fff0d8');}
  cap(c,narrow?['a sensor','a marker','in a membrane','a drug','sticky sugar'][k]:L[k],narrow?8:12,narrow?15:19,'left',fs);});
}

// ---------- story 1: cGAS, a sensor for DNA in the wrong place ----------
// The measured complex is one cGAS on a short piece of DNA. For the long piece the same complex is drawn three times along a
// longer duplex: that copies are what the finding says happens, and is not a second measurement, is written on the figure.
if($('fGasCv')){
let LONG=0;
const F=fig('fGasCv',w=>w<560?1.0:2.6,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,
  top=narrow?34:40,n=LONG?(narrow?2:3):1,D=GAS.step*2,CP=allP(GAS.ch),ALL=[];
  for(let i=0;i<n;i++){const dx=(i-(n-1)/2)*D;CP.forEach(p=>ALL.push([p[0]+dx,p[1],p[2]]));}
  GAS.dna.forEach(P=>P.forEach(p=>ALL.push(p)));
  const {T,s}=fitT([ALL],w*0.5,top+(h-top)*0.54,narrow?w*0.9:w*0.92,(h-top)*0.76);
  // the DNA, carried on past the piece that was seen so that the copies sit on one duplex
  for(let i=-2;i<=n+1;i++)GAS.dna.forEach(P=>{const Q=P.map(p=>[p[0]+(i-(n-1)/2)*GAS.step,p[1],p[2]]);gTube(c,Q,Q.map(()=>false),T,s,()=>'#7ea3d6',2.6);});
  for(let i=0;i<n;i++){const dx=(i-(n-1)/2)*D,TT=p=>T([p[0]+dx,p[1],p[2]]);chain(c,GAS.ch,TT,s,g=>chCol(TT,g.P,'blue',g.S));}
  if(LONG)for(let i=0;i<7;i++){const u=(t*0.5+i/7)%1,q=T([(i-3)*14,34,0]);disc(c,q[0],q[1]-u*(h-top)*0.26,4,RED,1);}
  const cc=mid(CP),dd=mid(GAS.dna[0]);
  lead(c,T,[cc[0],cc[1]+16,cc[2]],0,-(narrow?fs*2.2:fs*2.6),LONG?(narrow?'cGAS, copy after copy':'cGAS: copies line up and switch on'):'cGAS','center',fs-1);
  lead(c,T,[dd[0]+GAS.step*(narrow?0.4:LONG?1.6:0.6),dd[1],dd[2]],narrow?-10:24,narrow?fs*2.6:fs*1.8,narrow?'DNA':'DNA, in the wrong place',narrow?'right':'left',fs-1,'#2f6db5');
  if(LONG&&!narrow)txt(c,'the same measured structure, drawn three times along the DNA',w-12,top-8,fs-2,'right',FMU);
  cap(c,LONG?'alarm: the cell calls for help':'quiet',narrow?8:12,narrow?15:19,'left',fs);
});
choice('fG',x=>{LONG=+x;setT('fGs',LONG?'several line up along the DNA and switch on':'does not respond');setT('fGa',LONG?'a signal molecule, shown as red dots, that starts the defense':'none');F.w&&F.draw(F);});
}

// ---------- story 2: LZTR1 and a RAS protein ----------
// Measured: LZTR1 holding RIT1, with GDP in it, which is the switched-off state. The switched-on state was not measured;
// there the drawing simply moves the two apart, and says so.
if($('fRasCv')){
let ON=0,T0=-9,TN=0;
const F=fig('fRasCv',w=>w<560?1.0:2.6,f=>{const {ctx:c,w,h,t}=f;TN=t;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,
  top=narrow?34:40,e=playing?fsm((t-T0)/1.4):1,gap=(ON?e:1-e)*38,
  {T,s}=fitT([allP(RAS.kel),allP(RAS.rit).map(p=>[p[0]+38,p[1],p[2]])],w*(narrow?0.5:0.46),top+(h-top)*0.5,narrow?w*0.86:w*0.74,(h-top)*0.86),
  TR=p=>T([p[0]+gap,p[1],p[2]]);
  chain(c,RAS.kel,T,s,g=>chCol(T,g.P,'blue',g.S));
  chain(c,RAS.rit,TR,s,ritCol(TR));
  drawLig(c,RAS.gdp,TR,s*1.5,ON?'#aab4bb':'#ee8a2b',ON?null:'#fff0d8');
  const kc=mid(allP(RAS.kel)),rc=mid(allP(RAS.rit)),gc=mid(ligP(RAS.gdp));
  lead(c,T,[kc[0]-10,kc[1]+6,kc[2]],narrow?-16:-34,-fs*2.2,'LZTR1','right',fs-1,'#2f6db5');
  lead(c,TR,[rc[0]+12,rc[1]+8,rc[2]],narrow?12:26,-fs*2.2,narrow?'RIT1':'RIT1, a RAS protein','left',fs-1,'#3b7a63');
  lead(c,TR,gc,narrow?-8:-20,fs*2.6,ON?(narrow?'GDP in the crystal':'GDP in the crystal: switched on it would be GTP'):(narrow?'GDP: switched off':'GDP: the switch is off'),'right',fs-2,ON?FMU:'#b85a0c');
  if(!narrow)txt(c,ON?'drawn apart: the switched-on state was not measured':'yellow: the amino acids of RIT1 that LZTR1 holds on to',
    w-12,h-10,fs-2,'right',ON?RED:'#9a7a08');
  cap(c,narrow?(ON?'no grip':'gripped, and marked'):(ON?'no grip: the switched-on protein is left alone':'gripped, and marked for destruction'),narrow?8:12,narrow?15:19,'left',fs);
});
choice('fR',x=>{ON=+x;T0=TN;setT('fRs',ON?'its loops stand out and get in the way':'its loops are tucked in, and it fits');setT('fRm',ON?'left alone':'marked for destruction');F.w&&F.draw(F);});
}

// ---------- story 3: an enzyme inside a membrane ----------
// Measured: the enzyme with both ingredients in it. The drawing slides the chosen one in from outside to the place where it
// was found, along the way it must have come: down from the water, or sideways from within the membrane.
if($('fMemCv')){
let SIDE=0;
const F=fig('fMemCv',w=>w<560?1.0:2.6,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,
  top=narrow?34:40,{T,s}=fitT([allP(MEM.ch)],w*(narrow?0.5:0.46),top+(h-top)*0.5,narrow?w*0.78:w*0.42,(h-top)*0.84),
  u=(t%4)/4,k=fsm(u*1.4),away=(1-k)*26,yT=T([0,15,0])[1],yB=T([0,-15,0])[1];
  // the membrane: a band 30 Å thick about the middle of the enzyme
  c.fillStyle='#f3e4b8';c.fillRect(0,yT,w,yB-yT);line(c,0,yT,w,yT,2);line(c,0,yB,w,yB,2);
  for(let i=0;i<(narrow?14:30);i++){const xx=w*0.02+i*(w*0.96/(narrow?13:29));if(Math.abs(xx-T([0,0,0])[0])<22*s)continue;disc(c,xx,yT,3.5,'#c9b687',1);disc(c,xx,yB,3.5,'#c9b687',1);}
  chain(c,MEM.ch,T,s,g=>chCol(T,g.P,'blue',g.S));
  drawLig(c,MEM.ring,SIDE?T:shift(T,0,-away*s),s*1.7,'#2f6db5','#e6eefb');
  drawLig(c,MEM.tail,SIDE?shift(T,-away*s,0):T,s*1.7,'#ee8a2b','#fff0d8');
  tag(c,narrow?'membrane':'the membrane: an oily layer',w-8,yB-fs*1.2,'right',fs-1,'#8a7524');
  tag(c,'water',w-8,yT-fs*1.2,'right',fs-1,'#2f6db5');
  if(!narrow){lead(c,T,mid(ligP(MEM.ring)),w*0.09,-fs*5,'the ring, from the water','left',fs-2,'#2f6db5');
    lead(c,T,mid(ligP(MEM.tail)),-w*0.08,fs*4,'the oily tail, through the side door','right',fs-2,'#b85a0c');}
  cap(c,narrow?(SIDE?'the oily one, from the side':'the ring, from the water'):(SIDE?'the oily one comes in sideways, from the membrane':'the one that dissolves in water comes in from above'),narrow?8:12,narrow?15:19,'left',fs);
});
choice('fM',x=>{SIDE=+x;setT('fMw',SIDE?'a long oily chain, from inside the membrane, through a door in the side':'a small ring-shaped molecule, from the water');F.w&&F.draw(F);});
}

// ---------- story 4: a drug jammed into the scissors of a virus ----------
// Measured: the main protease of SARS-CoV-2, a form carrying four changed amino acids, with nirmatrelvir in both of its
// two halves (entry 9CJP). The changed amino acids are the ones the entry itself records as differing from the natural protease.
if($('fCovCv')){
let M=0;
const F=fig('fCovCv',w=>w<560?1.0:2.6,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,
  top=narrow?34:40,{T,s}=fitT([allP(COV.a),allP(COV.b)],w*0.5,top+(h-top)*0.52,narrow?w*0.88:w*0.76,(h-top)*0.84);
  chain(c,COV.b,T,s,g=>chCol(T,g.P,'green',g.S));
  chain(c,COV.a,T,s,g=>chCol(T,g.P,'blue',g.S));
  const col=M?'#b9c2c9':'#ee8a2b';
  const d1=drawLig(c,COV.drug,T,s*1.5,col,M?null:'#fff0d8'),d2=drawLig(c,COV.drug2,T,s*1.5,col,M?null:'#fff0d8');
  if(M){COVMUT().forEach(p=>{const q=T(p);disc(c,q[0],q[1],Math.max(4,1.1*s),YEL,2);});
    const Q=COVMUT().map(p=>T(p)),mx=Q.reduce((a,q)=>a+q[0],0)/Q.length,my=Q.reduce((a,q)=>a+q[1],0)/Q.length;
    lead(c,p=>[mx,my,0],[0,0,0],narrow?-10:-30,-fs*2.6,narrow?'four changes':'four changed amino acids','right',fs-1,'#9a7a08');}
  lead(c,p=>[d1[0],d1[1],0],[0,0,0],narrow?10:30,-fs*2.4,narrow?'the drug':'nirmatrelvir, the drug in the pill','left',fs-1,M?FMU:'#b85a0c');
  if(!narrow)txt(c,'two copies of the protease, which work as a pair',w*0.5,h-10,fs-2,'center',FMU);
  cap(c,M?(narrow?'four changes, one pill blunted':'four changes, and the pill works far less well'):(narrow?'the drug, in the scissors':'the drug sits where the virus cuts'),narrow?8:12,narrow?15:19,'left',fs);
},false);
choice('fC',x=>{M=+x;setT('fCs',M?'four amino acids differ from the natural protease, among them the one numbered 166':'nirmatrelvir, in both halves of the protease');
  setT('fCw',M?'hundreds of times more drug is needed to stop it':'the virus cannot cut its own protein into working parts');F.w&&F.draw(F);});
}

// ---------- story 5: an enzyme that takes sugar off a protein ----------
// Measured: human FN3K with ADP, left over from the molecule it takes a phosphate from, and a sugar that stands in for
// the one stuck to a protein (entry 9CXW).
if($('fFnkCv')){
let W2=0;
const F=fig('fFnkCv',w=>w<560?1.0:2.6,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,
  top=narrow?34:40,{T,s}=fitT([allP(FNK.ch)],w*0.5,top+(h-top)*0.52,narrow?w*0.84:w*0.56,(h-top)*0.86);
  chain(c,FNK.ch,T,s,g=>chCol(T,g.P,'blue',g.S));
  const a=drawLig(c,FNK.adp,T,s*1.6,W2?'#2f6db5':'#b9c2c9',W2?'#e6eefb':null),
        b=drawLig(c,FNK.sugar,T,s*1.6,W2?'#b9c2c9':'#ee8a2b',W2?null:'#fff0d8');
  lead(c,p=>[b[0],b[1],0],[0,0,0],narrow?10:26,-fs*2.4,narrow?'the sugar':'a sugar, like the one stuck to a protein','left',fs-1,W2?FMU:'#b85a0c');
  lead(c,p=>[a[0],a[1],0],[0,0,0],narrow?-10:-26,fs*2.8,narrow?'the phosphate source':'ADP: where the phosphate came from','right',fs-1,W2?'#2f6db5':FMU);
  cap(c,W2?(narrow?'where the phosphate comes from':'the enzyme takes a phosphate from here'):(narrow?'the sugar it has to mark':'the sugar the enzyme has to mark'),narrow?8:12,narrow?15:19,'left',fs);
},false);
choice('fK',x=>{W2=+x;setT('fKs',W2?'ADP: what is left after the phosphate has been taken':'a sugar of the kind that sticks to a protein by itself');
  setT('fKw',W2?'the phosphate goes onto the sugar':'marked with a phosphate, the sugar falls off on its own');F.w&&F.draw(F);});
}
capK();
})();
