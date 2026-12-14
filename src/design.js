// ---------- the guide "What is protein design?" (Introductory level) ----------
// Four stops, one figure and one control at each. The script is the drawing kit, introkit.js, mbdata.js (myoglobin) and this file.
const GMU='#52606b',gsm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
function letters(c,x,y,S,fs){rectF(c,x-S/2,y-S/2,S,S,WHITE,2.4);c.save();c.beginPath();c.rect(x-S/2+1,y-S/2+1,S-2,S-2);c.clip();const n=Math.max(6,Math.floor(S/(fs+4))),ch=S/n;for(let i=0;i<n*n&&i<MB.seq.length;i++)txt(c,MB.seq[i],x-S/2+(i%n+0.5)*ch,y-S/2+(Math.floor(i/n)+0.5)*ch,Math.max(10,ch*0.7),'center',INK);c.restore();}
// the two directions: from the order of the links to the shape (prediction), and from a wanted shape to an order (design)
function twoWay(c,w,h,dir,narrow,fs,top){const S=narrow?Math.min(w*0.4,(h-top)*0.34):Math.min(w*0.22,(h-top)*0.7),ax=narrow?w*0.5:w*0.22,ay=narrow?top+S/2+16:top+(h-top)*0.52,bx=narrow?w*0.5:w*0.76,by=narrow?h-S*0.62-30:ay,s=S*1.2/46;
  letters(c,ax,ay,S,fs);drawMb.noHeme=true;drawMb(c,bx,by,s);drawMb.noHeme=false;
  txt(c,narrow?'the order of the links':'the order of the amino acids',ax,ay-S/2-(narrow?11:13),fs-1,'center',GMU);txt(c,'the folded shape',bx,by+S*0.62+(narrow?16:6),fs-1,'center',GMU);
  const A=narrow?[w*0.5,ay+S/2+8,w*0.5,by-S*0.52]:[ax+S/2+16,ay,bx-S*0.66,by];if(dir)arrow(c,A[2],A[3],A[0],A[1],ORG,3.2,10);else arrow(c,A[0],A[1],A[2],A[3],BLUE,3.2,10);
  if(!narrow)tag(c,dir?'design: which order would fold to this shape?':'prediction: what shape does this order fold to?',(A[0]+A[2])/2,A[1]-18,'center',fs-1,dir?ORG:BLUE);}

if($('designHeroCv')){
fig('designHeroCv',w=>w<560?0.9:2.7,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,dir=Math.floor((t%10)/5);twoWay(c,w,h,dir,narrow,fs,narrow?34:40);
  cap(c,dir?'design runs the other way':'nature: the order sets the shape',narrow?8:12,narrow?15:19,'left',fs);});
}

const MBH=MB.ca.map((p,i)=>MB.helices.some(([a,b])=>i+1>=a&&i+1<=b));
// a straight-out chain, folded back and forth in rows, the same size as the folded protein: where the prediction starts
const STRETCH=MB.ca.map((p,i)=>{const per=14,r=Math.floor(i/per),q=i%per,x=(r%2?per-1-q:q)*3.8-24.7,y=26-r*5.2;return [x,y,0];});
// the part kept for the job in the design movie: helices E and F, which hold the heme in myoglobin (amino acids 58 to 77 and 86 to 94)
const MOTIF=i=>(i>=57&&i<=76)||(i>=85&&i<=93);
// the noise each amino acid starts from in the design movie, fixed so the picture does not flicker
const NOISE=(()=>{const r=rng(29);return MB.ca.map(()=>[r()-0.5,r()-0.5,r()-0.5].map(v=>v*2));})();
// the orders of amino acids that the design proposes: the part kept for the job is the same in every one, the rest differs
const SEQS=(()=>{const r=rng(41),hx='AAELLKKEERRIQLAEK',lp='GGSNDPTKEG',out=[];for(let n=0;n<5;n++){let s='';for(let i=0;i<MB.seq.length;i++)s+=MOTIF(i)?MB.seq[i]:(MBH[i]?hx:lp)[Math.floor(r()*(MBH[i]?hx:lp).length)];out.push(s);}return out;})();
const W0=45,W1=71;   // the window of amino acids shown for each proposed order: 46 to 71, with the part kept for the job in orange

