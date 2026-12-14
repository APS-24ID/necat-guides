// ---------- the guide "How is a protein structure found?" (Introductory level) ----------
// Five stops, one figure and one control at each, following one protein, KRAS, from its gene to a structure measured at NE-CAT.
// The script is the drawing kit, introkit.js, meddata.js (for KRAS) and this file. The cells, the column, the plate and the beam
// are drawn as cartoons; the protein at the end is drawn from measured positions, entry 9O0R.
const DMUT='#52606b',dsm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},KRC='#2f6db5',DRUG='#ee8a2b';
// ---------- KRAS from entry 9O0R, as in the guide "How does a structure become a medicine?" ----------
const KC=cen(MDD.kras.ch.p).map(v=>v/10),KSEG=segs(MDD.kras.ch);
const kT=(cx,cy,s)=>p=>[cx+(p[0]-KC[0])*s,cy-(p[1]-KC[1])*s,p[2]-KC[2]];
function kBox(T){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;KSEG.forEach(g=>g.P.forEach(p=>{const q=T(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}));return {x0,x1,y0,y1};}
function drawKras(c,T,s,alpha=1){c.save();c.globalAlpha=alpha;
  KSEG.forEach(g=>gTube(c,g.P,g.H,T,s,i=>{const z=T(g.P[i])[2],k=Math.max(0,Math.min(1,0.5+0.5*z/22));
    return g.S[i]==='H'?mbMix('#6f9ad0','#c6d9f0',k):g.S[i]==='E'?mbMix('#6a9e86','#cde0d4',k):mbMix('#8d979e','#d5dbdf',k);}));c.restore();}
// ---------- small cartoons used by the opening figure and the stops ----------
// a bacterium: a rounded rod, with n dots of KRAS inside it
function bug(c,x,y,L,a,n){c.save();c.translate(x,y);c.rotate(a);const r=L*0.28;c.beginPath();c.moveTo(-L/2+r,-r);c.lineTo(L/2-r,-r);c.arc(L/2-r,0,r,-Math.PI/2,Math.PI/2);c.lineTo(-L/2+r,r);c.arc(-L/2+r,0,r,Math.PI/2,Math.PI*1.5);
  c.fillStyle='#cfe6c9';c.fill();pen(c,1.8);c.stroke();for(let i=0;i<n;i++){const u=((i*0.618+0.1)%1)*2-1,v=((i*0.7549+0.31)%1)*2-1;c.beginPath();c.arc(u*(L/2-r*0.9),v*r*0.55,Math.max(1.2,Math.min(r*0.18,3.2)),0,7);c.fillStyle=KRC;c.fill();}c.restore();}
// a strand of DNA: two curves and rungs
function dna(c,x,y,w,h,ph=0){for(let k=0;k<2;k++){pen(c,2.4,k?BLUE:RED);c.beginPath();for(let i=0;i<=40;i++){const u=i/40,xx=x+u*w,yy=y+Math.sin(u*Math.PI*4+ph+k*Math.PI)*h/2;i?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.stroke();}
  for(let i=1;i<16;i++){const u=i/16,xx=x+u*w,a=Math.sin(u*Math.PI*4+ph)*h/2;line(c,xx,y+a,xx,y-a,1.2,'#7d8a94');}}
// a plasmid: a small ring of double-stranded DNA, with the gene for KRAS (and its tag) as a band on one side. ph turns it slowly
function plasmid(c,x,y,R,ph=0,lab){const r2=R*0.8;for(let i=0;i<36;i++){const a=ph+i/36*Math.PI*2;line(c,x+Math.cos(a)*r2,y+Math.sin(a)*r2,x+Math.cos(a)*R,y+Math.sin(a)*R,1.1,'#7d8a94');}
  pen(c,2.4,RED);c.beginPath();c.arc(x,y,R,0,7);c.stroke();pen(c,2.4,BLUE);c.beginPath();c.arc(x,y,r2,0,7);c.stroke();
  const g0=ph-0.9,g1=ph+0.5;c.save();c.lineCap='butt';pen(c,(R-r2)+5,YEL);c.beginPath();c.arc(x,y,(R+r2)/2,g0,g1);c.stroke();pen(c,(R-r2)+5,'#7a5bb8');c.beginPath();c.arc(x,y,(R+r2)/2,g1,g1+0.22);c.stroke();c.restore();
  pen(c,1.4);c.beginPath();c.arc(x,y,R+2.5,g0,g1+0.22);c.stroke();c.beginPath();c.arc(x,y,r2-2.5,g0,g1+0.22);c.stroke();
  return [x+Math.cos((g0+g1)/2)*R,y+Math.sin((g0+g1)/2)*R];}
// a test tube holding a clear liquid
function tube(c,x,y,w,h,fill){c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x-w/2,y+h/2-w/2);c.arc(x,y+h/2-w/2,w/2,Math.PI,0,true);c.lineTo(x+w/2,y-h/2);c.fillStyle='#ffffff';c.fill();
  c.save();c.clip();c.fillStyle=fill;c.fillRect(x-w/2,y-h*0.1,w,h);c.restore();pen(c,2);c.stroke();}

// ---------- opening figure: the whole road, from a gene to a structure ----------
if($('expHeroCv')){
const STEPS=[['a plasmid','with the KRAS gene'],['bacteria','make it'],['pure','protein'],['a crystal','grows'],['X-rays','at NE-CAT'],['the structure','and a medicine in it']];
fig('expHeroCv',w=>w<560?0.95:2.8,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,u=(t%15)/15,act=Math.min(5,Math.floor(u*6.6)),
  cols=narrow?3:6,rows=narrow?2:1,cw=w/cols,ch=(h-(narrow?38:44))/rows,R=Math.min(cw*0.3,ch*0.32);
  for(let i=0;i<6;i++){const cx=cw*((i%cols)+0.5),cy=(narrow?38:44)+ch*Math.floor(i/cols)+(ch-R*1.1-fs*2.2)/2+R*0.5,on=i<=act;c.save();c.globalAlpha=on?1:0.28;
    if(i===0)plasmid(c,cx,cy,R*0.72,t*0.3);
    if(i===1){bug(c,cx-R*0.3,cy-R*0.25,R*0.8,0.4,on?3:0);bug(c,cx+R*0.35,cy+R*0.25,R*0.8,-0.3,on?3:0);bug(c,cx+R*0.3,cy-R*0.45,R*0.8,0.1,on?3:0);}
    if(i===2)tube(c,cx,cy,R*0.55,R*1.9,'#d6e4f5');
    if(i===3){c.beginPath();c.ellipse(cx,cy+R*0.25,R*0.95,R*0.55,0,0,7);c.fillStyle='#e6f1fa';c.fill();pen(c,1.8);c.stroke();xtal(c,cx,cy+R*0.2,R*0.38,GRN);}
    if(i===4){rectF(c,cx+R*0.25,cy-R*0.9,R*0.7,R*1.8,'#ffffff',1.8);for(let k=0;k<14;k++){const a=k*2.4,rr=(k%5+1)*R*0.13;disc(c,cx+R*0.6+Math.cos(a)*rr*0.5,cy+Math.sin(a)*rr,1.6,INK,0);}
      line(c,cx-R*1.1,cy,cx-R*0.25,cy,3,RED);xtal(c,cx-R*0.2,cy,R*0.16,GRN,1.4);}
    if(i===5){const s=R*1.9/46,T=kT(cx,cy,s);drawKras(c,T,s);drawLig(c,MDD.kras.ada,T,s,DRUG);}
    c.restore();
    if(i<5&&!narrow)fatArrow(c,cx+R*1.15,cy,cx+cw-R*1.15,cy,i<act?YEL:'#e3e8ec',4);
    txt(c,STEPS[i][0],cx,cy+R*1.1,fs-1,'center',on?INK:'#9aa4ab');txt(c,STEPS[i][1],cx,cy+R*1.1+fs*1.1,fs-2,'center',on?DMUT:'#b9c2c9');}
  cap(c,act<5?'from a gene to a structure':'months of work, and a few minutes in the beam',narrow?8:12,narrow?15:19,'left',fs);
});
}

