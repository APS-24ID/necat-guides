// ---------- the guide "Why do we still measure protein structures?" (Introductory level) ----------
// Four stops, one figure and one control at each. The script is the drawing kit, introkit.js, mbdata.js (myoglobin) and this file.
const YMUT='#52606b',YSP=mkSpots(14,1.4),YR=rng(21),YPART=(()=>{const P=[];for(let i=0;i<40;i++)P.push([YR(),YR(),YR()*6.28,0.7+0.5*YR()]);return P;})();
const mbPlain=(c,x,y,s,heme)=>{drawMb.noHeme=!heme;drawMb(c,x,y,s);drawMb.noHeme=false;};
// one way to a structure: what goes in on the left, what comes out on the right. m: 0 X-rays and a crystal, 1 the electron microscope, 2 prediction
// how far myoglobin reaches in the default view, in angstroms: drawMb puts the origin of the coordinates at the point it is
// given, not the middle of the drawing, so the figures place it by these edges instead
const MBB=(()=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;MB.ca.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,-p[1]);y1=Math.max(y1,-p[1]);});return {x0,x1,y0,y1};})();
// one way to a structure: what goes in on the left, what comes out on the right. m: 0 X-rays and a crystal, 1 the electron microscope, 2 prediction
function yway(c,w,h,m,narrow,fs,top){const S=narrow?Math.min(w*0.4,(h-top)*0.36):Math.min(w*0.24,(h-top)*0.74),ax=narrow?w*0.27:w*0.2,ay=narrow?top+S/2+18:top+(h-top)*0.5;
  // the protein: as large as fits, with room for the line of text under it, centered by its own edges
  const pw=MBB.x1-MBB.x0+5,ph=MBB.y1-MBB.y0+5,lab=fs*1.9,
    zt=narrow?ay+S/2+28:top+6,zb=h-6-lab,zx0=narrow?w*0.06:w*0.52,zx1=narrow?w*0.94:w*0.96,
    s=Math.min(S*1.25/46,(zb-zt)/ph,(zx1-zx0)/pw),bx=narrow?w*0.5:w*0.74,by=(zt+zb)/2,
    ox=bx-(MBB.x0+MBB.x1)/2*s,oy=by-(MBB.y0+MBB.y1)/2*s,left=ox+(MBB.x0-2.5)*s,topP=oy+(MBB.y0-2.5)*s,bottom=oy+(MBB.y1+2.5)*s;
  rectF(c,ax-S/2,ay-S/2,S,S,m===1?'#3a4148':WHITE,2.4);
  if(m===0){YSP.forEach(p=>{c.fillStyle='rgba(27,27,27,'+Math.min(1,0.35+p.s).toFixed(2)+')';c.beginPath();c.arc(ax+p.x*S/2*0.95,ay+p.y*S/2*0.95,(0.8+1.9*p.s)*Math.max(0.6,S/260),0,7);c.fill();});}
  if(m===1){c.save();c.beginPath();c.rect(ax-S/2+1,ay-S/2+1,S-2,S-2);c.clip();YPART.forEach(p=>{c.save();c.translate(ax-S/2+p[0]*S,ay-S/2+p[1]*S);c.rotate(p[2]);c.beginPath();c.ellipse(0,0,S*0.045*p[3],S*0.03*p[3],0,0,7);c.fillStyle='rgba(215,222,228,.5)';c.fill();c.restore();});
    for(let i=0;i<260;i++){c.fillStyle='rgba(255,255,255,'+(0.05+0.1*((i*37)%7)/7).toFixed(2)+')';c.fillRect(ax-S/2+((i*97)%101)/101*S,ay-S/2+((i*61)%103)/103*S,2,2);}c.restore();}
  if(m===2){c.save();c.beginPath();c.rect(ax-S/2+1,ay-S/2+1,S-2,S-2);c.clip();const cols=Math.max(6,Math.floor(S/(fs+3))),ch=S/cols;for(let i=0;i<cols*cols&&i<MB.seq.length;i++)txt(c,MB.seq[i],ax-S/2+(i%cols+0.5)*ch,ay-S/2+(Math.floor(i/cols)+0.5)*ch,Math.max(10,ch*0.72),'center',INK);c.restore();}
  txt(c,['spots from a crystal','thousands of faint pictures','the order of the amino acids'][m],ax,ay-S/2-(narrow?11:13),fs-1,'center',YMUT);
  // the arrow runs from the box to just short of the protein, level with the middle of both
  if(narrow)arrow(c,w*0.5,ay+S/2+6,w*0.5,topP-6,INK,2.4,8);else arrow(c,ax+S/2+14,(ay+by)/2,left-10,(ay+by)/2,INK,2.6,9);
  if(m===1){c.save();c.filter='blur('+Math.max(1.5,s*0.9).toFixed(1)+'px)';mbPlain(c,ox,oy,s,true);c.restore();}else mbPlain(c,ox,oy,s,m===0);
  txt(c,['measured, in fine detail','measured, a little less sharp','predicted: the chain alone'][m],bx,Math.min(h-8,bottom+fs*1.1),fs-1,'center',YMUT);}