// ---------- stop 1: prediction and design, as two short movies ----------
if($('gDirCv')){
let D=0,T0=0,TN=0;
const F=fig('gDirCv',w=>w<560?0.78:2.3,f=>{const {ctx:c,w,h,t}=f;TN=t;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,u=playing?t-T0:99;
  // where things go: the letters (or the proposed orders) on one side, the chain on the other
  const top=narrow?40:46,S=narrow?Math.min(w*0.86,(h-top)*0.46):Math.min(w*0.38,(h-top)*0.82),ax=narrow?w*0.5:w*0.25,ay=narrow?top+14+S*0.27:top+(h-top)*0.5,
    bx=narrow?w*0.5:w*0.74,by=narrow?h*0.69:top+(h-top)*0.5,s=(narrow?Math.min(w*0.8,h*0.42):Math.min(w*0.4,(h-top)*0.9))/60,T=p=>[bx+p[0]*s,by-p[1]*s,p[2]];
  if(D===0){const L=MB.seq.length,nl=Math.min(L,Math.floor(L*Math.max(0,Math.min(1,u/2)))),k=gsm((u-3)/4.5);
    // the order of the amino acids, typed out, then the chain folding from straight out into its shape
    const bw=narrow?S:S*0.92,cols=18,ch=bw/cols,rows=Math.ceil(L/cols),bh=rows*ch,y0=ay-bh/2;rectF(c,ax-bw/2-4,y0-4,bw+8,bh+8,WHITE,2);
    for(let i=0;i<nl;i++)txt(c,MB.seq[i],ax-bw/2+(i%cols+0.5)*ch,y0+(Math.floor(i/cols)+0.5)*ch,Math.max(9,ch*0.72),'center',INK);
    txt(c,narrow?'the order of the amino acids':'the order of the amino acids, as the program reads it',ax,y0-(narrow?12:16),fs-1,'center',GMU);
    if(u>2){const P=MB.ca.map((p,i)=>{const a=STRETCH[i],wob=(1-k)*1.4*Math.sin(t*2+i*0.7);return [a[0]+(p[0]-a[0])*k,a[1]+(p[1]-a[1])*k+wob,a[2]+(p[2]-a[2])*k];});gTube(c,P,MBH.map(x=>x&&k>0.5),T,s,null);}
    if(!narrow){const x0=ax+bw/2+14,x1=bx-30*s;arrow(c,x0,ay,x1,ay,BLUE,3.2,10);}
    cap(c,narrow?(u<2?'1  given the order':u<7.5?'2  it works out the fold':'3  one order, one shape'):(u<2?'1  the program is given the order of the amino acids':u<7.5?'2  and works out how it folds':'3  one order in, one shape out'),narrow?8:12,narrow?15:19,'left',fs);
  }else{const kn=gsm((u-1.5)/5.5),sig=22*Math.pow(1-kn,1.6),nseq=Math.max(0,Math.min(5,Math.floor((u-7.2)/0.9)+1));
    // 1: the part that does the job. 2: a backbone around it, refined out of noise. 3: orders of amino acids that should fold into it
    const P=MB.ca.map((p,i)=>{if(MOTIF(i))return p;const a=NOISE[i],th=t*0.9+i;return [p[0]+sig*(a[0]*Math.cos(th)-a[1]*Math.sin(th)),p[1]+sig*(a[0]*Math.sin(th)+a[1]*Math.cos(th)),p[2]+sig*a[2]];});
    if(u>1.5&&sig>4){c.save();c.globalAlpha=Math.min(1,(u-1.5)*1.5);P.forEach((p,i)=>{if(MOTIF(i))return;const q=T(p);disc(c,q[0],q[1],Math.max(1.6,0.55*s),'#9aa7b3',0.8);});c.restore();}
    const mot=MB.ca.map((p,i)=>MOTIF(i)?i:-1).filter(i=>i>=0);
    if(sig<=4){gTube(c,P,MBH,T,s,i=>MOTIF(i)?ORG:null,null,i=>MOTIF(i)?40:0);}else{[[57,76],[85,93]].forEach(([a,b])=>gTube(c,MB.ca.slice(a,b+1),MB.ca.slice(a,b+1).map(()=>true),T,s,()=>ORG));}
    // the proposed orders, one line each, showing amino acids 44 to 72
    const bw=narrow?w*0.9:w*0.44,nw=W1-W0,ch=bw/nw,y0=ay-(narrow?S*0.2:2.5*ch*2.1);
    txt(c,u<7.2?(narrow?'proposed orders appear here':'the orders the design proposes will appear here'):(narrow?'proposed orders, amino acids 46 to 71':'proposed orders of amino acids, numbers 46 to 71'),ax,y0-(narrow?12:16),fs-1,'center',GMU);
    for(let n=0;n<nseq;n++){const yy=y0+(n+0.5)*ch*2.1;rectF(c,ax-bw/2-3,yy-ch*0.95,bw+6,ch*1.9,WHITE,1.2);for(let i=W0;i<W1;i++)txt(c,SEQS[n][i],ax-bw/2+(i-W0+0.5)*ch,yy+1,Math.max(9,ch*0.78),'center',MOTIF(i)?'#b85a0c':INK);}
    if(!narrow){const x0=bx-30*s,x1=ax+bw/2+14;if(u>7)arrow(c,x0,ay,x1,ay,ORG,3.2,10);}
    if(nseq>0)txt(c,narrow?'orange: kept the same':'orange: the part that does the job, the same in every order',ax,y0+(nseq+0.2)*ch*2.1+(narrow?10:12),fs-2,'center','#b85a0c');
    cap(c,narrow?(u<1.5?'1  the part that does the job':u<7.2?'2  a backbone, out of noise':'3  orders that should fold into it'):(u<1.5?'1  start from the part that does the job':u<7.2?'2  a backbone grows around it, out of noise':'3  many orders of amino acids that should fold into it'),narrow?8:12,narrow?15:19,'left',fs);}
});
choice('gD',x=>{D=+x;T0=TN;setT('gDs',D?'a part that should do a job, and the shape around it':'one order of amino acids');setT('gDe',D?'many orders of amino acids that should fold into that shape':'the shape that order folds into');F.w&&F.draw(F);});
}

