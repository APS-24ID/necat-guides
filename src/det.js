// ---------- the guide "Counting photons: inside the detector" (In-depth level) ----------
// The script is the drawing kit, introkit.js and this file.
const MUT='#52606b', PIX=0.075;
// photoelectric absorption of silicon in 1/cm, at 5, 6, ... 30 keV, from the xraylib library
const SIMU=[568.04,339.83,218.74,148.63,105.35,77.24,58.23,44.92,35.34,28.27,22.95,18.86,15.68,13.17,11.15,9.53,8.2,7.1,6.19,5.42,4.78,4.23,3.76,3.36,3.01,2.7];
const muSi=E=>{const i=Math.max(0,Math.min(24,Math.floor(E-5))),u=E-5-i;return Math.exp(Math.log(SIMU[i])*(1-u)+Math.log(SIMU[i+1])*u);};
const TSI=0.045, qe=E=>1-Math.exp(-muSi(E)*TSI);   // a sensor 450 microns thick
function erf(x){const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x));}
// the sensor and its pixels in cross-section: X-rays arrive from above. Returns the x of each pixel border
function sensor(c,x0,x1,yt,yb,np,fs){rectF(c,x0,yt,x1-x0,yb-yt,'#dfe7ee',2.4);const pw=(x1-x0)/np,ph=Math.max(8,(yb-yt)*0.16);
  // under the silicon: one bump bond for each pixel (a ball of indium solder, which melts at a low temperature, between two small pads), and the readout chip, with a cell for each pixel
  rectF(c,x0,yb+ph,x1-x0,ph*1.1,STEEL,2);
  for(let i=0;i<np;i++){const xm=x0+(i+0.5)*pw,br=ph*0.42;if(i){line(c,x0+i*pw,yt,x0+i*pw,yb,1.2,MUT,[4,5]);line(c,x0+i*pw,yb+ph,x0+i*pw,yb+ph*2.1,1.2,'rgba(27,27,27,.45)');}
    rectF(c,xm-br*1.5,yb,br*3,ph*0.14,YEL,1.4);rectF(c,xm-br*1.5,yb+ph*0.86,br*3,ph*0.14,YEL,1.4);disc(c,xm,yb+ph*0.5,br,'#c3cad2',1.8);}
  return pw;}

// a flash where an X-ray is absorbed: q runs from 0 to 1
function flash(c,x,y,q,R){if(q<0||q>=1)return;const a=1-q,r0=R*(0.25+0.5*q),r1=R*(0.6+0.9*q);c.save();c.globalAlpha=a;disc(c,x,y,R*0.45*(1-q)+2,YEL,1.5);
  for(let i=0;i<8;i++){const g=i*Math.PI/4+0.3;line(c,x+r0*Math.cos(g),y+r0*Math.sin(g),x+r1*Math.cos(g),y+r1*Math.sin(g),3.2,ORG);}c.restore();}

// ---------- opening figure: X-rays arrive, each makes a cloud of charge, and the pixel below counts it ----------
if($('detHeroCv')){
const r=rng(77),HIT=[];for(let i=0;i<400;i++)HIT.push(r());
fig('detHeroCv',w=>w<560?0.98:2.9,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15;
  const np=narrow?5:8,x0=narrow?w*0.08:w*0.05,x1=narrow?w*0.92:w*0.76,yt=h*(narrow?0.26:0.3),yb=h*(narrow?0.55:0.62),pw=sensor(c,x0,x1,yt,yb,np,fs),per=1.1,k=Math.floor(t/per)%360,u=(t/per)%1,cnt=new Array(np).fill(0);
  for(let i=Math.max(0,k-40);i<k;i++)cnt[Math.min(np-1,Math.floor(HIT[i]*np))]++;
  const hx=x0+HIT[k]*(x1-x0),yd=yt+(yb-yt)*0.3,pi=Math.min(np-1,Math.floor(HIT[k]*np));
  const sl=(hx-(x0+x1)/2)/((x1-x0)*1.15),ys=h*0.04,xs0=hx-(yd-ys)*sl;   // the X-rays fan out from the crystal, far above the middle
  if(u<0.35){const q=u/0.35;arrow(c,xs0,ys,xs0+(hx-xs0)*q,ys+(yd-ys)*q,ORG,3,9);}
  else{flash(c,hx,yd,(u-0.35)/0.25,narrow?18:24);const v=(u-0.35)/0.65,y=yd+(yb-yd)*Math.min(1,v*1.4);c.fillStyle='rgba(47,109,181,.55)';c.beginPath();c.ellipse(hx,y,4+10*v,4+5*v,0,0,7);c.fill();if(v>0.72)cnt[pi]++;}
  const ph=Math.max(8,(yb-yt)*0.16);for(let i=0;i<np;i++)tag(c,String(cnt[i]),x0+(i+0.5)*pw,yb+ph*2.1+(narrow?14:18),'center',fs+1,i===pi&&u>0.85?RED:INK);
  cap(c,'x-rays',w*0.03,narrow?13:17,'left',fs);tag(c,'a counting circuit for each pixel',x1,yb+ph*2.1+(narrow?40:48),'right',fs);
  // the three layers, each with a line to it
  const L=[['silicon sensor',(yt+yb)/2],['bump bonds',yb+ph*0.5],['readout chip (ASIC)',yb+ph*1.55]];
  if(narrow){const ys=[yt+13,h-16,h-40];tag(c,L[0][0],x1-6,ys[0],'right',fs);
    [1,2].forEach(i=>{const lx=i===1?w*0.035:w*0.06,sx=i===1?x0+pw*0.5-ph*0.55:x0+4;line(c,sx,L[i][1],lx,L[i][1],1.4,INK);line(c,lx,L[i][1],lx,ys[i]-fs*0.6,1.4,INK);disc(c,sx,L[i][1],2.4,INK,0);tag(c,L[i][0],lx-4,ys[i],'left',fs);});}
  else{const lx=x1+w*0.035,ys=[L[0][1],yb-ph*0.5,yb+ph*2.6];L.forEach(([s2,y],i)=>{line(c,x1+3,y,lx-3,ys[i],1.4,INK);disc(c,x1+3,y,2.4,INK,0);tag(c,s2,lx,ys[i],'left',fs);});}
});
}