// ---------- opening figure: three ways to one structure ----------
if($('whyHeroCv')){
fig('whyHeroCv',w=>w<560?0.9:2.7,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,m=Math.floor((t%15)/5);
  yway(c,w,h,m,narrow,fs,narrow?34:40);cap(c,['measured with X-rays','measured with electrons','predicted by computer'][m],narrow?8:12,narrow?15:19,'left',fs);});
}

// ---------- stop 1: three ways ----------
if($('yWaysCv')){
let M=0;const SAY=[['a crystal of the protein','a map with the finest detail, for molecules of any size'],['a thin frozen film of the protein, with no crystal','a map of large molecules and assemblies'],['only the order of the amino acids','a likely shape for the chain, in minutes']];
const F=fig('yWaysCv',w=>w<560?0.9:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15;yway(c,w,h,M,narrow,fs,narrow?16:20);},false);
choice('yW',x=>{M=+x;setT('yWn',SAY[M][0]);setT('yWg',SAY[M][1]);F.w&&F.draw(F);});
}

// ---------- stop 2: what a prediction leaves out ----------
if($('yPredCv')){
let M=0;
const F=fig('yPredCv',w=>w<560?0.95:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,s=Math.min(w*(narrow?0.86:0.44),h*0.84)/46,cx=narrow?w/2:w*0.36,cy=h*(narrow?0.5:0.53);
  mbPlain(c,cx,cy,s,M===1);
  if(M===1){const f=mbFe(cx,cy,s);disc(c,f[0],f[1],Math.max(4,s),ORG,1.6);tag(c,narrow?'heme':'the heme, with its iron',f[0]-10,f[1]+(narrow?18:24),'right',fs-1,RED);}
  else{const f=mbFe(cx,cy,s);pen(c,2,RED);c.setLineDash([5,5]);c.beginPath();c.arc(f[0],f[1],6*s,0,7);c.stroke();c.setLineDash([]);tag(c,narrow?'empty pocket':'the pocket, with nothing in it',f[0]-6*s,f[1]+6*s+(narrow?12:14),'center',fs-1,RED);}
  if(!narrow){const x=w*0.62,L=M?['Shown:','the chain','the heme and its iron','whatever else was bound','water, at fine resolution']:['Shown:','the chain, and how sure each part is','','Not shown:','the heme, or any other partner','what a medicine changes'];L.forEach((s2,i)=>txt(c,s2,x,h*0.3+i*(fs+9),i===0||s2==='Not shown:'?fs:fs-1,'left',i===0||s2==='Not shown:'?INK:YMUT));}
  cap(c,M?'measured':'predicted from the order of the amino acids',narrow?8:12,narrow?15:19,'left',fs);
},false);
choice('yP',x=>{M=+x;setT('yPs',M?'the chain, the heme, and whatever else was in the crystal':'the chain alone');setT('yPc',M?'checked against the measured spots, atom by atom':'a score from the program itself, not a measurement');F.w&&F.draw(F);});
}

