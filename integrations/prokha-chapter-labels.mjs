import { parse } from 'parse5';
const children=n=>n.childNodes||[];
const walk=(n,a=[])=>{if(n.tagName)a.push(n);for(const c of children(n))walk(c,a);return a};
const attr=(n,k)=>n?.attrs?.find(a=>a.name===k)?.value||'';
const has=(n,k)=>attr(n,'class').split(/\s+/).includes(k);
const txt=n=>n?.nodeName==='#text'?(n.value||''):children(n||{}).map(txt).join('');
const clean=s=>s.replace(/\s+/g,' ').trim();
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const loc=n=>n?.sourceCodeLocation;
const siblings=n=>children(n.parentNode).filter(c=>c.tagName);
const prev=n=>{const a=siblings(n);return a[a.indexOf(n)-1]};
const next=n=>{const a=siblings(n);return a[a.indexOf(n)+1]};
function inside(n,a){for(let p=n;p;p=p.parentNode)if(p===a)return true;return false}
const css='<style id="prokha-shared-chapter-labels">'+
'.prokha-chapter-row{display:flex;align-items:flex-start;justify-content:space-between;gap:clamp(12px,3vw,40px);width:100%;min-width:0;box-sizing:border-box}'+
'.prokha-chapter-row>h2{min-width:0;margin-block-start:0;flex:0 1 auto}'+
'.prokha-chapter-meta{font:600 13px/1.35 "Space Grotesk",Arial,sans-serif!important;letter-spacing:.045em;text-transform:uppercase;text-align:right;color:#2457f5;display:block;box-sizing:border-box;overflow-wrap:anywhere;white-space:normal}'+
'.prokha-chapter-row>.prokha-chapter-meta{padding-top:.42em;flex:0 0 auto;max-width:31%;margin-left:auto}'+
'.prokha-chapter-meta .prokha-chapter-context{display:block;color:inherit;font:inherit;opacity:.72;font-size:11px;letter-spacing:.02em;margin-top:3px}'+
'[data-prokha-chapter-slot]>.prokha-chapter-meta{margin:0 0 11px auto;padding-top:.42em;max-width:100%;width:fit-content}'+
'[data-prokha-chapter-slot]{align-self:start!important}'+
'[data-prokha-chapter-number-layout]{grid-template-columns:minmax(0,1fr)!important}'+
'[data-prokha-chapter-number-layout]>*{grid-column:1/-1!important}'+
'[data-prokha-chapter-legacy-heading]{display:block!important;grid-template-columns:minmax(0,1fr)!important}'+
':root[data-theme="dark"] .prokha-chapter-meta,.section-dark .prokha-chapter-meta,.dark .prokha-chapter-meta,.result[data-prokha-chapter-number-layout] .prokha-chapter-meta{color:#8ba4ff}'+
'@media(max-width:760px){.prokha-chapter-row{flex-direction:column;gap:7px}.prokha-chapter-row>h2{max-width:100%;width:auto}.prokha-chapter-row>.prokha-chapter-meta{order:-1;max-width:100%;padding-top:0;align-self:flex-end}.prokha-chapter-meta{font-size:11px!important}[data-prokha-chapter-slot]>.prokha-chapter-meta{padding-top:0;margin-bottom:8px}}'+
'</style>';
export function applyChapterLabels(html,slug){
 if(slug==='prokha'||html.includes('id="prokha-shared-chapter-labels"'))return html;
 const all=walk(parse(html,{sourceCodeLocationInfo:true}));const main=all.find(n=>n.tagName==='main');const head=all.find(n=>n.tagName==='head');if(!main||!loc(head)?.endTag)return html;
 const edits=[],done=new Set(),removed=new Set(),marked=new Set();
 const insert=(p,replacement)=>edits.push({start:p,end:p,replacement});
 const remove=n=>{if(!loc(n)||removed.has(n))return;removed.add(n);edits.push({start:loc(n).startOffset,end:loc(n).endOffset,replacement:''})};
 const mark=(n,name)=>{const key=loc(n)?.startTag?.endOffset+'|'+name;if(!loc(n)?.startTag||marked.has(key))return;marked.add(key);insert(loc(n).startTag.endOffset-1,' '+name)};
 function place(h,label,old,ctx='',slot=null){
  if(!h||done.has(h)||!loc(h)?.endTag||!loc(h)?.startTag)return false;
  done.add(h); if(old)remove(old);
  const meta='<span class="prokha-chapter-meta">'+esc(label)+(ctx?'<span class="prokha-chapter-context">'+esc(ctx)+'</span>':'')+'</span>';
  const parent=h.parentNode, following=next(h);
  const split=['section-head','hero-copy','chapter-head'].some(c=>has(parent,c))?following:null;
  const right=slot||split;
  if(right&&['div','p'].includes(right.tagName)&&loc(right)?.startTag){mark(right,'data-prokha-chapter-slot');insert(loc(right).startTag.endOffset,meta);}
  else{insert(loc(h).startOffset,'<div class="prokha-chapter-row">');insert(loc(h).endOffset,meta+'</div>');}
  return true;
 }
 const headings=(root)=>walk(root).filter(n=>n.tagName==='h2'&&loc(n)?.endTag&&!['sidebar-title','next-project-title'].some(c=>has(n,c)));
 if(slug==='schatzkiste'){
  for(const n of all.filter(n=>n.tagName==='small'&&inside(n,main)&&/^\d{2}\s*\/\s*\S/.test(clean(txt(n))))){const h=next(n);if(h?.tagName!=='h2')continue;const block=n.parentNode.parentNode;const slot=has(block,'duo')||has(block,'credits')?children(block).find(c=>c!==n.parentNode&&c.tagName==='div'&&(has(c,'copy')||has(block,'credits'))):null;place(h,clean(txt(n)),n,'',slot||null);}
 }else if(slug==='edimdoma'){
  for(const n of all.filter(n=>inside(n,main)&&has(n,'index')&&has(n.parentNode,'heading')&&/^\d{2}\s*\/\s*\S/.test(clean(txt(n))))){const h=headings(n.parentNode)[0];if(place(h,clean(txt(n)),n))mark(n.parentNode,'data-prokha-chapter-legacy-heading');}
 }else{
  const sidebar=all.find(n=>n.tagName==='aside'&&has(n,'case-sidebar'));
  const nav=sidebar&&walk(sidebar).find(n=>n.tagName==='nav');
  const links=nav?walk(nav).filter(n=>n.tagName==='a'&&/^#[a-zA-Z0-9_-]+$/.test(attr(n,'href'))):[];
  let sequence=0;
  for(const a of links){
   const id=attr(a,'href').slice(1);if(['start','contact','work','inhalt'].includes(id))continue;
   const sec=all.find(n=>attr(n,'id')===id&&inside(n,main));if(!sec)continue;
   const h=headings(sec)[0];if(!h)continue;
   const raw=clean(txt(a)),m=raw.match(/^(\d{1,2})\s*(?:[\/.·—–-]\s*)?(.+)$/);const num=m?m[1].padStart(2,'0'):String(++sequence).padStart(2,'0');if(m)sequence=Math.max(sequence,Number(num));const title=clean(m?m[2]:raw);if(!title)continue;
   const old=prev(h);const kicker=old&&has(old,'eyebrow')?clean(txt(old)):'';
   const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');const context=kicker&&norm(kicker)!==norm(title)?kicker:'';
   if(place(h,num+' / '+title,kicker?old:null,context)){
    const left=children(sec).find(n=>has(n,'section-number'));if(left&&/^\s*\d{1,2}\s*$/.test(txt(left))){remove(left);mark(sec,'data-prokha-chapter-number-layout');}
   }
  }
  if(!links.length&&slug==='bukhta')for(const sec of all.filter(n=>inside(n,main)&&n.tagName==='section'&&has(n,'chapter'))){const h=headings(sec)[0];const headNode=h?.parentNode;const old=headNode&&prev(headNode);const title=has(old,'eyebrow')?clean(txt(old)):'';if(title)place(h,String(++sequence).padStart(2,'0')+' / '+title,old);}
 }
 if(!done.size)return html;
 insert(loc(head).endTag.startOffset,css);
 return edits.sort((a,b)=>b.start-a.start||b.end-a.end).reduce((out,e)=>out.slice(0,e.start)+e.replacement+out.slice(e.end),html);
}