// ---------- 1: from the whole detector down to one pixel, face on ----------
// 32 modules, 4 across and 8 down. Each module: one silicon sensor of 1,028 x 512 pixels over 4 x 2 readout chips of 256 x 256
// (Donath et al., J. Synchrotron Rad. 30, 723, 2023: chips buttable on three sides, wire-bond pads on the fourth)
if($('qModCv')){
const G=DETG,MW=G.mw,MH=G.mh,PX=MW+G.gx,PY=MH+G.gy,CW=MW/4,CH=MH/2,P=0.075,WB=0.7;
const M0=[PX,3*PY],C0=[M0[0]+CW,M0[1]],Q0=[M0[0]+510*P,C0[1]+100*P],SEL=[Q0[0]+P,Q0[1]+2*P],WIDE=a=>{const k=Math.round(a/257);return k>=1&&k<=3?a-257*k:9;};   // WIDE: the column's place beside the nearest join. -2,-1 and 0,1 are the two wide pixels; -1 and 0 are their virtual halves
const V={det:{c:[G.fw/2,G.fh/2],b:[G.hw,G.hh]},mod:{c:[M0[0]+MW/2,M0[1]+MH/2],b:[MW*1.14,MH*1.6]},chip:{c:[C0[0]+CW/2,C0[1]+CH/2],b:[CW*1.3,CH*1.3]},pix:{c:[Q0[0]+4*P,Q0[1]+2*P],b:[8.8*P,4.9*P]}};
const SAY={det:['The whole detector','311.1 × 327.2 mm','4,148 × 4,362 in an image; 16.8 million that count','1'],mod:['One module','77.1 × 38.4 mm','1,024 × 512 circuits; 1,028 × 512 in the image','32'],
  chip:['One readout chip, under the silicon','19.2 mm square','256 × 256 = 65,536','256'],pix:['Pixels where two chips meet','75 µm square; 75 × 150 µm beside the join','1 circuit each','16.8 million']};
let LV='det',FROM=null,T0=0,TN=0,DUR=1,CUR=null;const cl=x=>Math.max(0,Math.min(1,x));
const F=fig('qModCv',w=>w<560?1.0:1.9,f=>{const {ctx:c,w,h,t}=f;TN=t;const narrow=w<560,fs=narrow?12:15;
  const v=V[LV],zt=0.9*Math.min(w/v.b[0],(h-(narrow?30:36))/v.b[1]);let z=zt,cx=v.c[0],cy=v.c[1];
  if(FROM&&playing){const u=(t-T0)/DUR;if(u>=1)FROM=null;else{const s=u*u*(3-2*u);z=Math.exp(Math.log(FROM.z)*(1-s)+Math.log(zt)*s);
    if(zt>FROM.z){const k=(1-s)*FROM.z/z;cx=v.c[0]+(FROM.c[0]-v.c[0])*k;cy=v.c[1]+(FROM.c[1]-v.c[1])*k;}else{const k=s*zt/z;cx=FROM.c[0]+(v.c[0]-FROM.c[0])*k;cy=FROM.c[1]+(v.c[1]-FROM.c[1])*k;}}}
  else FROM=null;
  CUR={c:[cx,cy],z};const oy=h/2+(narrow?10:12),X=x=>w/2+(x-cx)*z,Y=y=>oy+(y-cy)*z,pz=P*z;
  const vx0=cx-w/2/z,vx1=cx+w/2/z,vy0=cy-oy/z,vy1=cy+(h-oy)/z;
  // the housing, and the window inside its blue frame
  bg(c,w,h);if(z<40){const hw=G.hw*z,hh=G.hh*z,r=Math.min(16,hw*0.05),m=hw*G.rim,hx=X(G.fw/2)-hw/2,hy=Y(G.fh/2)-hh/2;
    c.beginPath();c.roundRect(hx,hy,hw,hh,r);c.fillStyle=G.frame;c.fill();pen(c,2);c.stroke();c.beginPath();c.roundRect(hx+m,hy+m,hw-2*m,hh-2*m,Math.max(1,r-m));c.fillStyle=WHITE;c.fill();pen(c,1.2);c.stroke();
    c.fillStyle=G.gap;c.fillRect(X(0),Y(0),G.fw*z,G.fh*z);}
  else bg(c,w,h,G.gap);
  // the modules
  for(let i=0;i<4;i++)for(let j=0;j<8;j++){const mx=i*PX,my=j*PY;if(mx>vx1||mx+MW<vx0||my-WB>vy1||my+MH+WB<vy0)continue;
    if(z>3.5){const a=cl((z-3.5)/3);c.globalAlpha=a;[my-WB,my+MH].forEach(y=>{rectF(c,X(mx),Y(y),MW*z,WB*z,STEEL,1);
      if(z>4.5)for(let x=mx+0.4;x<mx+MW;x+=0.8){if(x<vx0||x>vx1)continue;line(c,X(x),Y(y)+1,X(x),Y(y+WB)-1,1,'rgba(27,27,27,.6)');}});c.globalAlpha=1;}
    rectF(c,X(mx),Y(my),MW*z,MH*z,'#edf2f6',z<3?1.2:2);
    // every eighth line between pixels, at the magnification of one chip
    const s8=8*pz,a8=cl((s8-5)/4)*cl((14-pz)/8);if(a8>0){pen(c,1,'rgba(47,109,181,'+(0.3*a8).toFixed(3)+')');c.beginPath();
      for(let k=8;k<1024;k+=8){const x=mx+k*P*MW/(1024*P);if(x<vx0||x>vx1)continue;c.moveTo(X(x),Y(my));c.lineTo(X(x),Y(my+MH));}
      for(let k=8;k<512;k+=8){const y=my+k*P;if(y<vy0||y>vy1)continue;c.moveTo(X(mx),Y(y));c.lineTo(X(mx+MW),Y(y));}c.stroke();}
    // the pixels, each with the bump bond beneath it
    const ap=cl((pz-5)/9);if(ap>0){const i0=Math.max(0,Math.floor((vx0-mx)/P)),i1=Math.min(1028,Math.ceil((vx1-mx)/P)),j0=Math.max(0,Math.floor((vy0-my)/P)),j1=Math.min(512,Math.ceil((vy1-my)/P));
      if(pz>22){c.globalAlpha=cl((pz-22)/14);for(let a=i0;a<i1;a++){const wd=WIDE(a);if(wd===-1||wd===0)continue;for(let b=j0;b<j1;b++)disc(c,X(mx+(a+0.5)*P),Y(my+(b+0.5)*P),pz*0.14,'#c9d0d8',1.4);}c.globalAlpha=1;
        // the virtual halves of the wide pixels, hatched
        for(let a=i0;a<i1;a++){const wd=WIDE(a);if(wd!==-1&&wd!==0)continue;const xa=X(mx+a*P),ya0=Y(Math.max(my,vy0)),ya1=Y(Math.min(my+MH,vy1));c.save();c.beginPath();c.rect(xa,ya0,pz,ya1-ya0);c.clip();c.fillStyle='rgba(159,182,204,.35)';c.fillRect(xa,ya0,pz,ya1-ya0);
          pen(c,1.2,'rgba(27,27,27,.35)');c.beginPath();for(let q=ya0-pz;q<ya1;q+=9){c.moveTo(xa,q+pz);c.lineTo(xa+pz,q);}c.stroke();c.restore();}}
      pen(c,1.3,'rgba(47,109,181,'+(0.75*ap).toFixed(3)+')');c.setLineDash([5,5]);c.beginPath();
      for(let a=i0;a<=i1;a++){const wd=WIDE(a);if(wd===-1||wd===1)continue;c.moveTo(X(mx+a*P),Y(Math.max(my,vy0)));c.lineTo(X(mx+a*P),Y(Math.min(my+MH,vy1)));}
      for(let b=j0;b<=j1;b++){c.moveTo(X(Math.max(mx,vx0)),Y(my+b*P));c.lineTo(X(Math.min(mx+MW,vx1)),Y(my+b*P));}c.stroke();c.setLineDash([]);}
    // the eight chips beneath the silicon
    const ac=cl((CH*z-24)/26)*Math.max(0.75,cl((60-pz)/30));if(ac>0){pen(c,narrow?1.6:2,'rgba(27,27,27,'+(0.7*ac).toFixed(3)+')');c.setLineDash([7,6]);c.beginPath();
      for(let k=1;k<4;k++){c.moveTo(X(mx+k*CW),Y(my));c.lineTo(X(mx+k*CW),Y(my+MH));}c.moveTo(X(mx),Y(my+CH));c.lineTo(X(mx+MW),Y(my+CH));c.stroke();c.setLineDash([]);}}
  // what the next step looks at, picked out
  const box=(x,y,bw,bh)=>{pen(c,5,INK);c.strokeRect(X(x),Y(y),bw*z,bh*z);pen(c,2.6,YEL);c.strokeRect(X(x),Y(y),bw*z,bh*z);};
  if(MW*z<w*0.4)box(M0[0],M0[1],MW,MH);else if(CW*z<w*0.4)box(C0[0],C0[1],CW,CH);else if(pz<22)box(Q0[0],Q0[1],8*P,4*P);
  else{c.fillStyle='rgba(246,197,46,.45)';c.fillRect(X(SEL[0]),Y(SEL[1]),pz,pz);pen(c,2.4);c.strokeRect(X(SEL[0]),Y(SEL[1]),pz,pz);disc(c,X(SEL[0]+P/2),Y(SEL[1]+P/2),pz*0.14,'#c9d0d8',1.4);pen(c,2.6);c.strokeRect(X(Q0[0]+2*P),Y(Q0[1]+P),2*pz,pz);}
  // labels, once the view has settled
  if(!FROM){const T={det:narrow?'32 modules':'the whole detector: 32 modules',mod:narrow?'one module':'one module: one piece of silicon over eight chips',chip:narrow?'one readout chip':'one readout chip: 256 × 256 pixels',pix:narrow?'where two chips meet':'pixels where two chips meet'}[LV];
    cap(c,T,narrow?8:12,narrow?15:19,'left',fs);
    if(LV==='det'){tag(c,'one module',X(M0[0]+MW/2),Y(M0[1])-(narrow?13:15),'center',fs);if(!narrow){tag(c,'4 across',X(G.fw/2),Y(0)-G.hh*z*0.035,'center',fs-1);tag(c,'8 down',X(G.fw)+G.hw*z*0.16,Y(G.fh/2),'left',fs-1);}}
    if(LV==='mod'){tag(c,narrow?'one chip':'one readout chip, under the silicon',X(C0[0]+CW/2),Y(C0[1]+CH/2),'center',fs);tag(c,narrow?'wire bonds':'chip edges with their wire bonds',X(M0[0]+MW*0.72),Y(M0[1]-WB)-(narrow?13:15),'center',fs);
      tag(c,'gap',X(M0[0]+MW+G.gx/2),Y(M0[1]+MH*0.75),'center',fs-1);}
    if(LV==='chip')tag(c,'these pixels',X(Q0[0])-(narrow?8:10),Y(Q0[1]+2*P),'right',fs);
    if(LV==='pix'){tag(c,'one pixel',X(SEL[0]+P/2),Y(SEL[1])-(narrow?13:15),'center',fs);tag(c,narrow?'bump bond':'bump bond, underneath',X(Q0[0]+6.5*P),Y(Q0[1]+1.5*P)+pz*0.14+(narrow?12:15),'center',fs);
      tag(c,narrow?'wide pixel':'one wide pixel, 150 µm',X(Q0[0]+3*P),Y(Q0[1]+P)-(narrow?13:15),'center',fs);tag(c,narrow?'virtual':'virtual pixel: no circuit',X(Q0[0]+4.5*P),Y(Q0[1]+3.5*P),'center',fs);
      tag(c,narrow?'join':'join between two chips',X(Q0[0]+4*P),Y(Q0[1]+2.5*P),'center',fs-1);}}
  // a scale bar
  const Ls=[100,50,10,5,1,0.5,0.075],Lb=Ls.find(l=>l*z<=w*0.24)||0.075,bx=w-(narrow?10:16)-Lb*z,by=h-(narrow?12:15);
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(bx-8,by-fs-12,Lb*z+16,fs+22);line(c,bx,by,bx+Lb*z,by,3);line(c,bx,by-5,bx,by+5,2);line(c,bx+Lb*z,by-5,bx+Lb*z,by+5,2);
  txt(c,Lb<0.1?'75 µm':Lb<1?'0.5 mm':Lb+' mm',bx+Lb*z/2,by-fs*0.5-5,fs,'center');
});
const IDS=[['qM0','det'],['qM1','mod'],['qM2','chip'],['qM3','pix']];
function setLv(l){if(CUR&&l!==LV&&playing){FROM={c:CUR.c.slice(),z:CUR.z};T0=TN;const v=V[l],zt=0.9*Math.min(F.w/v.b[0],F.h/v.b[1]);DUR=0.8+0.3*Math.abs(Math.log(zt/CUR.z));}else FROM=null;
  LV=l;IDS.forEach(([id,v])=>$(id).setAttribute('aria-pressed',String(v===l)));const s=SAY[l];setT('qMw',s[0]);setT('qMs',s[1]);setT('qMp',s[2]);setT('qMn',s[3]);F.w&&F.draw(F);}
IDS.forEach(([id,v])=>$(id).addEventListener('click',()=>setLv(v)));setLv('det');
}

