(()=>{
const ds=document.querySelector('#feed'),cutFrame=ds, ground=325;
function svgNode(tag,attrs,parent){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));parent.append(el);return el}
const whole=svgNode('g',{},ds),wholeParts={};
for(const src of animal.querySelectorAll('svg>g>g')){const rect=src.querySelector('rect');if(!rect)continue;rect.id='piece-'+src.id;wholeParts[src.id]=svgNode('use',{href:'#'+rect.id},whole)}
svgNode('rect',{width:960,height:510,fill:'#f7f4eb'},cutFrame);
svgNode('path',{d:'M0 325H960V510H0Z',fill:'#e7c3b4'},cutFrame);
svgNode('path',{d:'M0 325H960',stroke:'#976f61','stroke-width':2},cutFrame);
for(let i=0;i<95;i++){const x=(i*127)%960,y=342+(i*61)%147;svgNode('path',{d:'M'+x+' '+y+' q6 -2 13 0',stroke:'#c99e8c',opacity:.47,fill:'none'},cutFrame)}
cutFrame.append(whole);
const caption=svgNode('text',{x:40,y:57,'font-size':25,'font-family':'system-ui',fill:'#443b32'},cutFrame);
const fig=svgNode('g',{},cutFrame),mouthBlades=[-1,1].map(()=>svgNode('path',{fill:'none',stroke:'#287778','stroke-linecap':'round','stroke-width':2.6},fig));
for(const l of rig.filter(l=>!l.side))for(const i of l.ids)wholeParts['limb'+i].style.filter='brightness(.70)';
function fullAttachment(t){
 const ease=(a,b)=>sm(clamp((t-a)/(b-a))),speed=129/.72;
 // Integrate a decelerating last step. Distance drives the existing gait sampler.
 const end=2.7,slowFrom=1.95,dt=Math.max(0,Math.min(end-slowFrom,t-slowFrom));
 const travel=speed*(Math.min(t,slowFrom)+dt-dt*dt/(2*(end-slowFrom))),cycle=travel/129;
 const brace=ease(1.95,3.2),lower=ease(2.25,4.15),pull=ease(5.9,8.25),probe=ease(4.15,5.9);
 const gait=1-brace,neckX=466+.55*travel, neckY=205+68*lower+10*pull;
 const tilt=.045+.165*lower, co=Math.cos(tilt),si=Math.sin(tilt);
 function bodyPoint(x,y){const u=-(y-291)*.55,v=(x-595)*.19;return [neckX+co*u-si*v,neckY+si*u+co*v]}
 function rigid(el,A,B,C,D,x,y,ox,oy){el.setAttribute('transform','matrix('+[A,B,C,D,x-A*ox-C*oy,y-B*ox-D*oy].join(' ')+')')}
 rigid(wholeParts.body60,-si*.19,co*.19,-co*.55,-si*.55,neckX,neckY,595,291);
 const angle=.08+(Math.PI/2-.08)*lower,heading=[Math.cos(angle),Math.sin(angle)],normal=[-heading[1],heading[0]];
 const point=(dist,across=0)=>[neckX+heading[0]*dist+normal[0]*across,neckY+heading[1]*dist+normal[1]*across];
 function mouthPart(k,cx,cy,origin,ang,length,width){
  rigid(wholeParts[k],-Math.sin(ang)*width,Math.cos(ang)*width,-Math.cos(ang)*length,-Math.sin(ang)*length,origin[0],origin[1],cx,cy)
 }
 mouthPart('body31',595,291,point(0),angle,.48,.38);
 const base=point(14),length=(ground-273-14)/(266-159);
 mouthPart('body14',595,266,base,angle,length,.40);
 for(const [k,sgn,x] of [['body15',-1,571],['body16',1,619]]){
 const a=angle+sgn*(.06+1.19*ease(2.7,4.15));mouthPart(k,x,266,point(13,sgn*3),a,.36,.32)
 }
 const sweep=clamp((t-5.9)/2.35)*3, flex=(1-Math.cos(2*Math.PI*sweep))/2;
 for(let i=0;i<2;i++){let sg=i?1:-1,osc=Math.sin(2*Math.PI*(2.5*probe+i*.5))*Math.sin(Math.PI*probe);
 const root=point(24,sg*1.6),tip=point(50+4*probe+4*osc+2*flex,sg*(1.7+3.5*flex)),mid=point(43,sg*(2.3+4*flex));mouthBlades[i].setAttribute('d','M'+root.join(' ')+' Q'+mid.join(' ')+' '+tip.join(' '));mouthBlades[i].style.opacity=lower}
 for(const l of rig){
 const pair=l.pair,sg=l.side?1:-1,n=l.ids.length,pts=l.pts,start=bodyPoint(...pts[0]),phase=(cycle+[[.06,.58],[.51,.02],[.13,.69],[.62,.22]][pair][l.side])%1,duty=[.52,.64,.66,.65][pair];
 const airborne=Math.sin(Math.PI*clamp((phase-duty)/(1-duty)))**2*gait;
 let prev;
 for(let j=0;j<=n;j++){
 const w=j/n,at=pts[j],key='limb'+l.ids[Math.min(n-1,j)],m=sample(key,'walk',cycle),along=m[1]*at[0]+m[3]*at[1]+m[5]-at[1];
 // Profile silhouettes are articulated in the sagittal plane. Side identifies the draw layer.
 const toeX=neckX+[112,5,-116,-255][pair]+sg*[10,17,14,19][pair]-.55*along;
 const q=Math.sin(Math.PI*w),x=start[0]*(1-w)+toeX*w+q*([31,20,-9,-24][pair]+brace*(pair===0?-31:0));
 const y=start[1]*(1-w)+(ground-1-17*airborne)*w-q*([40,51,48,35][pair]-(pair===0?24*brace:5*brace));
 if(j){const a=pts[j-1],vx=at[0]-a[0],vy=at[1]-a[1],len=Math.hypot(vx,vy),ux=vx/len,uy=vy/len,ex=(x-prev[0])/len,ey=(y-prev[1])/len,elen=Math.max(.0001,Math.hypot(ex,ey)),nx=-ey/elen*.29,ny=ex/elen*.29;
 const e=wholeParts['limb'+l.ids[j-1]];rigid(e,ex*ux-nx*uy,ey*ux-ny*uy,ex*uy+nx*ux,ey*uy+ny*ux,...prev,...a);if(pair===0&&j===n)wholeParts['limb'+(l.ids[j-1]+1)].setAttribute('transform',e.getAttribute('transform'))}
 prev=[x,y]
 }}
 caption.textContent=t<2?'Подход':t<3.2?'Последний шаг и опора':t<4.15?'Перенос веса':t<5.9?'Работа хелицер':t<8.25?'Вхождение гипостома':'Закрепление';
 
}

const slider=document.querySelector('#feedTime'),play=document.querySelector('#play');let timer=0,last=0;
function stop(){cancelAnimationFrame(timer);timer=0;last=0;play.textContent='Animation starten'}
function advance(now){if(document.querySelector('.c4').inert){stop();return}let t=Math.min(9,+slider.value+(last?(now-last)/1000:0));last=now;slider.value=t;fullAttachment(t);if(t>=9)stop();else timer=requestAnimationFrame(advance)}
play.onclick=()=>{if(timer)return stop();if(+slider.value>=9)slider.value=0;play.textContent='Pause';timer=requestAnimationFrame(advance)};
slider.oninput=()=>{stop();fullAttachment(+slider.value)};fullAttachment(0);
})();