// ---------- stop 1: bacteria make the protein ----------
if($('xMakeCv')){
let H=0;
const F=fig('xMakeCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,top=narrow?34:40;
  // the flask
  const fx=narrow?w*0.5:w*0.36,fy=top+(h-top)*0.55,fw=Math.min(w*(narrow?0.7:0.36),(h-top)*0.9),fh=(h-top)*0.8;
  // an Erlenmeyer flask with rounded corners and a cap
  const nk=fw*0.11,sh=fy-fh*0.2,bt=fy+fh*0.45,rr=fw*0.07,fl=()=>{c.beginPath();c.moveTo(fx-nk,fy-fh*0.42);c.lineTo(fx-nk,sh);c.arcTo(fx-fw*0.5,bt,fx,bt,rr);c.arcTo(fx+fw*0.5,bt,fx+nk,sh,rr);c.lineTo(fx+nk,sh);c.lineTo(fx+nk,fy-fh*0.42);};
  fl();c.fillStyle='#ffffff';c.fill();c.save();c.clip();const k=H/16,turb=Math.min(1,k*1.6);c.fillStyle=mbMix('#f4ecd0','#e2cf8d',turb);c.fillRect(fx-fw/2,fy-fh*0.02,fw,fh);c.restore();fl();pen(c,2.4);c.stroke();
  // the cap fits over the top of the neck
  c.beginPath();c.roundRect(fx-nk*1.25,fy-fh*0.47,nk*2.5,fh*0.12,[6,6,2,2]);c.fillStyle='#c9d3da';c.fill();pen(c,2.2);c.stroke();
  // the cells: they double until the flask is crowded; once told to, they make KRAS (blue dots)
  const n=Math.round(2+Math.min(26,Math.pow(2,H/1.6))),made=H<4?0:Math.min(8,Math.round((H-4)*0.7));
  for(let i=0;i<n;i++){const a=i*2.399,r=Math.sqrt((i+0.5)/28),x=fx+Math.cos(a)*r*fw*0.33,y=fy+fh*0.24+Math.sin(a)*r*fh*0.15;bug(c,x,y,fw*0.05,a+t*0.2*(i%2?1:-1),Math.min(made,4));}
  line(c,fx-nk*1.1,fy-fh*0.28,fx-fw*0.22,fy-fh*0.28,1.2);tag(c,narrow?'broth, bacteria':'a flask of broth with bacteria',fx-fw*0.24,fy-fh*0.28,'right',fs-1);
  if(!narrow){// the gene, and the cell it was put into
    const gx=w*0.70,gy=top+(h-top)*0.24,by=top+(h-top)*0.6,bl=w*0.11;const pr=Math.min(w*0.05,(h-top)*0.13),pc=gx+w*0.09,gp=plasmid(c,pc,gy,pr,Math.PI*0.95);line(c,gp[0],gp[1],pc-pr*1.6,gy+pr*0.2,1.2);tag(c,'the KRAS gene, with its tag',pc-pr*1.7,gy+pr*0.2,'right',fs-1,'#8a6d0a');
    tag(c,'a plasmid: a small ring of DNA',pc,gy-pr-fs*1.3,'center',fs-1);
    bug(c,gx+w*0.09,by,bl,0,made*2);arrow(c,gx+w*0.09,gy+pr+4,gx+w*0.09,by-bl*0.36,INK,2,8);
    txt(c,made?'each cell reads the gene and makes KRAS':'each cell carries the plasmid',gx+w*0.09,by+bl*0.28+fs*0.9,fs-2,'center',DMUT);}
  cap(c,H<4?(narrow?'the cells multiply':'first, the cells multiply'):(narrow?'now they make KRAS':'then they are told to make KRAS'),narrow?8:12,narrow?15:19,'left',fs);
});
bind('xM',v=>v.toFixed(0)+' hours',()=>{H=+$('xM').value;setT('xMc',H<1?'a few':H<4?'doubling every half hour or so':'crowded');setT('xMk',H<4?'none yet':H<10?'building up':'tens of milligrams from a few liters');F.w&&F.draw(F);});
}

