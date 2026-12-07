(()=>{
const chapters=[...document.querySelectorAll('.chapter')],links=[...document.querySelectorAll('nav a')];
const stages=[['Eier','Viele Eier. Ein neuer Kreislauf beginnt.'],['Larve','Die Larve hat sechs Beine und sucht einen ersten Wirt.'],['Nymphe','Nach der Häutung hat die Nymphe acht Beine.'],['AdulteZecke','Die erwachsene Zecke erreicht das letzte Entwicklungsstadium.'],['Paarung','Männchen und Weibchen paaren sich.'],['Eiablage','Das Weibchen legt nach der Blutmahlzeit Eier ab.']];
let specimen=0;
function showStage(delta){specimen=(specimen+delta+6)%6;const [name,copy]=stages[specimen],image=document.querySelector('.specimen');image.src='bilder/imgProbe'+name+'.webp';image.alt=name;lifeName.textContent=name==='AdulteZecke'?'Adulte Zecke':name;lifeDesc.textContent=copy;counter.textContent=(specimen+1)+' / 6';if(!reduced.matches)image.animate([{transform:'scale(.8)',filter:'blur(3px)'},{transform:'scale(1)',filter:'blur(0)'}],{duration:360})}
prev.onclick=()=>showStage(-1);next.onclick=()=>showStage(1);showStage(0);
const tips=[['Helle, lange Kleidung','Lange Ärmel, lange Hosen und geschlossene Schuhe tragen.'],['Hose in die Socken','Die Socken über die Hosenbeine ziehen. Auf heller Kleidung fallen Zecken leichter auf.'],['Repellent verwenden','Ein Mittel gegen Zecken nach Herstellerangaben anwenden. Die Wirkung ist zeitlich begrenzt.'],['Den Körper absuchen','Nach dem Aufenthalt in der Natur besonders Kniekehlen, Achseln und Haaransatz prüfen.'],['Zecken rasch entfernen','Mit einer Pinzette hautnah fassen und langsam herausziehen. Die Zecke dabei nicht quetschen.'],['FSME-Impfschutz prüfen','Die Impfung schützt vor FSME. Gegen Borreliose schützt sie nicht.']];
tips.forEach(([title],i)=>protection.add(new Option((i+1)+' · '+title,i)));protection.onchange=()=>{let i=+protection.value;protectCopy.textContent=tips[i][1];const im=document.querySelector('.protectImage');im.src='bilder/'+(i?'imgIllustration'+(i>1?i-1:''):'imgSchutzIllustrationKleidung')+'.webp';im.alt=tips[i][0]};protection.onchange();
charge.oninput=()=>{document.querySelector('.habitat').style.setProperty('--charge',(45-charge.value*.32)+'%');layout()};document.querySelectorAll('[data-layer]').forEach(x=>x.onchange=()=>document.getElementById('layer'+x.dataset.layer).hidden=!x.checked);
let starts=[],heights=[],H=0;
function measure(){H=hero.clientHeight;starts=[];heights=[];let y=0;chapters.forEach(c=>{starts.push(y);let h=Math.max(H,c.firstElementChild.scrollHeight);heights.push(h);y+=h+.35*H});track.style.height=(y+H*.25)+'px';layout()}
function layout(){const y=scrollY;let active=0;chapters.forEach((c,i)=>{const d=y-starts[i],h=heights[i],overflow=h-H,hold=.35*H;
let shift=d<0?Math.max(-H,d):d<overflow?0:Math.max(0,d-overflow-hold);
let inside=Math.max(0,Math.min(overflow,d));if(reduced.matches){shift=shift<-H*.5?-H:shift>H*.5?H:0}
c.style.visibility=Math.abs(shift)>=H?'hidden':'visible';c.style.transform='translateY('+shift+'px)';c.firstElementChild.style.transform='translateY('+(-inside)+'px)';if(d>=-H*.48)active=i});
chapters.forEach((c,i)=>c.inert=i!==active);links.forEach((a,i)=>a.setAttribute('aria-current',String(i===active)));document.body.dataset.chapter=active;
const mobile=innerWidth<=760, blend=sm(clamp((y/H-.15)/.8));
let x=50+(mobile?34:30)*blend,top=54-(mobile?47:40)*blend;
const progress=(y-starts[active])/Math.max(H,heights[active]);if(active>0&&!reduced.matches){x+=(mobile?2.5:4)*Math.sin(progress*Math.PI*2);top+=(mobile?2:5)*Math.sin(progress*Math.PI*2)}
if(active===3){x-=(mobile?4:18)*(+charge.value/100);top+=(mobile?9:25)*(+charge.value/100)}
animal.style.setProperty('--left',x+'%');animal.style.setProperty('--top',top+'%');const large=Math.min(innerWidth*(mobile?.84:.46),H*.59),small=Math.min(innerWidth*(mobile?.20:.15),H*.22);animal.style.setProperty('--size',(large+(small-large)*blend)+'px');
}
function go(i){scrollTo(0,starts[i]);layout()}
document.querySelectorAll('a[href^="#kapitel-"]').forEach(a=>a.onclick=e=>{e.preventDefault();const i=+a.hash.split('-')[1];history.pushState(null,'',a.hash);go(i);const target=chapters[i].querySelector('h1,h2');target.tabIndex=-1;target.focus({preventScroll:true})});
function restore(){if(/^#kapitel-[0-9]$/.test(location.hash))go(+location.hash.slice(-1))}
addEventListener('scroll',layout,{passive:true});addEventListener('resize',measure);addEventListener('popstate',restore);new ResizeObserver(measure).observe(document.querySelector('.annotations'));measure();restore();
})();
(()=>{
 const menu=document.querySelector('#county'),region=document.querySelector('.map');
 function highlight(id){const paths=[...region.querySelectorAll('[data-area]')];const p=paths.find(el=>el.dataset.area===id);paths.forEach(el=>el.classList.toggle('selected',el===p));menu.value=id;countyStatus.textContent=p?p.dataset.name+' · '+(['kein ausgewiesenes FSME-Risikogebiet','FSME-Risikogebiet','seit 2026 FSME-Risikogebiet'][Number(p.closest('span').id.slice(-1))]):''}
 menu.onchange=()=>highlight(menu.value);
 region.addEventListener('click',e=>{if(e.target.dataset.area)highlight(e.target.dataset.area)});
})();
