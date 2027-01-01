/* PROKHA / Zecken – interactive study. Original tick-rig-v6 specimen assets. */
(()=> {
'use strict';
const data={"legs":[{"id":"L1","pair":1,"root":[577,446],"points":[[577,446],[541,407],[493,389],[347,346],[222,274],[151,215],[76,101],[58,105]],"ids":["L1_01_coxa","L1_02_trochanter","L1_03_femur","L1_04_genu","L1_05_tibia","L1_06_tarsus","L1_07_pretarsus"],"lengths":[53.075418038862395,51.264022471905186,152.2005256232711,144.25324953012324,92.31467922275417,136.4587849865299,18.439088914585774]},{"id":"L2","pair":2,"root":[541,484],"points":[[541,484],[488,472],[456,474],[330,488],[219,485],[131,472],[75,464],[63,475]],"ids":["L2_01_coxa","L2_02_trochanter","L2_03_femur","L2_04_genu","L2_05_tibia","L2_06_tarsus","L2_07_pretarsus"],"lengths":[54.3415126767741,32.0624390837628,126.77539193392383,111.04053313993049,88.95504482602435,56.568542494923804,16.278820596099706]},{"id":"L3","pair":3,"root":[513,565],"points":[[513,565],[490,566],[480,580],[348,638],[279,704],[199,747],[66,784],[56,800]],"ids":["L3_01_coxa","L3_02_trochanter","L3_03_femur","L3_04_genu","L3_05_tibia","L3_06_tarsus","L3_07_pretarsus"],"lengths":[23.021728866442675,17.204650534085253,144.18044250174847,95.4829827770373,90.82400563727631,138.0507153186828,18.867962264113206]},{"id":"L4","pair":4,"root":[493,655],"points":[[493,655],[470,675],[445,704],[353,816],[308,962],[262,1083],[227,1185],[219,1197]],"ids":["L4_01_coxa","L4_02_trochanter","L4_03_femur","L4_04_genu","L4_05_tibia","L4_06_tarsus","L4_07_pretarsus"],"lengths":[30.479501308256342,38.28837943815329,144.9413674559475,152.7776161615307,129.4488315899375,107.83784122468327,14.422205101855956]},{"id":"R1","pair":1,"root":[677,446],"points":[[677,446],[713,407],[760,388],[906,344],[1031,278],[1104,216],[1177,104],[1195,102]],"ids":["R1_01_coxa","R1_02_trochanter","R1_03_femur","R1_04_genu","R1_05_tibia","R1_06_tarsus","R1_07_pretarsus"],"lengths":[53.075418038862395,50.695167422546305,152.48606493709516,141.35416513141735,95.77577981932593,133.6899397860587,18.110770276274835]},{"id":"R2","pair":2,"root":[713,484],"points":[[713,484],[767,472],[799,474],[923,487],[1034,485],[1123,473],[1178,464],[1190,475]],"ids":["R2_01_coxa","R2_02_trochanter","R2_03_femur","R2_04_genu","R2_05_tibia","R2_06_tarsus","R2_07_pretarsus"],"lengths":[55.31726674375732,32.0624390837628,124.67958934805648,111.01801655587259,89.80534505250787,55.731499172371095,16.278820596099706]},{"id":"R3","pair":3,"root":[741,565],"points":[[741,565],[764,566],[774,580],[907,638],[975,704],[1055,747],[1185,786],[1196,800]],"ids":["R3_01_coxa","R3_02_trochanter","R3_03_femur","R3_04_genu","R3_05_tibia","R3_06_tarsus","R3_07_pretarsus"],"lengths":[23.021728866442675,17.204650534085253,145.09651959988565,94.76286192385707,90.82400563727631,135.72398461583714,17.804493814764857]},{"id":"R4","pair":4,"root":[761,655],"points":[[761,655],[784,675],[809,704],[902,815],[946,962],[989,1085],[1008,1185],[1011,1195]],"ids":["R4_01_coxa","R4_02_trochanter","R4_03_femur","R4_04_genu","R4_05_tibia","R4_06_tarsus","R4_07_pretarsus"],"lengths":[30.479501308256342,38.28837943815329,144.81022063376605,153.44380078712857,130.29965464267354,101.78899744078434,10.44030650891055]}],"assets":[{"id":"L1_01_coxa","type":"leg","width":480,"height":328,"offset":[510,383],"proximal":[268,252],"distal":[124,96],"src":"media/constructor/L1_01_coxa.webp"},{"id":"L1_02_trochanter","type":"leg","width":372,"height":340,"offset":[467,355],"proximal":[296,208],"distal":[104,136],"src":"media/constructor/L1_02_trochanter.webp"},{"id":"L1_03_femur","type":"leg","width":820,"height":436,"offset":[315,316],"proximal":[712,292],"distal":[128,120],"src":"media/constructor/L1_03_femur.webp"},{"id":"L1_04_genu","type":"leg","width":720,"height":572,"offset":[193,237],"proximal":[616,436],"distal":[116,148],"src":"media/constructor/L1_04_genu.webp"},{"id":"L1_05_tibia","type":"leg","width":500,"height":520,"offset":[131,175],"proximal":[364,396],"distal":[80,160],"src":"media/constructor/L1_05_tibia.webp"},{"id":"L1_06_tarsus","type":"leg","width":520,"height":576,"offset":[58,90],"proximal":[372,500],"distal":[72,44],"src":"media/constructor/L1_06_tarsus.webp"},{"id":"L1_07_pretarsus","type":"leg","width":132,"height":96,"offset":[54,90],"proximal":[88,44],"distal":[16,60],"src":"media/constructor/L1_07_pretarsus.webp"},{"id":"L2_01_coxa","type":"leg","width":384,"height":220,"offset":[467,451],"proximal":[296,132],"distal":[84,84],"src":"media/constructor/L2_01_coxa.webp"},{"id":"L2_02_trochanter","type":"leg","width":292,"height":244,"offset":[431,439],"proximal":[228,132],"distal":[100,140],"src":"media/constructor/L2_02_trochanter.webp"},{"id":"L2_03_femur","type":"leg","width":692,"height":408,"offset":[307,430],"proximal":[596,176],"distal":[92,232],"src":"media/constructor/L2_03_femur.webp"},{"id":"L2_04_genu","type":"leg","width":632,"height":392,"offset":[195,433],"proximal":[540,220],"distal":[96,208],"src":"media/constructor/L2_04_genu.webp"},{"id":"L2_05_tibia","type":"leg","width":540,"height":380,"offset":[109,423],"proximal":[440,248],"distal":[88,196],"src":"media/constructor/L2_05_tibia.webp"},{"id":"L2_06_tarsus","type":"leg","width":344,"height":288,"offset":[61,427],"proximal":[280,180],"distal":[56,148],"src":"media/constructor/L2_06_tarsus.webp"},{"id":"L2_07_pretarsus","type":"leg","width":128,"height":132,"offset":[56,452],"proximal":[76,48],"distal":[28,92],"src":"media/constructor/L2_07_pretarsus.webp"},{"id":"L3_01_coxa","type":"leg","width":336,"height":220,"offset":[454,536],"proximal":[236,116],"distal":[144,120],"src":"media/constructor/L3_01_coxa.webp"},{"id":"L3_02_trochanter","type":"leg","width":236,"height":252,"offset":[456,542],"proximal":[136,96],"distal":[96,152],"src":"media/constructor/L3_02_trochanter.webp"},{"id":"L3_03_femur","type":"leg","width":752,"height":484,"offset":[314,545],"proximal":[664,140],"distal":[136,372],"src":"media/constructor/L3_03_femur.webp"},{"id":"L3_04_genu","type":"leg","width":492,"height":544,"offset":[251,605],"proximal":[388,132],"distal":[112,396],"src":"media/constructor/L3_04_genu.webp"},{"id":"L3_05_tibia","type":"leg","width":532,"height":440,"offset":[174,671],"proximal":[420,132],"distal":[100,304],"src":"media/constructor/L3_05_tibia.webp"},{"id":"L3_06_tarsus","type":"leg","width":704,"height":392,"offset":[52,715],"proximal":[588,128],"distal":[56,276],"src":"media/constructor/L3_06_tarsus.webp"},{"id":"L3_07_pretarsus","type":"leg","width":132,"height":148,"offset":[49,775],"proximal":[68,36],"distal":[28,100],"src":"media/constructor/L3_07_pretarsus.webp"},{"id":"L4_01_coxa","type":"leg","width":388,"height":276,"offset":[421,631],"proximal":[288,96],"distal":[196,176],"src":"media/constructor/L4_01_coxa.webp"},{"id":"L4_02_trochanter","type":"leg","width":296,"height":312,"offset":[421,651],"proximal":[196,96],"distal":[96,212],"src":"media/constructor/L4_02_trochanter.webp"},{"id":"L4_03_femur","type":"leg","width":572,"height":680,"offset":[324,676],"proximal":[484,112],"distal":[116,560],"src":"media/constructor/L4_03_femur.webp"},{"id":"L4_04_genu","type":"leg","width":488,"height":784,"offset":[267,790],"proximal":[344,104],"distal":[164,688],"src":"media/constructor/L4_04_genu.webp"},{"id":"L4_05_tibia","type":"leg","width":444,"height":692,"offset":[221,933],"proximal":[348,116],"distal":[164,600],"src":"media/constructor/L4_05_tibia.webp"},{"id":"L4_06_tarsus","type":"leg","width":344,"height":572,"offset":[198,1059],"proximal":[256,96],"distal":[116,504],"src":"media/constructor/L4_06_tarsus.webp"},{"id":"L4_07_pretarsus","type":"leg","width":120,"height":148,"offset":[208,1172],"proximal":[76,52],"distal":[44,100],"src":"media/constructor/L4_07_pretarsus.webp"},{"id":"R1_01_coxa","type":"leg","width":492,"height":320,"offset":[624,385],"proximal":[212,244],"distal":[356,88],"src":"media/constructor/R1_01_coxa.webp"},{"id":"R1_02_trochanter","type":"leg","width":372,"height":416,"offset":[695,351],"proximal":[72,224],"distal":[260,148],"src":"media/constructor/R1_02_trochanter.webp"},{"id":"R1_03_femur","type":"leg","width":812,"height":440,"offset":[735,315],"proximal":[100,292],"distal":[684,116],"src":"media/constructor/R1_03_femur.webp"},{"id":"R1_04_genu","type":"leg","width":720,"height":568,"offset":[882,241],"proximal":[96,412],"distal":[596,148],"src":"media/constructor/R1_04_genu.webp"},{"id":"R1_05_tibia","type":"leg","width":516,"height":520,"offset":[998,176],"proximal":[132,408],"distal":[424,160],"src":"media/constructor/R1_05_tibia.webp"},{"id":"R1_06_tarsus","type":"leg","width":500,"height":576,"offset":[1068,90],"proximal":[144,504],"distal":[436,56],"src":"media/constructor/R1_06_tarsus.webp"},{"id":"R1_07_pretarsus","type":"leg","width":148,"height":132,"offset":[1165,83],"proximal":[48,84],"distal":[120,76],"src":"media/constructor/R1_07_pretarsus.webp"},{"id":"R2_01_coxa","type":"leg","width":392,"height":216,"offset":[694,453],"proximal":[76,124],"distal":[292,76],"src":"media/constructor/R2_01_coxa.webp"},{"id":"R2_02_trochanter","type":"leg","width":288,"height":284,"offset":[752,436],"proximal":[60,144],"distal":[188,152],"src":"media/constructor/R2_02_trochanter.webp"},{"id":"R2_03_femur","type":"leg","width":688,"height":388,"offset":[775,432],"proximal":[96,168],"distal":[592,220],"src":"media/constructor/R2_03_femur.webp"},{"id":"R2_04_genu","type":"leg","width":632,"height":384,"offset":[901,437],"proximal":[88,200],"distal":[532,192],"src":"media/constructor/R2_04_genu.webp"},{"id":"R2_05_tibia","type":"leg","width":544,"height":384,"offset":[1010,429],"proximal":[96,224],"distal":[452,176],"src":"media/constructor/R2_05_tibia.webp"},{"id":"R2_06_tarsus","type":"leg","width":340,"height":260,"offset":[1108,434],"proximal":[60,156],"distal":[280,120],"src":"media/constructor/R2_06_tarsus.webp"},{"id":"R2_07_pretarsus","type":"leg","width":120,"height":128,"offset":[1166,452],"proximal":[48,48],"distal":[96,92],"src":"media/constructor/R2_07_pretarsus.webp"},{"id":"R3_01_coxa","type":"leg","width":324,"height":212,"offset":[717,538],"proximal":[96,108],"distal":[188,112],"src":"media/constructor/R3_01_coxa.webp"},{"id":"R3_02_trochanter","type":"leg","width":236,"height":252,"offset":[740,542],"proximal":[96,96],"distal":[136,152],"src":"media/constructor/R3_02_trochanter.webp"},{"id":"R3_03_femur","type":"leg","width":736,"height":512,"offset":[752,545],"proximal":[88,140],"distal":[620,372],"src":"media/constructor/R3_03_femur.webp"},{"id":"R3_04_genu","type":"leg","width":504,"height":544,"offset":[875,610],"proximal":[128,112],"distal":[400,376],"src":"media/constructor/R3_04_genu.webp"},{"id":"R3_05_tibia","type":"leg","width":540,"height":428,"offset":[945,677],"proximal":[120,108],"distal":[440,280],"src":"media/constructor/R3_05_tibia.webp"},{"id":"R3_06_tarsus","type":"leg","width":692,"height":356,"offset":[1028,723],"proximal":[108,96],"distal":[628,252],"src":"media/constructor/R3_06_tarsus.webp"},{"id":"R3_07_pretarsus","type":"leg","width":136,"height":152,"offset":[1170,776],"proximal":[60,40],"distal":[104,96],"src":"media/constructor/R3_07_pretarsus.webp"},{"id":"R4_01_coxa","type":"leg","width":368,"height":276,"offset":[737,631],"proximal":[96,96],"distal":[188,176],"src":"media/constructor/R4_01_coxa.webp"},{"id":"R4_02_trochanter","type":"leg","width":296,"height":312,"offset":[760,651],"proximal":[96,96],"distal":[196,212],"src":"media/constructor/R4_02_trochanter.webp"},{"id":"R4_03_femur","type":"leg","width":568,"height":672,"offset":[787,679],"proximal":[88,100],"distal":[460,544],"src":"media/constructor/R4_03_femur.webp"},{"id":"R4_04_genu","type":"leg","width":488,"height":796,"offset":[865,790],"proximal":[148,100],"distal":[324,688],"src":"media/constructor/R4_04_genu.webp"},{"id":"R4_05_tibia","type":"leg","width":432,"height":728,"offset":[908,932],"proximal":[152,120],"distal":[324,612],"src":"media/constructor/R4_05_tibia.webp"},{"id":"R4_06_tarsus","type":"leg","width":308,"height":496,"offset":[948,1074],"proximal":[164,44],"distal":[240,444],"src":"media/constructor/R4_06_tarsus.webp"},{"id":"R4_07_pretarsus","type":"leg","width":124,"height":136,"offset":[991,1174],"proximal":[68,44],"distal":[80,84],"src":"media/constructor/R4_07_pretarsus.webp"},{"id":"body","type":"body","width":1992,"height":2640,"offset":[374,400],"src":"media/constructor/body.webp"},{"id":"basis_capituli","type":"body","width":636,"height":284,"offset":[547,352],"src":"media/constructor/basis_capituli.webp"},{"id":"palp_L","type":"body","width":268,"height":668,"offset":[562,195],"src":"media/constructor/palp_L.webp"},{"id":"palp_R","type":"body","width":276,"height":672,"offset":[622,194],"src":"media/constructor/palp_R.webp"},{"id":"central_mouthpart","type":"body","width":128,"height":628,"offset":[611,207],"src":"media/constructor/central_mouthpart.webp"}],"density":4};
const VIEW={x:-165,y:-165,size:1584}, D=data.density;
const limits=[[.68,1.32],[.55,1.65],[.65,1.35]];
function randomRound(){return limits.map(([lo,hi])=>{const side=Math.random()<.5;const n=side?lo+Math.random()*(.88-lo):1.12+Math.random()*(hi-1.12);return Math.round(n*100)/100})}
const initial=randomRound();
function score(p){return Math.max(0,Math.min(100,Math.round(100*(1-p.reduce((s,n,i)=>s+Math.abs(n-1)/(n<1?1-limits[i][0]:limits[i][1]-1),0)/3))))}
function clamp(n,lo,hi){return Math.max(lo,Math.min(hi,n));}
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t);}
const by=Object.fromEntries(data.assets.map(a=>[a.id,a]));
let imagesPromise;
function loadImages(){
 if(!imagesPromise) imagesPromise=Promise.all(data.assets.map(a=>new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve([a.id,i]);i.onerror=reject;i.src=a.src;}))).then(Object.fromEntries);
 return imagesPromise;
}
function legPose(leg,scale) {
 let start=leg.root.slice(),chain=[];
 for(let i=0;i<leg.ids.length;i++){
  const a=by[leg.ids[i]],p=leg.points[i],q=leg.points[i+1],n=leg.lengths[i],ux=(q[0]-p[0])/n,uy=(q[1]-p[1])/n,nx=-uy,ny=ux;
  // Preserve the original proximal sockets. Distal segments follow the previous joints exactly.
  let f=i<2?1:scale, width=1;
  let m=[(f*ux*ux+width*nx*nx)/D,(f*uy*ux+width*ny*nx)/D,(f*ux*uy+width*nx*ny)/D,(f*uy*uy+width*ny*ny)/D,0,0];
  m[4]=start[0]-m[0]*a.proximal[0]-m[2]*a.proximal[1];m[5]=start[1]-m[1]*a.proximal[0]-m[3]*a.proximal[1];
  chain.push({id:a.id,m});start=[start[0]+ux*n*f,start[1]+uy*n*f];
 }
 return chain.reverse();
}
function drawPart(ctx,img,a,m){ctx.save();ctx.transform(...m);ctx.drawImage(img,0,0,a.width,a.height);ctx.restore();}
function drawBody(ctx,img,a,f) {
 const [x,y]=a.offset,w=a.width/D,h=a.height/D;
 if(Math.abs(f-1)<.001){ctx.drawImage(img,x,y,w,h);return;}
 // Deform only the rear abdomen; the scutum and all leg roots remain stationary.
 const cx=627, xFactor=v=>1+(f-1)*smooth((v-725)/160), mapY=v=>v+(f-1)*Math.max(0,v-725)*smooth((v-725)/120);
 const strip=2;
 for(let j=0;j<img.height;j+=strip){
  let j2=Math.min(img.height,j+strip),aY=y+j*h/img.height,bY=y+j2*h/img.height,fx=xFactor((aY+bY)*.5);
  ctx.drawImage(img,0,j,img.width,j2-j,cx+(x-cx)*fx,mapY(aY),w*fx,mapY(bY)-mapY(aY)+.26);
 }
}
function draw(canvas,imgs,p){
 const ctx=canvas.getContext('2d');const d=canvas.width/VIEW.size;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(d,0,0,d,-VIEW.x*d,-VIEW.y*d);ctx.imageSmoothingQuality='high';
 for(const leg of data.legs.slice().sort((a,b)=>b.pair-a.pair)) for(const node of legPose(leg,p[0])) drawPart(ctx,imgs[node.id],by[node.id],node.m);
 drawBody(ctx,imgs.body,by.body,p[1]);
 for(const a of data.assets.filter(a=>a.type==='body'&&a.id!=='body')){
  let f=p[2],cx=627,cy=418;drawPart(ctx,imgs[a.id],a,[f/D,0,0,f/D,cx+(a.offset[0]-cx)*f,cy+(a.offset[1]-cy)*f]);
 }
}
class ZeckenBuilder extends HTMLElement {
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'});
 root.innerHTML=`
 <style>
 :host{scroll-margin-top:88px;--zb-blue:#2457F5;--zb-border:color-mix(in srgb,currentColor 16%,transparent);display:block;position:relative;font:inherit;color:inherit;box-sizing:border-box}
 *,*::before,*::after{box-sizing:border-box} .wrap{padding:0;border:0;border-radius:0}
 .specimens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,2vw,24px)}
 .specimen{border-radius:6px;position:relative;overflow:hidden;background:#eeece7;color:#202020;aspect-ratio:1/1;min-width:0}
 .specimen::before{content:"";position:absolute;inset:0;background:linear-gradient(to right,#20202008 1px,transparent 1px),linear-gradient(to bottom,#20202008 1px,transparent 1px);background-size:24px 24px;pointer-events:none}
 .specimen canvas{display:block;width:100%;height:100%;position:relative;object-fit:contain}
 .specimens{max-width:1000px;margin:0 auto}.specimen{max-height:min(48vh,480px)}
 .specimen .comparison{position:absolute;inset:0;opacity:.53;pointer-events:none;z-index:2;transition:opacity .2s ease}.specimen .comparison[hidden],.specimen .score-overlay[hidden]{display:none}
 .score-overlay{position:absolute;z-index:3;top:clamp(7px,1vw,16px);right:clamp(7px,1vw,16px);background:#2457f5;color:#fff;padding:.35em .55em;font-weight:600;font-size:clamp(16px,2.4vw,27px);line-height:1;border-radius:4px;box-shadow:0 2px 6px #0002}
 .specimen .comparison[hidden]{opacity:0}
 @media(max-width:620px){.score-overlay{font-size:15px;top:28px;right:5px}.specimen{max-height:none}}
 .tag{position:absolute;z-index:1;top:clamp(7px,1vw,16px);left:clamp(7px,1vw,16px);font-size:clamp(10px,1.1vw,13px);letter-spacing:.03em;padding:.35em .6em;border:1px solid #20202025;background:#f8f6f1;border-radius:4px;}
 .tag.live{border-color:#2457F54d;background:#2457F5;color:white}
 .controls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,2.4vw,36px);margin-top:24px}
 .control label{font-size:.92em;display:block;font-weight:600;margin-bottom:12px}
 input[type=range]{accent-color:var(--zb-blue);width:100%;cursor:ew-resize;margin:0;height:22px}
 input[type=range]:focus-visible,button:focus-visible{outline:2px solid var(--zb-blue);outline-offset:3px}
 .ends{display:flex;justify-content:space-between;font-size:.73em;opacity:.62;margin-top:3px}
 .bottom{display:grid;grid-template-columns:auto 1fr;gap:12px 24px;align-items:center;margin-top:28px}.buttons{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.buttons button.alt{margin:0}
 button{font:inherit;font-weight:600;cursor:pointer;border:none;background:var(--zb-blue);color:#fff;padding:12px 20px;min-height:44px;border-radius:3px;text-align:center}
 button.alt{color:inherit;background:transparent;border:1px solid var(--zb-border);margin:0}
 button:hover{filter:brightness(.91)}button:disabled{opacity:.5;cursor:default}
 .feedback{display:flex;flex-direction:column;justify-content:center;min-height:54px;font-size:.88em;line-height:1.45}
 .feedback strong{font-size:clamp(20px,3vw,34px);line-height:1.1;color:var(--zb-blue);font-weight:600}
 .hint{font-size:.74em;opacity:.65;line-height:1.4;margin:16px 0 0}
 .title{margin:0 0 5px;font-weight:600;font-size:clamp(1.25rem,3vw,2rem);line-height:1.14;letter-spacing:-.02em}
 .intro{font-size:.95em;line-height:1.5;margin:0 0 22px;max-width:60ch}
 .visually-hidden{position:absolute;clip:rect(0,0,0,0);width:1px;height:1px;overflow:hidden}
 @media(max-width:620px){.controls{grid-template-columns:1fr;gap:14px}.bottom{grid-template-columns:1fr;gap:12px}.wrap{padding:0}.tag{padding:.3em .4em}.buttons{display:flex;gap:12px;flex-wrap:wrap}.buttons button.alt{margin:0}.specimen{aspect-ratio:1/1.10}.specimen canvas{object-fit:contain}}
 @media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;}}
 </style>
 <section class="wrap" aria-label="Interaktive Zecken-Studie">
  <div class="specimens">
   <div class="specimen"><span class="tag">Vorlage</span><canvas width="800" height="800" role="img" aria-label="Gemeiner Holzbock, Originalmodell mit acht Beinen"></canvas></div>
   <div class="specimen"><span class="tag live">Dein Modell</span><canvas width="800" height="800" role="img" aria-label="Dein veränderbares Modell der Zecke"></canvas><canvas class="comparison" width="800" height="800" aria-hidden="true" hidden></canvas><strong class="score-overlay" aria-hidden="true" hidden></strong></div>
  </div>
  <div class="controls">
   ${[['Beinlänge','kürzer','länger'],['Hinterleib','kleiner','größer'],['Kopf','kleiner','größer']].map(([label,min,max],i)=>`<div class="control"><label for="zb-${i}">${label}</label><input id="zb-${i}" type="range" min="${limits[i][0]}" max="${limits[i][1]}" step="0.01" value="${initial[i]}" disabled><div class="ends" aria-hidden="true"><span>${min}</span><span>${max}</span></div></div>`).join('')}
  </div>
  <div class="bottom">
   <div class="buttons"><button class="check" disabled>Übereinstimmung prüfen</button><button class="alt retry" hidden>Noch einmal versuchen</button></div>
   <div class="feedback" aria-live="polite" aria-atomic="true">Das Modell wird geladen …</div>
  </div>
  <p class="hint">Spielerischer Vergleich der drei Proportionen, keine wissenschaftliche Messung.</p>
 </section>`;
 const [ref,model,overlay]=root.querySelectorAll('canvas'), scoreBadge=root.querySelector('.score-overlay'), inputs=[...root.querySelectorAll('input')],check=root.querySelector('.check'),retry=root.querySelector('.retry'),feedback=root.querySelector('.feedback');
 let p=initial.slice(), run=0, pending=0, imgs, scanAnimation=null, scanToken=0;
 const redraw=()=>{if(!imgs)return;if(pending)cancelAnimationFrame(pending);pending=requestAnimationFrame(()=>{pending=0;draw(model,imgs,p);});};
 const updateLabels=()=>{inputs.forEach((v,i)=>{let x=Number(v.value);v.setAttribute('aria-valuetext',`${Math.round(x*100)} Prozent der Vorlage`);});};
 const clearComparison=()=>{scanToken++;if(scanAnimation){scanAnimation.cancel();scanAnimation=null}overlay.hidden=true;scoreBadge.hidden=true;check.disabled=!imgs;};const neutral=()=>{clearComparison();feedback.textContent='Vergleiche die Formen und prüfe dein Ergebnis.';};
 const start=()=>loadImages().then(im=>{imgs=im;draw(ref,imgs,[1,1,1]);draw(model,imgs,p);inputs.forEach(i=>i.disabled=false);check.disabled=false;updateLabels();neutral()}).catch(()=>{feedback.textContent='Das Modell konnte nicht geladen werden.'});
 if('IntersectionObserver' in window){const near=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){near.disconnect();start()}},{rootMargin:'650px 0px'});near.observe(this)}else start();
 inputs.forEach((input,i)=>input.addEventListener('input',()=>{p[i]=Number(input.value);updateLabels();redraw();neutral();retry.hidden=true;}));
 check.addEventListener('click',()=>{
  clearComparison();const token=scanToken;
  const n=score(p),message=n>=95?'Sehr gut! Fast wie die Vorlage.':n>=80?'Schon sehr nah. Schau noch einmal auf die Proportionen.':'Schau noch einmal auf die Proportionen und versuche es erneut.';
  feedback.textContent='Proportionen werden verglichen …';retry.hidden=true;check.disabled=true;
  const ctx=overlay.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,overlay.width,overlay.height);ctx.globalCompositeOperation='source-over';ctx.drawImage(ref,0,0);ctx.globalCompositeOperation='source-in';ctx.fillStyle='#2457f5';ctx.fillRect(0,0,overlay.width,overlay.height);ctx.globalCompositeOperation='source-over';overlay.hidden=false;
  const reveal=()=>{if(token!==scanToken)return;scanAnimation=null;scoreBadge.textContent=n+' %';scoreBadge.hidden=false;feedback.innerHTML=`<strong class="visually-hidden">${n} % Übereinstimmung.</strong><span>${message}</span>`;retry.hidden=false;check.disabled=false;const r=scoreBadge.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight)this.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
  const r=overlay.getBoundingClientRect();if(r.top<80||r.top>innerHeight-120)this.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden||!overlay.animate){reveal();return}
  scanAnimation=overlay.animate([{opacity:0,offset:0},{opacity:.53,offset:.20},{opacity:.18,offset:.29},{opacity:.68,offset:.39},{opacity:.18,offset:.48},{opacity:.68,offset:.58},{opacity:.18,offset:.67},{opacity:.68,offset:.81},{opacity:.53,offset:1}],{duration:1900,easing:'ease-in-out'});
  scanAnimation.finished.then(reveal).catch(()=>{});
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&scanAnimation)scanAnimation.finish()});
 retry.addEventListener('click',()=>{
  p=randomRound();inputs.forEach((i,j)=>i.value=p[j]);updateLabels();redraw();neutral();retry.hidden=true;inputs[0].focus();
 });
 }
}
if(!customElements.get('zecken-builder'))customElements.define('zecken-builder',ZeckenBuilder);
// Read-only test surface; no dependencies and no network calls.
ZeckenBuilder.score=score;ZeckenBuilder.legPose=legPose;ZeckenBuilder.rigData=data;
})();