// ---------- stop 2: many designs, few that work ----------
// the small drawing in each square: the designed enzyme of the last stop (entry 9CTE), seen flat, scaled to fit a square one unit across
const MINI=(()=>{const d=DD.enz.ch[0],P=[];for(let i=0;i<d.p.length;i+=3)P.push([d.p[i]/10,-d.p[i+1]/10]);let m=0;P.forEach(p=>m=Math.max(m,Math.abs(p[0]),Math.abs(p[1])));return P.map(p=>[p[0]/m,p[1]/m]);})();
if($('gTryCv')){
let S=0,T0=0,TN=0;const r=rng(13),OK=[];for(let i=0;i<69;i++)OK.push(false);let n=0;while(n<13){const k=Math.floor(r()*69);if(!OK[k]){OK[k]=true;n++;}}
const F=fig('gTryCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h,t}=f;TN=t;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,cols=narrow?10:23,rows=Math.ceil(69/cols),bw=narrow?w*0.9:w*0.9,sp=bw/cols,x0=(w-bw)/2,y0=narrow?50:h*0.5-rows*sp/2+14,
    shown=S===0?0:playing?Math.min(69,Math.floor((t-T0)*30)):69;let good=0,bad=0;
  for(let i=0;i<69;i++){const x=x0+(i%cols+0.5)*sp,y=y0+(Math.floor(i/cols)+0.5)*sp,res=i<shown,ok=OK[i],q=sp*0.4,mini=col=>{const an=i*2.39,cs=Math.cos(an),sn=Math.sin(an),k=q*0.82;c.save();c.lineJoin='round';c.lineCap='round';pen(c,Math.max(1.1,sp*0.045),col);c.beginPath();MINI.forEach((p,j)=>{const X=x+(p[0]*cs-p[1]*sn)*k,Y=y+(p[0]*sn+p[1]*cs)*k;j?c.lineTo(X,Y):c.moveTo(X,Y);});c.stroke();c.restore();};c.beginPath();c.roundRect(x-q,y-q,2*q,2*q,sp*0.16);
    if(!res){c.fillStyle='#e7f0f8';c.fill();pen(c,1.4);c.stroke();mini('#2f6db5');continue;}
    if(ok){good++;c.fillStyle='#d9efd5';c.fill();pen(c,3,'#2f7a45');c.stroke();mini('#2f7a45');const bx=x+q*0.62,by=y-q*0.62,br=Math.max(6,q*0.36);disc(c,bx,by,br,'#5aa469',1.6);pen(c,Math.max(1.6,br*0.28),'#fff');c.beginPath();c.moveTo(bx-br*0.45,by);c.lineTo(bx-br*0.1,by+br*0.38);c.lineTo(bx+br*0.5,by-br*0.4);c.stroke();}
    else{bad++;c.fillStyle='#f2f3f4';c.fill();pen(c,1,'#c3cad0');c.stroke();mini('#c3cad0');}}
  if(!narrow)txt(c,'each square is one designed enzyme',x0+bw,y0-14,fs-1,'right',GMU);else txt(c,'each square: one design',x0+bw,y0-12,fs-2,'right',GMU);
  if(S){const ty=y0+rows*sp+(narrow?22:26);c.beginPath();c.roundRect(x0,ty-12,24,24,5);c.fillStyle='#5aa469';c.fill();pen(c,2);c.stroke();txt(c,good+' worked',x0+32,ty,fs+1,'left');c.beginPath();c.roundRect(x0+(narrow?w*0.42:w*0.2),ty-12,24,24,5);c.fillStyle='#eef0f2';c.fill();pen(c,1,'#b9c2c9');c.stroke();txt(c,bad+' did not',x0+(narrow?w*0.42:w*0.2)+32,ty,fs+1,'left',GMU);}
  cap(c,S?(narrow?'made and tested':'made in the laboratory and tested'):(narrow?'69 designs':'69 designs from the computer'),narrow?8:12,narrow?15:19,'left',fs);
});
choice('gT',x=>{if(+x!==S){S=+x;T0=TN;}setT('gTn',S?'13 of 69':'not yet known');F.w&&F.draw(F);});
}