// ---------- stop 2: fish KRAS out of everything else ----------
if($('xPureCv')){
let S=0;const SAY=[['every protein of the bacterium; KRAS sticks to the beads','everything without a tag, and a little KRAS'],['KRAS, still held on the beads','the last of the others, and a little KRAS'],['empty beads','KRAS, nearly pure']];
// the mixture: many kinds of protein, a few of them KRAS (blue with a tag)
const MIX=[];for(let i=0;i<46;i++){const r=((i*9301+49297)%233280)/233280;MIX.push({kras:i%6===0,col:['#e2a76f','#9fd0a6','#d7b4e8','#f2d27a','#a9bccb'][i%5],x:r,y:((i*7919)%101)/101});}
const F=fig('xPureCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,top=narrow?34:40,
  cx=narrow?w*0.22:w*0.30,cw=Math.min(w*(narrow?0.2:0.14),90),ct=top+fs*1.2,cb=h-fs*3.2,bt=ct+(cb-ct)*0.45;
  // the column: a tube with a bed of beads, liquid running through it
  rectF(c,cx-cw/2,ct,cw,cb-ct,'#f5fafd',2.4);for(let i=0;i<40;i++){const x=cx-cw/2+6+((i*37)%100)/100*(cw-12),y=bt+4+((i*53)%100)/100*(cb-bt-8);disc(c,x,y,Math.max(3,cw*0.06),'#e8e2f3',1);}
  if(!narrow)tag(c,'beads that grip the tag',cx+cw/2+8,bt+(cb-bt)*0.5,'left',fs-1,'#6b4fa8');
  const dot=(x,y,p)=>{disc(c,x,y,Math.max(3,cw*0.055),p.kras?KRC:p.col,1.2);if(p.kras)line(c,x+cw*0.05,y,x+cw*0.1,y-cw*0.05,2,INK);};
  MIX.forEach((p,i)=>{let x=cx-cw/2+8+p.x*(cw-16),y;
    if(p.kras){y=S===2?cb+fs*0.2+p.y*fs*1.5+((t*30+i*9)%40):bt+6+p.y*(cb-bt-12);if(S===2){x=cx-cw*0.25+p.x*cw*0.5;y=Math.min(h-6,cb+8+p.y*(h-cb-12));}}
    // at loading, the proteins without a tag run down through the bed of beads and out at the bottom
    else{y=S===0?ct+6+((p.y+t*0.07)%1)*(cb-ct-12):-99;}
    if(y>0)dot(x,y,p);});
  // what comes out of the bottom: in the wash, the last of the other proteins and a little KRAS; at the end, KRAS
  if(S===1){for(let i=0;i<6;i++){const p=MIX[i*4+1];dot(cx-cw*0.3+(i%3)*cw*0.2,cb+10+Math.floor(i/3)*12,p);}dot(cx+cw*0.3,cb+16,MIX[0]);if(!narrow)tag(c,'washed out',cx+cw/2+8,cb+12,'left',fs-1,DMUT);}
  if(S===0){for(let i=0;i<6;i++){const p=MIX[i*4+2];if(!p.kras)dot(cx-cw*0.3+(i%3)*cw*0.2,cb+10+Math.floor(i/3)*12,p);}if(!narrow)tag(c,'flow-through',cx+cw/2+8,cb+12,'left',fs-1,DMUT);}
  if(S===2&&!narrow)tag(c,'pure KRAS, let go',cx+cw/2+8,cb+12,'left',fs-1,KRC);
  // the gel: a ladder of marker proteins of known size, then a lane for each step. Proteins run down the gel by size, the
  // smallest furthest; KRAS with its tag is about 21 kDa. The bands are a cartoon, not a real gel
  {const gx0=narrow?w*0.46:w*0.56,gw=narrow?w*0.5:w*0.38,gy=top+fs*2.4,gh=h-gy-fs*1.8,lw2=gw/5,
    Y=mw=>gy+gh*(Math.log(250)-Math.log(mw))/(Math.log(250)-Math.log(8)),nshow=[3,4,5][S];
    rectF(c,gx0,gy,gw,gh,'#eef0f2',1.8);
    const LAD=[250,150,100,75,50,37,25,20,15,10],OTH=[[120,0.5],[95,0.4],[70,0.6],[60,0.45],[48,0.7],[42,0.5],[35,0.55],[30,0.4],[27,0.5],[23,0.35],[17,0.45],[14,0.4],[12,0.3]];
    const band=(l,mw,k,col)=>{if(k<=0.01)return;c.fillStyle=col||`rgba(40,50,60,${Math.min(0.95,k).toFixed(2)})`;const hh=Math.max(2,2+3*k);c.fillRect(gx0+l*lw2+lw2*0.16,Y(mw)-hh/2,lw2*0.68,hh);};
    LAD.forEach(m=>{band(0,m,0.55,'rgba(70,80,92,0.6)');if(!narrow)txt(c,String(m),gx0-6,Y(m),fs-4,'right',DMUT);});
    // each lane: how much of the other proteins, and how much KRAS
    [[1,0.85],[1,0.15],[0.12,0.07],[0,0.95]].forEach(([ko,kk],j)=>{if(j+2>nshow)return;OTH.forEach(([m,k])=>band(j+1,m,k*ko));band(j+1,21,kk,`rgba(47,109,181,${kk.toFixed(2)})`);});
    ['M','crude','flow-through','wash','eluted'].forEach((nm,j)=>{c.globalAlpha=j<nshow?1:0.3;txt(c,narrow?['M','C','F','W','E'][j]:nm,gx0+(j+0.5)*lw2,gy-fs*0.7,fs-3,'center',INK);c.globalAlpha=1;});
    if(!narrow){txt(c,'kDa',gx0-6,gy-fs*0.7,fs-4,'right',DMUT);txt(c,'KRAS',gx0+gw+6,Y(21),fs-2,'left',KRC);}
    else txt(c,'KRAS',gx0+gw-lw2*0.5,Y(21)+fs*1.1,fs-3,'center',KRC);}
  cap(c,['load the mixture from the broken cells','wash','let KRAS go'][S],narrow?8:12,narrow?15:19,'left',fs);
},true);
choice('xP',x=>{S=+x;setT('xPt',SAY[S][0]);setT('xPb',SAY[S][1]);F.w&&F.draw(F);});
}