// ---------- stop 3: each method has its range ----------
if($('ySizeCv')){
let LK=Math.log10(18);const X0=Math.log10(4),X1=Math.log10(5000),MK=[[5.8,'insulin'],[18,'myoglobin'],[65,'hemoglobin'],[150,'an antibody'],[2500,'a ribosome']];
// how well each method suits a molecule of mass k (in thousands of daltons), from 0 to 1. Rough guides, not rules
const FIT=[k=>0.9,k=>Math.max(0.08,Math.min(1,(Math.log10(k)-Math.log10(30))/(Math.log10(200)-Math.log10(30)))),k=>Math.max(0.25,Math.min(1,1-(Math.log10(k)-Math.log10(80))/(Math.log10(3000)-Math.log10(80))*0.75))];
const NM=['X-rays and a crystal','Electron microscope','Prediction'],COL=[BLUE,'#5aa469',ORG];
const F=fig('ySizeCv',w=>w<560?0.95:2.4,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,x0=w*(narrow?0.06:0.24),bw=w*(narrow?0.88:0.72),X=l=>x0+(l-X0)/(X1-X0)*bw,y0=h*(narrow?0.2:0.13),rh=h*(narrow?0.14:0.16),gap=h*0.045;
  NM.forEach((nm,i)=>{const y=y0+i*(rh+gap);rectF(c,x0,y,bw,rh,WHITE,2);for(let p=0;p<bw-2;p+=3){const k=Math.pow(10,X0+(p/bw)*(X1-X0)),v=FIT[i](k);c.globalAlpha=0.12+0.78*v;c.fillStyle=COL[i];c.fillRect(x0+1+p,y+1,3,rh-2);}c.globalAlpha=1;pen(c,2);c.strokeRect(x0,y,bw,rh);
    if(narrow)tag(c,nm,x0+6,y+11,'left',fs-1);else txt(c,nm,x0-12,y+rh/2,fs,'right');});
  const yb=y0+3*(rh+gap);line(c,x0,yb,x0+bw,yb,2);MK.forEach(([k,nm],i)=>{const x=X(Math.log10(k));line(c,x,yb-5,x,yb+5,2);txt(c,nm.replace('an ','').replace('a ',''),x,yb+(i%2?(narrow?26:30):(narrow?13:15)),fs-(narrow?2:1),'center',YMUT);});
  txt(c,narrow?'size of the molecule →':'size of the molecule, from small to large →',x0+bw,yb+(narrow?42:48),fs-1,'right');
  const xs=X(LK);line(c,xs,y0-8,xs,yb+4,2.6,RED);disc(c,xs,y0-8,5,RED,1.4);
},false);
bind('yK',v=>{const k=Math.pow(10,v);return (k<100?k.toFixed(0):Math.round(k/10)*10)+' thousand daltons';},()=>{LK=+$('yK').value;const k=Math.pow(10,LK),e=FIT[1](k),p=FIT[2](k);
  setT('yKx','well suited, if the protein will crystallize');setT('yKe',e<0.3?'hard: the molecule is too small to pick out in the pictures':e<0.75?'possible, and getting easier':'well suited');setT('yKp',p>0.75?'usually a good first guess for one chain':p>0.45?'good for each chain, less sure of how they fit together':'much less sure for an assembly this large');F.w&&F.draw(F);});
}

// ---------- stop 4: many crystals, each with a different small molecule ----------
if($('yScreenCv')){
let N=24;const r=rng(5),HIT=[];for(let i=0;i<96;i++)HIT.push(r()<0.085);
const F=fig('yScreenCv',w=>w<560?1.05:2.5,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15,pw=narrow?w*0.9:w*0.42,px=narrow?w*0.05:w*0.06,sp=pw/12,py=narrow?40:h*0.57-sp*4;
  for(let j=0;j<8;j++)for(let i=0;i<12;i++){const k=j*12+i,x=px+(i+0.5)*sp,y=py+(j+0.5)*sp,done=k<N;disc(c,x,y,sp*0.4,done?(HIT[k]?YEL:'#dfe7ee'):WHITE,done&&HIT[k]?2:1.2);if(done&&HIT[k])disc(c,x,y,sp*0.14,RED,1);else if(!done){c.beginPath();c.arc(x,y,sp*0.1,0,7);c.fillStyle='rgba(27,27,27,.18)';c.fill();}}
  const kx=narrow?w*0.06:w*0.56,ky=narrow?py+sp*8+16:h*0.34;[['#dfe7ee',null,'measured: nothing bound'],[YEL,RED,'measured: the small molecule is bound'],[WHITE,null,'not yet measured']].forEach(([a,b,s2],i)=>{const y=ky+i*(narrow?22:30);disc(c,kx+9,y,9,a,1.3);if(b)disc(c,kx+9,y,3.4,b,0.8);txt(c,s2,kx+26,y,fs-1,'left');});
  cap(c,narrow?'96 crystals':'96 crystals of one protein, each soaked in a different small molecule',narrow?8:12,narrow?15:19,'left',fs);
},false);
bind('yN',v=>v.toFixed(0)+' crystals',()=>{N=+$('yN').value;setT('yNh',HIT.slice(0,N).filter(Boolean).length+' of '+N);F.w&&F.draw(F);});
}
capK();
})();