// ---------- stop 3: the design and the measurement ----------
if($('gCheckCv')){
let OFF=1.2;
// a smooth pattern of differences along the chain, made up for the picture, and scaled so that its root-mean-square size is the value of the slider
const DV=MB.ca.map((p,i)=>[Math.cos(i*0.13)+0.6*Math.sin(i*0.05+1),Math.sin(i*0.11+2)+0.5*Math.cos(i*0.04),0.8*Math.sin(i*0.09)]),DR=Math.sqrt(DV.reduce((a,v)=>a+v[0]*v[0]+v[1]*v[1]+v[2]*v[2],0)/DV.length);
const F=fig('gCheckCv',w=>w<560?0.85:2.4,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,s=Math.min(w*(narrow?0.86:0.44),h*(narrow?0.7:0.82))/48,cx=narrow?w/2:w*0.36,cy=narrow?h*0.46:h*0.54,T=p=>[cx+p[0]*s,cy-p[1]*s,p[2]];
  drawMb.noHeme=true;drawMb(c,cx,cy,s);drawMb.noHeme=false;
  // the design: the same chain, moved by the differences, drawn as a thin orange line over the tube so that both can be seen
  const k=OFF/DR,P=MB.ca.map((p,i)=>[p[0]+k*DV[i][0],p[1]+k*DV[i][1],p[2]+k*DV[i][2]]),Q=[];
  for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];for(let q=0;q<4;q++){const t=q/4,t2=t*t,t3=t2*t;Q.push([0,1].map(d=>0.5*(2*p1[d]+(-p0[d]+p2[d])*t+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*t2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*t3)));}}
  c.save();c.lineJoin='round';c.lineCap='round';pen(c,Math.max(3,0.55*s),'#fff');c.beginPath();Q.forEach((p,i)=>{const x=cx+p[0]*s,y=cy-p[1]*s;i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();
  pen(c,Math.max(1.6,0.32*s),ORG);c.stroke();c.restore();
  const lx=narrow?w*0.08:w*0.68,ly=narrow?h-48:h*0.4,gap=fs+14;line(c,lx,ly,lx+26,ly,3,ORG);txt(c,'the design',lx+34,ly,fs,'left');line(c,lx,ly+gap,lx+26,ly+gap,7,'#7ea3d6');txt(c,'the measured structure',lx+34,ly+gap,fs,'left');
  cap(c,OFF<=1.5?'a design that came true':OFF<=3?'close':OFF<=5?'parts out of place':'not what was designed',narrow?8:12,narrow?15:19,'left',fs);
},false);
bind('gO',v=>v.toFixed(1)+' Å',()=>{OFF=+$('gO').value;setT('gOv',OFF<=1.5?'the protein folded as designed':OFF<=3?'the fold is right, some details are off':OFF<=5?'some parts are out of place':'the chain did not fold the way it was designed');F.w&&F.draw(F);});
}