// ---------- stop 3: hundreds of drops, a few crystals ----------
if($('xGrowCv')){
let D=0;
// which of the 96 wells grow crystals, and on which day they appear (a cartoon: real screens vary widely)
const HIT=[[30,7],[61,12],[88,18]];
const F=fig('xGrowCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,top=narrow?34:40,
  pw=narrow?w*0.9:w*0.5,cell=Math.min(pw/12,(h-top-fs*2)/8),x0=(narrow?w*0.5:w*0.3)-cell*6,y0=top+fs*0.6;
  rectF(c,x0-6,y0-6,cell*12+12,cell*8+12,'#f5fafd',2.4);
  for(let i=0;i<96;i++){const x=x0+(i%12+0.5)*cell,y=y0+(Math.floor(i/12)+0.5)*cell,hit=HIT.find(p=>p[0]===i);disc(c,x,y,cell*0.38,'#e6f1fa',1.2);
    if(hit&&D>=hit[1]){const g=Math.min(1,(D-hit[1]+1)/4);xtal(c,x,y,cell*0.2*g+1,GRN,1.2);}else if(D>2&&(i*31)%7===0){c.fillStyle='rgba(120,120,120,0.35)';c.beginPath();c.arc(x,y,cell*0.22,0,7);c.fill();}}
  const n=HIT.filter(p=>D>=p[1]).length;
  if(!narrow){const bx=w*0.80,by=top+(h-top)*0.46,R=Math.min(w*0.12,(h-top)*0.36);c.beginPath();c.arc(bx,by,R,0,7);c.fillStyle='#e6f1fa';c.fill();pen(c,2.2);c.stroke();
    if(n){xtal(c,bx-R*0.2,by,R*0.32,GRN,2);xtal(c,bx+R*0.35,by+R*0.25,R*0.16,GRN,1.6);}else if(D>2){c.fillStyle='rgba(120,120,120,0.35)';c.beginPath();c.arc(bx,by,R*0.5,0,7);c.fill();}
    txt(c,n?'one drop, under a microscope':'one drop: nothing yet',bx,by+R+fs,fs-2,'center',DMUT);
    line(c,x0+cell*12+10,by,bx-R-4,by,1.2,'#9aa4ab');}
  cap(c,n?(narrow?n+' drops with crystals':'day '+D+': crystals in '+n+' of 96 drops'):(narrow?'waiting':'day '+D+': waiting'),narrow?8:12,narrow?15:19,'left',fs);
},false);
bind('xG',v=>v===0?'the day they are set up':'day '+v,()=>{D=+$('xG').value;const n=HIT.filter(p=>D>=p[1]).length;setT('xGn',n+' of 96');setT('xGw',n?'the best are frozen and sent to the beamline':D>2?'some drops go cloudy: the protein came out as a powder':'every drop is still clear');F.w&&F.draw(F);});
}