// ---------- 1: how much of the beam the sensor stops ----------
if($('qQeCv')){
let E=12.66;
const F=fig('qQeCv',w=>w<560?1.2:2.8,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15;
  const gx=w*0.1,gw=w*0.84,gy=h*0.1,gh=h*0.68,X=e=>gx+(e-5)/25*gw,Y=q=>gy+gh*(1-q);
  rectF(c,gx,gy,gw,gh,WHITE,2);[0.25,0.5,0.75].forEach(q=>{line(c,gx,Y(q),gx+gw,Y(q),1,'rgba(27,27,27,.2)');});
  [0,0.5,1].forEach(q=>txt(c,(q*100)+'%',gx-6,Y(q),fs,'right',MUT));
  pen(c,3,BLUE);c.beginPath();for(let i=0;i<=100;i++){const e=5+i/4;i?c.lineTo(X(e),Y(qe(e))):c.moveTo(X(e),Y(qe(e)));}c.stroke();
  [5,10,15,20,25,30].forEach(e=>{line(c,X(e),gy+gh,X(e),gy+gh+5,2);txt(c,e+' keV',X(e),gy+gh+(narrow?14:17),fs,e===5?'left':e===30?'right':'center');});
  line(c,X(E),gy,X(E),gy+gh,1.6,RED,[5,4]);disc(c,X(E),Y(qe(E)),6,YEL,2);tag(c,(qe(E)*100).toFixed(0)+'% stopped',X(E)+(E>22?-10:10),Y(qe(E))-(narrow?16:18),E>22?'right':'left',fs);
  if(!narrow)txt(c,'share of the X-rays stopped in 450 µm of silicon',gx+gw-8,gy+15,fs,'right',MUT);
},false);
bind('qE',v=>v.toFixed(2)+' keV',()=>{E=+$('qE').value;setT('qQ',(qe(E)*100).toFixed(0)+'%');setT('qL',(1e4/muSi(E)).toFixed(0)+' µm');F.w&&F.draw(F);});
}