// ---------- stop 4: what designed proteins are for, drawn from their measured structures ----------
// unpack a chain: points in ångströms, split where the chain has a gap
function ddChain(d){const P=[];for(let i=0;i<d.p.length;i+=3)P.push([d.p[i]/10,d.p[i+1]/10,d.p[i+2]/10]);const cuts=[0].concat(d.g||[],[P.length]),out=[];
  for(let k=0;k<cuts.length-1;k++){const a=cuts[k],b=cuts[k+1];if(b-a>1)out.push({P:P.slice(a,b),s:d.s.slice(a,b),off:a});}return out;}
const SHADE={b:['#7ea3d6','#c6d9f0'],y:['#e0a91c','#fbe3a0'],g:['#8d979e','#d5dbdf'],e:['#5aa469','#bfe0b4']};
function ddTube(c,d,T,s,pal,lift,hi){ddChain(d).forEach(seg=>{const H=[...seg.s].map(x=>x==='H');
  gTube(c,seg.P,H,T,s,i=>{const z=T(seg.P[i])[2],k=Math.max(0,Math.min(1,0.5+0.5*(z+14)/28)),ii=i+seg.off,p=hi&&ii>=hi[0]&&ii<=hi[1]?SHADE.y:seg.s[i]==='E'&&pal!=='y'?SHADE.e:seg.s[i]==='H'?SHADE[pal]:(pal==='y'?SHADE.y:SHADE.g);return mbMix(p[0],p[1],k);},null,lift);});}