// ---------- stop 4: the crystal turns in the beam ----------
if($('xBeamCv')){
let A=0;const SP=mkSpots(7,1.2);
const F=fig('xBeamCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,top=narrow?34:40,
  cy=top+(h-top)*0.5,S=Math.min(narrow?w*0.46:w*0.3,(h-top)*0.86),dx=narrow?w*0.72:w*0.70,sx=narrow?w*0.22:w*0.30;
  line(c,narrow?6:w*0.04,cy,sx,cy,4,RED);tag(c,'X-rays',narrow?8:w*0.04,cy-fs*1.3,'left',fs-1,RED);
  sampleLoop(c,sx,cy-2,narrow?1.0:1.4);c.save();c.translate(sx,cy);c.rotate(A*Math.PI/180);xtal(c,0,0,narrow?5:7,GRN,1.4);c.restore();
  // the spots recorded so far: a pattern for each turn of the crystal, laid one over the other
  const sh=SP.filter((s,i)=>((i*47)%180)<A);c.save();drawPattern(c,dx,cy,S,sh,0,1.2,0);c.restore();
  for(let i=0;i<3;i++){c.globalAlpha=0.12;line(c,sx,cy,dx-S/2,cy-S/2+i*S/2,1.4,INK);}c.globalAlpha=1;
  txt(c,narrow?'detector':'the detector, 16 million pixels',dx,cy+S/2+fs*0.9,fs-2,'center',DMUT);
  cap(c,A<180?(narrow?'turn and record':'the crystal turns; the detector takes image after image'):(narrow?'a full data set':'a full data set, in a few minutes'),narrow?8:12,narrow?15:19,'left',fs);
},true);
bind('xB',v=>v.toFixed(0)+'°',()=>{A=+$('xB').value;setT('xBi',Math.round(A/0.2).toLocaleString('en-US'));setT('xBs',A<180?'spots building up':'enough to work out the structure');F.w&&F.draw(F);});
}