// ---------- 2: the two kinds of charge drift apart, the holes are shared between two pixels, and the two thresholds ----------
// EIGER2 with a silicon sensor: positive high voltage on the face the X-rays enter, and the holes are collected at the pixels
// (Donath et al., J. Synchrotron Rad. 30, 723, 2023). The electrons go to the front face.
if($('qShareCv')){
let XH=-20,TH=0.5,EM=1,ZA=120;const SG=10,UP=1.3,TK=450;   // SG: the width (one sigma, microns) of a cloud that has drifted the whole thickness TK. ZA: depth at which the photon is absorbed
// diffusion while drifting in a steady field: the width grows as the square root of the distance drifted, for electrons and holes alike
const sgAt=z=>Math.max(0.6,SG*Math.sqrt(Math.max(0,z)/TK)),sgPix=()=>sgAt(TK-ZA),share=()=>0.5*(1+erf(XH/(sgPix()*Math.SQRT2)));
// each charge has a fixed place in its cloud, as a number of cloud-widths across and along the drift (seeded, so that they do not flicker)
const EL=(()=>{const r=rng(41),g=()=>{let a=0;for(let i=0;i<6;i++)a+=r();return (a-3)*1.41;},E=[];for(let i=0;i<240;i++)E.push([g(),g()]);return E;})();
const HOLE='#1f4f8f',ELEC='#b4452f';
const F=fig('qShareCv',w=>w<560?0.86:2.05,f=>{const {ctx:c,w,h,t}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15;
  const x0=w*(narrow?0.04:0.05),x1=w*(narrow?0.72:0.7),yt=h*(narrow?0.2:0.2),yb=h*(narrow?0.44:0.47),pw=sensor(c,x0,x1,yt,yb,2,fs),xm=(x0+x1)/2,sc=pw/75,hx=xm+XH*sc,fr=share(),fl=1-fr,Y=z=>yt+(yb-yt)*z/TK,ya=Y(ZA);
  // the contact on the front face, at positive high voltage, and the field it makes through the silicon
  const cth=narrow?5:7;rectF(c,x0,yt-cth,x1-x0,cth,LTRED,1.6);for(let i=0;i<(narrow?7:11);i++)txt(c,'+',x0+(i+0.5)*(x1-x0)/(narrow?7:11),yt-cth-(narrow?7:8),fs,'center',RED);
  [x0+pw*0.1,x1-pw*0.1].forEach(x=>arrow(c,x,yt+8,x,yb-8,'rgba(214,69,52,.4)',1.8,7));
  txt(c,narrow?'field':'electric field',x0+pw*0.1+7,yt+(narrow?12:14),fs-2,'left','#b4452f');
  // the paths: holes down to the pixels, electrons up to the front face, each widening as it goes
  const env=(z0,z1,col)=>{c.fillStyle=col;c.beginPath();const n=14,P=[];for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;P.push([2.2*sgAt(Math.abs(z-z0))*sc,Y(z)]);}
    P.forEach((p,i)=>i?c.lineTo(hx+p[0],p[1]):c.moveTo(hx+p[0],p[1]));for(let i=n;i>=0;i--)c.lineTo(hx-P[i][0],P[i][1]);c.closePath();c.fill();};
  c.save();c.beginPath();c.rect(x0,yt,x1-x0,yb-yt);c.clip();env(ZA,TK,'rgba(47,109,181,.16)');env(ZA,0,'rgba(180,69,47,.13)');c.restore();
  // one cycle: the X-ray arrives, then the two clouds drift apart. Electrons move about three times as fast as holes
  const per=3.4,u=t%per,ta=0.35,vh=TK/1.9,tt=Math.max(0,u-ta),zh=Math.min(TK,ZA+vh*tt),ze=Math.max(0,ZA-3*vh*tt),al=u>per-0.4?Math.max(0,(per-u)/0.4):1,rd=narrow?1.8:2.5,n=EM>1?120:40;
  arrow(c,hx,h*0.02,hx,u<ta?h*0.02+(ya-h*0.02)*(u/ta):ya,EM>1?PUR:ORG,EM>1?4:3,9);
  if(u>=ta){c.save();c.beginPath();c.rect(x0,yt,x1-x0,yb-yt);c.clip();c.globalAlpha=al;
    const sh=sgAt(zh-ZA)*sc,se=sgAt(ZA-ze)*sc,vs=(yb-yt)/TK*sc?1:1;
    for(let i=0;i<n;i++){const ex=hx+EL[i][0]*se,ey=Math.max(yt+rd+1,Math.min(yb-rd-1,Y(ze)+EL[i][1]*Math.min(se,(yb-yt)*0.06)));c.beginPath();c.arc(ex,ey,rd*0.9,0,7);c.fillStyle=ELEC;c.fill();}
    for(let i=0;i<n;i++){const q=EL[i+120],px=hx+q[0]*sh,py=Math.max(yt+rd+1,Math.min(yb-rd-1,Y(zh)+q[1]*Math.min(sh,(yb-yt)*0.06)));c.beginPath();c.arc(px,py,rd,0,7);c.fillStyle=WHITE;c.fill();pen(c,narrow?1.3:1.6,HOLE);c.stroke();}
    c.restore();}
  flash(c,hx,ya,(u-ta)/0.3,narrow?18:24);line(c,x0,yt-cth-(narrow?20:24),x0+pw,yt-cth-(narrow?20:24),1.4,MUT);txt(c,'one pixel: 75 µm',x0+pw/2,yt-cth-(narrow?28:33),fs-1,'center',MUT);
  tag(c,narrow?'+ voltage':'front contact: positive voltage',x1,yt-cth-(narrow?28:32),'right',fs-1,RED);
  // what each pixel collects, in units of one photon of the beam, against the two thresholds
  const by=h*0.97,bh=h*(narrow?0.27:0.26),top=EM>1?3.2:1.5,YB=v=>by-Math.min(v,top)/top*bh;
  [[fl*EM,x0+pw/2,narrow?'left':'left pixel'],[fr*EM,x1-pw/2,narrow?'right':'right pixel']].forEach(([v,x,s2])=>{const bw=pw*0.3;rectF(c,x-bw/2,by-bh,bw,bh,WHITE,2);c.fillStyle=v>=UP?PUR:v>=TH?GRN:GREY;c.fillRect(x-bw/2+1,YB(v),bw-2,by-YB(v)-1);
    tag(c,s2+': '+(v*100).toFixed(0)+'%',x,by-bh-(narrow?12:14),'center',fs);});
  line(c,x0,YB(TH),x1,YB(TH),2,RED,[7,5]);tag(c,narrow?'lower':'lower threshold',xm,YB(TH)+(narrow?12:14),'center',fs,RED);
  line(c,x0,YB(UP),x1,YB(UP),2,PUR,[7,5]);tag(c,narrow?'upper':'upper threshold, 130%',xm,narrow?YB(UP)+12:YB(UP)-14,'center',fs,PUR);
  // beside it, the same two pixels in their true proportions: 150 microns wide and 450 thick
  const ih=h*(narrow?0.5:0.6),iw=ih/3,ix=w*(narrow?0.865:0.865)-iw/2,iy=h*(narrow?0.2:0.17),k=iw/150,ihx=ix+iw/2+XH*k,IY=z=>iy+ih*z/TK;
  rectF(c,ix,iy,iw,ih,'#dfe7ee',2);rectF(c,ix,iy-3,iw,3,LTRED,1);line(c,ix+iw/2,iy,ix+iw/2,iy+ih,1,MUT,[3,4]);
  c.save();c.beginPath();c.rect(ix,iy,iw,ih);c.clip();
  [[ZA,TK,'rgba(47,109,181,.55)'],[ZA,0,'rgba(180,69,47,.45)']].forEach(([z0,z1,col])=>{c.fillStyle=col;c.beginPath();const m=12,P=[];for(let i=0;i<=m;i++){const z=z0+(z1-z0)*i/m;P.push([Math.max(0.6,2.2*sgAt(Math.abs(z-z0))*k),IY(z)]);}
    P.forEach((p,i)=>i?c.lineTo(ihx+p[0],p[1]):c.moveTo(ihx+p[0],p[1]));for(let i=m;i>=0;i--)c.lineTo(ihx-P[i][0],P[i][1]);c.closePath();c.fill();});
  c.restore();disc(c,ihx,IY(ZA),narrow?2.4:3,EM>1?PUR:ORG,1);
  txt(c,narrow?'to scale':'true proportions',ix+iw/2,iy-(narrow?12:14),fs-1,'center',MUT);txt(c,narrow?'150 × 450 µm':'150 µm',ix+iw/2,iy+ih+(narrow?10:12),fs-1,'center',MUT);
  if(!narrow){txt(c,'450',ix-5,iy+ih/2-fs*0.5,fs-1,'right',MUT);txt(c,'µm',ix-5,iy+ih/2+fs*0.55,fs-1,'right',MUT);}
  // the key
  const kx=narrow?w*0.76:w*0.775,ky=iy+ih+(narrow?30:36);c.beginPath();c.arc(kx,ky,rd+0.6,0,7);c.fillStyle=WHITE;c.fill();pen(c,1.6,HOLE);c.stroke();txt(c,narrow?'holes':'holes: to the pixels',kx+9,ky+1,fs-1,'left');
  c.beginPath();c.arc(kx,ky+fs+5,rd,0,7);c.fillStyle=ELEC;c.fill();txt(c,narrow?'electrons':'electrons: to the front',kx+9,ky+fs+6,fs-1,'left');
});
const where=(a,b)=>a&&b?'twice: once in each pixel':a?'once, in the left pixel':b?'once, in the right pixel':'';
const up=()=>{XH=+$('qX').value;TH=+$('qTh').value/100;ZA=+$('qZ').value;const fr=share(),fl=1-fr,vl=fl*EM,vr=fr*EM,l1=vl>=TH,r1=vr>=TH,l2=vl>=UP,r2=vr>=UP,dl=l1&&!l2,dr=r1&&!r2;
  setT('qLft',(vl*100).toFixed(0)+'%');setT('qRgt',(vr*100).toFixed(0)+'%');setT('qSg',sgPix().toFixed(1)+' µm, after drifting '+(TK-ZA).toFixed(0)+' µm');
  setT('qCnt',where(l1,r1)||'not at all: the X-ray is lost');setT('qUp',where(l2,r2)||'no');
  setT('qDif',EM>1?(where(dl,dr)?'one count, '+(dl&&dr?'in each pixel':dl?'in the left pixel':'in the right pixel')+': it slips through':'nothing: the photon is removed'):(where(dl,dr)||'nothing'));
  F.w&&F.draw(F);};