if($('gUseCv')){
let U=0;const SAY=[['enzyme','an enzyme that holds a ring with an iron atom at its center, much like the heme of myoglobin, and was designed to speed up a chemical reaction that nature does not use'],
  ['binder','a small designed protein (yellow) gripping one chosen protein, here part of a receptor on the surface of immune cells, as an antibody would'],
  ['cage','60 copies each of two designed proteins (blue and yellow) that lock together by themselves into a hollow shell about 25 millionths of a millimeter across'],
  ['switch','six helices; the last, the latch (yellow), can be pushed aside by a second designed protein, the key, which uncovers a hidden piece of the latch']];
const CAGE=(()=>{const D=DD.cage,out=[];D.ops.forEach(o=>D.ch.forEach(d=>{const P=[];for(let i=0;i<d.p.length;i+=3){const x=d.p[i]/10,y=d.p[i+1]/10,z=d.p[i+2]/10;P.push([o[0]*x+o[1]*y+o[2]*z+o[9],o[3]*x+o[4]*y+o[5]*z+o[10],o[6]*x+o[7]*y+o[8]*z+o[11]]);}out.push({P,k:d.k});}));return out;})();
const F=fig('gUseCv',w=>w<560?0.9:2.3,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,a=0.35*Math.sin(t*0.25)+(U===2?t*0.12:0),ca=Math.cos(a),sa=Math.sin(a),cx=w*(narrow?0.5:0.46),cy=h*(narrow?0.55:0.54);
  // each structure turns slowly: about the upright axis, and the long switch about its own length
  const rotY=(s)=>p=>[cx+(p[0]*ca+p[2]*sa)*s,cy-p[1]*s,-p[0]*sa+p[2]*ca],rotX=(s)=>p=>[cx+p[0]*s,cy-(p[1]*ca-p[2]*sa)*s,p[1]*sa+p[2]*ca];
  if(U===0){const s=Math.min(w*(narrow?0.84:0.5),h*0.8)/(narrow?54:40),T=rotY(s);ddTube(c,DD.enz.ch[0],T,s,'b');
    const L=DD.enz.lig,Q=[];for(let i=0;i<L.p.length;i+=3)Q.push(T([L.p[i]/10,L.p[i+1]/10,L.p[i+2]/10]));
    c.save();c.lineCap='round';L.b.forEach(([i,j])=>{line(c,Q[i][0],Q[i][1],Q[j][0],Q[j][1],Math.max(2.5,0.55*s)+2,INK);});L.b.forEach(([i,j])=>{line(c,Q[i][0],Q[i][1],Q[j][0],Q[j][1],Math.max(2.5,0.55*s),'#ee8a2b');});c.restore();
    Q.forEach((q,i)=>{if(L.e[i]==='FE')disc(c,q[0],q[1],Math.max(4,0.9*s),RED,1.6);});
    if(!narrow){const fe=Q[L.e.indexOf('FE')];tag(c,'the ring it holds, with its iron atom (red)',Math.min(w-20,fe[0]+70),fe[1]-h*0.3,'left',fs-1);line(c,fe[0]+8,fe[1]-8,Math.min(w-20,fe[0]+70),fe[1]-h*0.3+10,1.4,INK);}}
  if(U===1){const s=Math.min(w*(narrow?0.84:0.5),h*0.8)/70,T=rotY(s);ddTube(c,DD.bind.ch[0],T,s,'g');ddTube(c,DD.bind.ch[1],T,s,'y',()=>30);
    if(!narrow){tag(c,'the target: part of a receptor on immune cells',w*0.72,h*0.3,'left',fs-1);tag(c,'the designed binder',w*0.72,h*0.3+fs+18,'left',fs-1,'#9a6a00');}}
  if(U===2){const s=Math.min(w*0.86,h*0.86)/255,T=rotY(s),L=CAGE.map(g=>{let z=0;const Q=g.P.map(p=>{const q=T(p);z+=q[2];return q;});return {Q,k:g.k,z:z/Q.length};}).sort((u,v)=>u.z-v.z);
    c.save();c.lineCap='round';c.lineJoin='round';L.forEach(g=>{const k=Math.max(0,Math.min(1,0.5+0.5*g.z/110)),col=g.k?mbMix('#e0a91c','#fbe3a0',k):mbMix('#7ea3d6','#c6d9f0',k);
      c.beginPath();g.Q.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=INK;c.lineWidth=Math.max(2.2,2.6*s)+1.6;c.stroke();c.strokeStyle=col;c.lineWidth=Math.max(2.2,2.6*s);c.stroke();});c.restore();
    if(!narrow)tag(c,'measured on 24-ID-C',w*0.74,h*0.82,'left',fs-1);}
  if(U===3){const s=Math.min(w*(narrow?0.9:0.62),h*1.6)/80,T=rotX(s);ddTube(c,DD.sw.ch[0],T,s,'b',null,DD.sw.latch);
    if(!narrow){const d=DD.sw.ch[0],m=Math.round((DD.sw.latch[0]+DD.sw.latch[1])/2),q=T([d.p[3*m]/10,d.p[3*m+1]/10,d.p[3*m+2]/10]);tag(c,'the latch',q[0],q[1]+(q[1]>cy?1:-1)*h*0.28,'center',fs-1,'#9a6a00');}}
  cap(c,'a designed '+SAY[U][0],narrow?8:12,narrow?15:19,'left',fs);
});
choice('gU',x=>{U=+x;setT('gUw',SAY[U][1]);F.w&&F.draw(F);});
}
capK();
})();