// ---------- stop 5: from the map to the model, and the medicine in it ----------
if($('xSolveCv')){
// The pocket of KRAS where adagrasib sits, from entry 9O0R: every atom of the protein within 6.5 Å of the medicine, and the medicine.
// The map is a wire mesh, the way crystallographic programs draw one: each atom is spread into a round cloud, the clouds are added
// on a grid in three dimensions, and the surface where the sum passes a set level is cut by flat sheets 1.4 Å apart in three directions.
// It is calculated from the measured atoms, as an ideal map would look, not measured; it is worked out once, in the frame of the
// protein, and turns with it. The figure can be turned by dragging it or with the slider.
const AT=[],P=MDD.kras.at,AE=MDD.kras.ae,DR=[],DP=MDD.kras.ada.p;for(let i=0;i<DP.length;i+=3)DR.push([DP[i],DP[i+1],DP[i+2]]);
for(let i=0;i<P.length;i+=3){const p=[P[i]/10,P[i+1]/10,P[i+2]/10];if(DR.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<6.5))AT.push({p,e:AE[i/3]});}
const CTR=cen(DP);
// the bonds of the protein atoms, from their distances
const BD=[];for(let i=0;i<AT.length;i++)for(let k=i+1;k<AT.length;k++){const a=AT[i].p,b=AT[k].p,d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(d<((AT[i].e==='S'||AT[k].e==='S')?1.95:1.75))BD.push([i,k]);}
// the map: protein and medicine together, or the medicine's part alone
function mesh(pts){const g=0.7,sg=1.0,cut=3,kk=1/(2*sg*sg),LV=1.15;let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];pts.forEach(p=>{for(let d=0;d<3;d++){lo[d]=Math.min(lo[d],p[d]-cut);hi[d]=Math.max(hi[d],p[d]+cut);}});
  const n=[0,1,2].map(d=>Math.ceil((hi[d]-lo[d])/g)+1),G=new Float32Array(n[0]*n[1]*n[2]),ix=(i,j,k)=>(k*n[1]+j)*n[0]+i;
  pts.forEach(p=>{const r=[0,1,2].map(d=>[Math.ceil((p[d]-cut-lo[d])/g),Math.floor((p[d]+cut-lo[d])/g)]);
    for(let k=r[2][0];k<=r[2][1];k++){const dz=lo[2]+k*g-p[2],ez=Math.exp(-dz*dz*kk);for(let j=r[1][0];j<=r[1][1];j++){const dy=lo[1]+j*g-p[1],ey=ez*Math.exp(-dy*dy*kk);for(let i=r[0][0];i<=r[0][1];i++){const dx=lo[0]+i*g-p[0];G[ix(i,j,k)]+=ey*Math.exp(-dx*dx*kk);}}}});
  const S=[],at=(i,j,k)=>G[ix(i,j,k)],X=(d,v)=>lo[d]+v*g;
  const sheet=(nu,nv,val,f)=>{for(let v=0;v<nv-1;v++)for(let u=0;u<nu-1;u++){const a=val(u,v),b=val(u+1,v),e=val(u+1,v+1),d=val(u,v+1);if((a>LV)===(b>LV)&&(b>LV)===(e>LV)&&(e>LV)===(d>LV))continue;const p=[];
    if((a>LV)!==(b>LV))p.push([u+(LV-a)/(b-a),v]);if((b>LV)!==(e>LV))p.push([u+1,v+(LV-b)/(e-b)]);if((d>LV)!==(e>LV))p.push([u+(LV-d)/(e-d),v+1]);if((a>LV)!==(d>LV))p.push([u,v+(LV-a)/(d-a)]);
    for(let m=0;m+1<p.length;m+=2)S.push(...f(p[m][0],p[m][1]),...f(p[m+1][0],p[m+1][1]));}};
  for(let k=0;k<n[2];k+=2)sheet(n[0],n[1],(u,v)=>at(u,v,k),(u,v)=>[X(0,u),X(1,v),X(2,k)]);
  for(let j=0;j<n[1];j+=2)sheet(n[0],n[2],(u,v)=>at(u,j,v),(u,v)=>[X(0,u),X(1,j),X(2,v)]);
  for(let i=0;i<n[0];i+=2)sheet(n[1],n[2],(u,v)=>at(i,u,v),(u,v)=>[X(0,i),X(1,u),X(2,v)]);
  return new Float32Array(S);}