bind('qX',v=>(v<0?Math.abs(v).toFixed(0)+' µm left':v>0?v.toFixed(0)+' µm right':'on the border'),up);bind('qTh',v=>v.toFixed(0)+'% of the photon energy',up);bind('qZ',v=>v.toFixed(0)+' µm below the front face',up);
[['qE1',1],['qE3',3]].forEach(([id,e])=>$(id).addEventListener('click',()=>{EM=e;$('qE1').setAttribute('aria-pressed',String(e===1));$('qE3').setAttribute('aria-pressed',String(e===3));up();}));
}

// ---------- 3a: what is in the readout chip. One pixel's circuit, from the bump bond to the counters ----------
// Each pixel of the EIGER2 chip has a charge-sensitive amplifier, a comparator for each of the two thresholds, and two counters for each
// threshold (DECTRIS EIGER2 user manual, sections 3.2.2 to 3.2.4; Donath et al., 2023). The pulse shape and the times are schematic.
if($('qAsicCv')){
let MODE='one',T0=0,TN=0;const TH=0.5,UP=1.3,TR=1.9,OFF=1.8,X0=-0.5,X1=6;   // times in units of the pulse's rise time. TR: the retrigger time, a little longer than one pulse stays over the lower threshold
const one=x=>x>0?Math.pow(x*Math.exp(1-x),2):0,wob=x=>0.018*Math.sin(x*7.3+1)+0.014*Math.sin(x*13.1+2.2)+0.008*Math.sin(x*23.7);
const sig=x=>(MODE==='noise'?0:one(x)+(MODE==='two'?one(x-OFF):0))+wob(x);
// when each comparator's counter goes up, found by stepping along the pulse: on rising through the threshold, and again each time the pulse is still over it one retrigger time later
function events(th){const E=[];let hi=false,last=-99;for(let x=X0;x<=X1;x+=0.01){const v=sig(x)>=th;if(v&&!hi){E.push(x);last=x;}else if(v&&x-last>=TR){E.push(x);last=x;}hi=v;}return E;}
const F=fig('qAsicCv',w=>w<560?0.74:2.15,f=>{const {ctx:c,w,h,t}=f;TN=t;bg(c,w,h);const narrow=w<560,fs=narrow?12:15;
  const per=4.6,tt=Math.max(0,t-T0),k=Math.floor(tt/per),u=tt%per,sw=Math.max(0,Math.min(1,(u-0.6)/2.4)),xn=X0+(X1-X0)*sw,E1=events(TH),E2=events(UP),n1=E1.filter(e=>e<=xn).length,n2=E2.filter(e=>e<=xn).length;
  // the chip: a grid of pixel cells, with one picked out
  const cs=narrow?h*0.2:Math.min(w*0.17,h*0.5),cx0=narrow?w*0.04:w*0.03,cy0=narrow?h*0.05:h*0.2,ng=8,cw=cs/ng;
  rectF(c,cx0-4,cy0-4,cs+8,cs+8,STEEL,2);for(let i=0;i<ng;i++)for(let j=0;j<ng;j++){const on=i===5&&j===3;rectF(c,cx0+i*cw+1,cy0+j*cw+1,cw-2,cw-2,on?YEL:'#c9d6e2',on?1.8:0.8);}
  if(narrow){txt(c,'one readout chip:',cx0+cs+14,cy0+fs,fs,'left');txt(c,'256 × 256 pixels',cx0+cs+14,cy0+fs*2.3,fs,'left');txt(c,'256 chips in the detector',cx0+cs+14,cy0+fs*3.9,fs-1,'left',MUT);}
  else{txt(c,'one readout chip',cx0+cs/2,cy0+cs+22,fs,'center');txt(c,'256 × 256 pixels',cx0+cs/2,cy0+cs+41,fs,'center');txt(c,'256 chips in the detector',cx0+cs/2,cy0+cs+62,fs-1,'center',MUT);}
  // the panel: one pixel's circuit
  const px=narrow?w*0.03:w*0.245,py=narrow?h*0.3:h*0.1,pW=narrow?w*0.94:w*0.735,pH=narrow?h*0.68:h*0.84;
  line(c,cx0+6*cw,cy0+3*cw,px,py,1.4,INK,[4,4]);line(c,cx0+6*cw,cy0+4*cw,px,py+pH,1.4,INK,[4,4]);
  rectF(c,px,py,pW,pH,'#fbfdfe',2.4);cap(c,narrow?'one pixel':'the circuit of one pixel, 75 µm square',px+10,py+(narrow?12:15),'left',fs);
  // where things are
  const L=narrow?{pad:[px+pW*0.1,py+pH*0.3],amp:[px+pW*0.3,py+pH*0.3],sc:[px+pW*0.46,py+pH*0.14,pW*0.5,pH*0.32],cmpX:px+pW*0.3,cntX:px+pW*0.72,y1:py+pH*0.66,y2:py+pH*0.88,bw:pW*0.3,bh:pH*0.13}
                 :{pad:[px+pW*0.09,py+pH*0.5],amp:[px+pW*0.2,py+pH*0.5],sc:[px+pW*0.28,py+pH*0.22,pW*0.3,pH*0.56],cmpX:px+pW*0.7,cntX:px+pW*0.9,y1:py+pH*0.32,y2:py+pH*0.72,bw:pW*0.155,bh:pH*0.2};
  const [sx,sy,sW,sH]=L.sc,ymax=1.7,SX=x=>sx+(x-X0)/(X1-X0)*sW,SY=v=>sy+sH-Math.max(-0.05,Math.min(ymax,v))/ymax*sH*0.92-sH*0.04;
  // wires
  const bus=narrow?L.amp[0]:sx+sW+pW*0.035;
  line(c,L.pad[0],L.pad[1],L.amp[0]-18,L.amp[1],2);line(c,L.amp[0]+16,L.amp[1],sx,L.amp[1],2);
  if(narrow){line(c,L.amp[0],L.amp[1]+18,L.amp[0],L.y2,2);[L.y1,L.y2].forEach(y=>line(c,L.amp[0],y,L.cmpX-L.bw/2,y,2));}
  else{line(c,sx+sW,L.amp[1],bus,L.amp[1],2);line(c,bus,L.y1,bus,L.y2,2);[L.y1,L.y2].forEach(y=>line(c,bus,y,L.cmpX-L.bw/2,y,2));}
  [L.y1,L.y2].forEach(y=>arrow(c,L.cmpX+L.bw/2,y,L.cntX-L.bw*0.42,y,INK,2,7));
  // the pad under the bump bond, and the charge arriving
  rectF(c,L.pad[0]-13,L.pad[1]-9,26,18,YEL,2);disc(c,L.pad[0],L.pad[1]-17,7,'#c3cad2',1.8);txt(c,narrow?'bump':'from the bump bond',L.pad[0],L.pad[1]+(narrow?22:26),fs-1,'center',MUT);
  if(MODE!=='noise'&&u<0.6){const q=u/0.6;c.beginPath();c.arc(L.pad[0]+(L.amp[0]-18-L.pad[0])*q,L.pad[1],5,0,7);c.fillStyle=WHITE;c.fill();pen(c,2,'#1f4f8f');c.stroke();}
  // the amplifier
  poly(c,[[L.amp[0]-18,L.amp[1]-17],[L.amp[0]-18,L.amp[1]+17],[L.amp[0]+16,L.amp[1]]],LTYEL,2);txt(c,'amplifier',L.amp[0],L.amp[1]-(narrow?26:30),fs-1,'center');
  // its output, as on an oscilloscope, with the two thresholds
  rectF(c,sx,sy,sW,sH,WHITE,2);line(c,sx,SY(0),sx+sW,SY(0),1,'#c3cbd1');
  line(c,sx,SY(TH),sx+sW,SY(TH),1.6,RED,[6,4]);line(c,sx,SY(UP),sx+sW,SY(UP),1.6,PUR,[6,4]);
  txt(c,'lower',sx+sW-4,SY(TH)-7,fs-2,'right',RED);txt(c,'upper',sx+sW-4,SY(UP)-7,fs-2,'right',PUR);
  pen(c,2.4,BLUE);c.beginPath();for(let x=X0;x<=xn;x+=0.04){const X=SX(x),Yv=SY(sig(x));x===X0?c.moveTo(X,Yv):c.lineTo(X,Yv);}c.stroke();
  E1.filter(e=>e<=xn).forEach((e,i)=>{line(c,SX(e),sy+3,SX(e),sy+sH-3,1.4,GDK,[2,3]);tag(c,i?'+1 again':'+1',SX(e)+(i?(narrow?26:32):(narrow?-12:-14)),sy+12,'center',fs-2,GDK);});
  txt(c,narrow?'the pulse':'the pulse from the amplifier',sx+4,sy+sH+(narrow?10:13),fs-1,'left',MUT);
  // the comparators and the counters
  const hi1=sig(xn)>=TH&&u>0.6&&sw<1,hi2=sig(xn)>=UP&&u>0.6&&sw<1,img=Math.floor(k/3),act=img%2,inImg=k%3,base1=inImg*E1.length,base2=inImg*E2.length;
  [[L.y1,'over the upper threshold?',PUR,hi2,base2+n2,3*E2.length],[L.y2,'over the lower threshold?',RED,hi1,base1+n1,3*E1.length]].forEach(([y,s2,col,hi,cnt,full],r)=>{
    rectF(c,L.cmpX-L.bw/2,y-L.bh/2,L.bw,L.bh,hi?(r?'#fbd3cd':'#e3d8f3'):WHITE,2.2);
    const words=narrow?[r?'over lower':'over upper','threshold?']:['over the '+(r?'lower':'upper'),'threshold?'];txt(c,words[0],L.cmpX,y-fs*0.45,fs-1,'center',col);txt(c,words[1],L.cmpX,y+fs*0.65,fs-1,'center',col);
    // two counters: one counting, one being read out. They change places at the end of each image
    const bw=L.bw*0.42,gap=4;[0,1].forEach(q=>{const on=q===act,x=L.cntX+(q?gap/2:-bw-gap/2),v=on?cnt:(img>0?full:0);rectF(c,x,y-L.bh*0.36,bw,L.bh*0.72,on?LTGRN:'#e6ebef',on?2.2:1.4);txt(c,String(v),x+bw/2,y+1,fs,'center',on?INK:'#7d8b96');});
    if(!r)txt(c,narrow?'2 counters each':'two counters for each threshold',px+pW-8,y-L.bh/2-(narrow?8:10),fs-2,'right',MUT);});
  txt(c,narrow?'green: counting. gray: being read out':'green: counting now.  gray: being read out',px+pW-8,py+pH-(narrow?9:11),fs-2,'right',MUT);
});
const say={one:'One photon: the pulse crosses the lower threshold once, and the counter goes up by one.',two:'Two photons, close together: their pulses merge. The pulse is still over the threshold one pulse-length later, so the counter goes up again.',noise:'No photon: the electrical noise never reaches the threshold, and nothing is counted.'};
function setMode(m){MODE=m;T0=TN;[['qA1','one'],['qA2','two'],['qA0','noise']].forEach(([id,v])=>$(id).setAttribute('aria-pressed',String(v===m)));setT('qAs',say[m]);F.w&&F.draw(F);}
[['qA1','one'],['qA2','two'],['qA0','noise']].forEach(([id,v])=>$(id).addEventListener('click',()=>setMode(v)));setMode('one');
}

// ---------- 3: counting at high rates ----------
if($('qRateCv')){
let LN=6;const TAU=8e-8,obs=n=>n/(1+n*TAU);   // a dead time of 80 ns, for illustration: the counted rate then levels off at 12.5 million a second, the figure reported for EIGER2 with silicon
const fmtR=n=>n>=1e6?(n/1e6).toFixed(n<1e7?1:0)+' million':n>=1e3?(n/1e3).toFixed(0)+' thousand':n.toFixed(0);
const F=fig('qRateCv',w=>w<560?1.15:2.6,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15;
  const gx=w*0.13,gw=w*0.8,gy=h*0.08,gh=h*0.7,X=l=>gx+(l-4)/4*gw,Y=l=>gy+gh*(1-(l-4)/4);
  rectF(c,gx,gy,gw,gh,WHITE,2);
  [4,5,6,7,8].forEach(l=>{line(c,X(l),gy+gh,X(l),gy+gh+5,2);txt(c,['10 thousand','100 thousand','1 million','10 million','100 million'][l-4],X(l),gy+gh+(narrow?14:17),narrow?10:fs,l===4?'left':l===8?'right':'center');if(l>4&&l<8)line(c,gx,Y(l),gx+gw,Y(l),1,'rgba(27,27,27,.18)');});
  line(c,X(4),Y(4),X(8),Y(8),1.6,MUT,[6,5]);
  pen(c,3,BLUE);c.beginPath();for(let i=0;i<=80;i++){const l=4+i/20,m=Math.log10(obs(Math.pow(10,l)));i?c.lineTo(X(l),Y(m)):c.moveTo(X(l),Y(m));}c.stroke();
  const n=Math.pow(10,LN),m=Math.log10(obs(n));line(c,X(LN),Y(LN),X(LN),Y(m),2,RED);disc(c,X(LN),Y(m),6,YEL,2);
  line(c,X(7),gy,X(7),gy+gh,1.4,RED,[4,4]);tag(c,'rated limit',X(7)-6,gy+gh-(narrow?12:14),'right',fs,RED);
  txt(c,'X-rays arriving at one pixel each second',gx+gw,gy+gh+(narrow?30:36),fs,'right',MUT);txt(c,'counted',gx+6,gy+(narrow?12:15),fs,'left',BLUE);tag(c,'every one counted',X(7.2),Y(7.55),'right',fs,MUT);
},false);
bind('qN',v=>fmtR(Math.pow(10,v))+' per second',()=>{LN=+$('qN').value;const n=Math.pow(10,LN),m=obs(n);setT('qM',fmtR(m)+' per second');setT('qLoss',(100*(1-m/n)).toFixed(1-m/n<0.1?1:0)+'%');F.w&&F.draw(F);});
}