// the whole map; the part of it the protein explains; and the part it does not, which is the medicine's
const MALL=mesh(AT.map(a=>a.p).concat(DR)),MPRO=mesh(AT.map(a=>a.p)),MDRUG=mesh(DR);
let S=0,YAW=0,PIT=0,ROCK=false,ROFF=0,ZOOM=1;
const ECOL={C:'#9aa4ab',N:'#2f6db5',O:'#d8412f',S:'#d9a514'};
const F=fig('xSolveCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,top=narrow?34:40,
  s=ZOOM*(narrow?Math.min(w*0.9,(h-top)*0.9):Math.min(w*0.55,(h-top)*0.95))/30,x=narrow?w*0.5:w*0.40,y=top+(h-top)*0.5,
  cy_=Math.cos(YAW+ROFF),sy=Math.sin(YAW+ROFF),cp=Math.cos(PIT),sp=Math.sin(PIT),
  R=p=>{const a=p[0]-CTR[0],b=p[1]-CTR[1],d=p[2]-CTR[2],x1=a*cy_+d*sy,z1=-a*sy+d*cy_,y2=b*cp-z1*sp,z2=b*sp+z1*cp;return [x+x1*s,y-y2*s,z2];};
  c.save();c.beginPath();c.rect(0,top-4,narrow?w:w*0.70,h-top+4);c.clip();
  // the rest of KRAS, as a thin faint line through its alpha carbons, so that the pocket is seen in its protein
  c.save();c.globalAlpha=0.5;pen(c,Math.max(1.5,s*0.12),'#b9c6d2');c.lineJoin='round';KSEG.forEach(g=>{c.beginPath();g.P.forEach((p,i)=>{const q=R(p);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});c.stroke();});c.restore();
  // the map: near lines darker than far ones
  const drawMesh=(M,col,k,lw=1)=>{c.save();c.lineWidth=Math.max(0.7,s*0.05)*lw;c.strokeStyle=col;[0.25,0.5,0.9].forEach((al,b)=>{c.globalAlpha=al*k;c.beginPath();
    for(let i=0;i<M.length;i+=6){const A=R([M[i],M[i+1],M[i+2]]),B=R([M[i+3],M[i+4],M[i+5]]),z=(A[2]+B[2])/2,bb=z<-3?0:z<3?1:2;if(bb!==b)continue;c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);}c.stroke();});c.restore();};
  // first the whole map; once the protein is built, the map it explains in blue and the patch it does not explain in green
  if(S===0)drawMesh(MALL,'#2f6db5',1);
  if(S>=1)drawMesh(MPRO,'#2f6db5',S===1?0.8:0.5);
  // the model: the protein's atoms as sticks, sorted far to near
  if(S>=1){const Q=AT.map(a=>R(a.p)),B=BD.map(([i,k])=>[i,k,(Q[i][2]+Q[k][2])/2]).sort((u,v)=>u[2]-v[2]);c.save();c.lineCap='round';
    B.forEach(([i,k])=>{const a=Q[i],b=Q[k],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;const lw=Math.max(1.8,0.17*Math.min(s,1.5*s/ZOOM));line(c,a[0],a[1],b[0],b[1],lw+1.6,INK);line(c,a[0],a[1],mx,my,lw,ECOL[AT[i].e]||'#9aa4ab');line(c,mx,my,b[0],b[1],lw,ECOL[AT[k].e]||'#9aa4ab');});c.restore();}
  // the medicine: in the map at first, an empty blob in the model, then fitted into it
  let ty=1e9;AT.forEach(a=>{ty=Math.min(ty,R(a.p)[1]);});ty=Math.max(top+fs*0.9,ty-fs*1.2);const pc=R(CTR);
  if(S===1){drawMesh(MDRUG,'#1f9d45',1,1.8);line(c,pc[0],pc[1],pc[0]+s*3,ty+fs*0.5,1.4);tag(c,narrow?'map with nothing in it':'green: map with nothing built into it yet',pc[0]+s*3,ty,'center',fs-1,'#2f7a45');}
  if(S===2){const b=drawLig(c,MDD.kras.ada,R,Math.min(s,1.5*s/ZOOM),DRUG);drawMesh(MDRUG,'#1f9d45',0.9,1.5);line(c,b[0],b[1],b[0]+s*3,ty+fs*0.5,1.4);tag(c,narrow?'adagrasib':'adagrasib, fitted into the green map',b[0]+s*3,ty,'center',fs-1,'#b85a0c');}
  c.restore();
  if(!narrow){const k=w*0.82;[['the map','where the electrons are'],['the model','atoms fitted into the map'],['the answer','where the medicine sits']].forEach(([a,b],i)=>{const yy=top+(h-top)*(0.25+0.22*i);
    c.globalAlpha=i===S?1:0.35;txt(c,a,k,yy,fs+1,'center',INK);txt(c,b,k,yy+fs*1.2,fs-2,'center',DMUT);c.globalAlpha=1;});
    txt(c,'drag to turn it, pinch to zoom',k,h-fs*1.2,fs-2,'center',DMUT);}
  cap(c,['the map, calculated from the spots','the protein, built into the map','wow: the medicine in its pocket'][S],narrow?8:12,narrow?15:19,'left',fs);
},false);
choice('xS',x=>{S=+x;setT('xSw',['a mesh drawn round the electrons, in the pocket','the protein built in; a patch of map, in green, is left over','adagrasib fits the green patch'][S]);F.w&&F.draw(F);});
bind('xT',v=>v.toFixed(0)+'°',()=>{YAW=+$('xT').value*Math.PI/180;F.w&&F.draw(F);});
// rocking: the view swings 25° each way and back, about every four seconds, on top of wherever it has been turned to
choice('xR',x=>{ROCK=x==='1';if(ROCK){const t0=performance.now(),step=now=>{if(!ROCK){ROFF=0;F.w&&F.draw(F);return;}ROFF=0.44*Math.sin((now-t0)/4000*2*Math.PI);F.w&&F.draw(F);requestAnimationFrame(step);};requestAnimationFrame(step);}});
// drag to turn: across turns it about the upright axis, up and down (with a mouse) tilts it. Two fingers pinch to zoom, and so does
// pinching on a trackpad (the browser reports it as the wheel with the control key); the ordinary wheel still scrolls the page
{const cv=$('xSolveCv'),pts=new Map();let d=null,pz=null;cv.style.touchAction='pan-y';
 const setZ=z=>{ZOOM=Math.max(1,Math.min(4,z));$('xZ').value=ZOOM.toFixed(2);const o=$('xZO');if(o)o.textContent=ZOOM.toFixed(1)+'×';F.w&&F.draw(F);};
 cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);
   if(pts.size===2){const [a,b]=[...pts.values()];pz={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:ZOOM};d=null;}else d={x:e.clientX,y:e.clientY,yaw:YAW,pit:PIT};});
 cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
   if(pz&&pts.size===2){const [a,b]=[...pts.values()];setZ(pz.z*Math.hypot(a[0]-b[0],a[1]-b[1])/Math.max(1,pz.d));return;}
   if(!d)return;YAW=d.yaw+(e.clientX-d.x)*0.012;PIT=Math.max(-1.2,Math.min(1.2,d.pit+(e.clientY-d.y)*(e.pointerType==='mouse'?0.012:0)));
   let v=Math.round(((YAW*180/Math.PI+540)%360)-180);$('xT').value=v;const o=$('xTO');if(o)o.textContent=v+'°';F.w&&F.draw(F);});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pz=null;if(!pts.size)d=null;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();setZ(ZOOM*Math.exp(-e.deltaY*0.01));},{passive:false});
 bind('xZ',v=>v.toFixed(1)+'×',()=>{ZOOM=+$('xZ').value;F.w&&F.draw(F);});}
}
capK();
})();