// ---------- 4: counting statistics ----------
if($('qPoisCv')){
let LM=2;const r=rng(13),Z=[];for(let i=0;i<60;i++){const u=Math.max(1e-9,r()),v=r();Z.push(Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v));}
// below 100 X-rays the dots are true Poisson counts, each found from the same fixed random number so they move smoothly with the slider;
// above it the bell curve is indistinguishable from Poisson and is used as before
const U=Z.map(z=>0.5*(1+erf(z/Math.SQRT2))),pois=(mu,u)=>{let k=0,p=Math.exp(-mu),s=p;while(s<u&&k<2000){k++;p*=mu/k;s+=p;}return k;};
const F=fig('qPoisCv',w=>w<560?1.2:2.8,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const narrow=w<560,fs=narrow?12:15;
  const mu=Math.pow(10,LM),sg=Math.sqrt(mu),gx=w*0.13,gw=w*0.82,gy=h*0.1,gh=h*0.74,span=Math.max(4*sg,mu*0.02),Y=v=>gy+gh/2-(v-mu)/span*gh/2;
  rectF(c,gx,gy,gw,gh,WHITE,2);c.fillStyle='rgba(47,109,181,.18)';c.fillRect(gx+1,Y(mu+sg),gw-2,Y(mu-sg)-Y(mu+sg));
  line(c,gx,Y(mu),gx+gw,Y(mu),1.6,BLUE);
  Z.forEach((zz,i)=>{const v=mu<=100?pois(mu,U[i]):Math.max(0,Math.round(mu+zz*sg)),y=Math.max(gy+4,Math.min(gy+gh-4,Y(v)));c.fillStyle=INK;c.beginPath();c.arc(gx+(i+0.5)/60*gw,y,narrow?2.4:3.2,0,7);c.fill();});
  txt(c,big(mu)+'',gx-6,Y(mu),fs,'right',BLUE);txt(c,'+√N',gx-6,Y(mu+sg),fs,'right',MUT);txt(c,'−√N',gx-6,Y(mu-sg),fs,'right',MUT);
  txt(c,'the same spot, measured 60 times',gx+gw,gy+gh+(narrow?13:16),fs,'right',MUT);
},false);
bind('qMu',v=>big(Math.pow(10,v))+' X-rays',()=>{LM=+$('qMu').value;const mu=Math.pow(10,LM),sg=Math.sqrt(mu);setT('qSig','±'+(sg<10?sg.toFixed(1):big(sg)));setT('qRel',(100/sg).toFixed(sg>10?1:0)+'%');setT('qSnr',sg.toFixed(sg<10?1:0));F.w&&F.draw(F);});
}

// ---------- 5: distance, resolution and the spacing of the spots ----------
if($('qGeoCv')){
let D=300,CELL=100,GEO=null,DRAG=false;
const F=fig('qGeoCv',w=>w<560?1.0:2.1,f=>{const {ctx:c,w,h}=f;bg(c,w,h);const gr=GEO&&GEO.grab;GEO=geoDraw(c,w,h,D,w<560?12:15,w<560,DRAG);GEO.grab=gr;},false);
geoDrag('qGeoCv','qD',()=>GEO,v=>{DRAG=v;F.w&&F.draw(F);});
const up=()=>{D=+$('qD').value;CELL=+$('qCell').value;const sep=LAMBDA*D/CELL;setT('qRes',resAt(D).toFixed(2)+' Å');setT('qSep',sep.toFixed(sep<1?2:1)+' mm, or '+(sep/PIX).toFixed(0)+' pixels');setT('qAng',(Math.atan(PIX/D)*57.2958*1000).toFixed(0)+' thousandths of a degree');F.w&&F.draw(F);};
bind('qD',v=>v.toFixed(0)+' mm',up);bind('qCell',v=>v.toFixed(0)+' Å',up);
}
capK();eqButton();
})();
