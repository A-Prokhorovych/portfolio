import {readFile,writeFile,readdir} from "node:fs/promises";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {parse} from "parse5";
const base="/portfolio/";
function exactly(s,oldText,newText,label){if(s.split(oldText).length!==2)throw new Error(label+" not unique");return s.replace(oldText,newText)}
function walk(node,out=[]){if(node.tagName)out.push(node);for(const n of node.childNodes||[])walk(n,out);return out}
function patchZecken(s){
 const old='<small>Gemeiner Holzbock · <i>Ixodes ricinus</i> · <time datetime="2026">2026</time></small>';
 const replacement='<small>· <time datetime="2026">2026</time> · <a class="z-portfolio-brand" href="/portfolio/projects/zecken/">PROKHA ↗</a></small>';
 s=exactly(s,JSON.stringify(old).slice(1,-1),JSON.stringify(replacement).slice(1,-1),"Zecken footer title");
 s=exactly(s,"<title>Kleine Zecke. Große Fragen.</title>","<title>Kleine Zecke. Große Fragen. · 2026 · PROKHA</title>","Zecken page title");
 const nodes=walk(parse(s,{sourceCodeLocationInfo:true}));const about=nodes.find(n=>n.attrs?.some(a=>a.name==="id"&&a.value==="z-about"));
 const body=about?.childNodes?.find(n=>n.tagName==="div"&&n.attrs?.some(a=>a.name==="class"&&a.value.includes("z-dedication")));
 const pos=body?.sourceCodeLocation?.endTag?.startOffset;if(pos==null)throw new Error("About project text not found");
 const invite='<p class="z-portfolio-invite">Möchten Sie Ihre eigene Idee zum Leben erwecken? <a href="/portfolio/">Lassen Sie uns darüber sprechen. ↗</a></p>';
 s=s.slice(0,pos)+invite+s.slice(pos);
 const currentNodes=walk(parse(s,{sourceCodeLocationInfo:true}));
 const headEnd=currentNodes.find(n=>n.tagName==="head")?.sourceCodeLocation?.endTag?.startOffset ?? currentNodes.find(n=>n.tagName==="body")?.sourceCodeLocation?.startTag?.startOffset;
 const bodyEnd=currentNodes.find(n=>n.tagName==="body")?.sourceCodeLocation?.endTag?.startOffset;
 if(headEnd==null||bodyEnd==null)throw new Error("Missing Zecken document boundaries");
 const css=`<style>
.z-footer-id{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}
.z-footer-id small{display:inline-flex;align-items:baseline;gap:5px}
.z-portfolio-brand,.z-portfolio-invite a{color:#ffaa00;text-decoration:underline;text-underline-offset:.2em}
.z-portfolio-invite{border-top:1px solid currentColor;padding-top:1.2em;margin-top:1.6em}
.scrollcue[data-gesture="touch"] .scrollcue-scroll{display:inline!important;white-space:nowrap}
.scrollcue[data-gesture="touch"] .scrollcue-key{display:none!important}
.scrollcue[data-gesture="desktop"] .scrollcue-scroll{display:none!important}
.scrollcue[data-gesture="desktop"] .scrollcue-key{display:inline-flex!important;white-space:nowrap}
@keyframes scroll-clock-up{0%{translate:0 53px;opacity:.5}15%{opacity:1}78%{translate:0 0;opacity:1}100%{translate:0 0;opacity:.25}}
.scrollcue[data-gesture="touch"]>span::after{animation:scroll-clock-up 1.95s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){.scrollcue[data-gesture="touch"]>span::after{animation:none;top:26px}}
</style>`;
 s=s.slice(0,bodyEnd)+'<script defer src="/portfolio/shared/zecken-scroll-gesture.js"></script>'+s.slice(bodyEnd);
 return s.slice(0,headEnd)+css+s.slice(headEnd);
}
export default function portfolioPolish(){return{name:"portfolio-polish",hooks:{"astro:build:done":async({dir,logger})=>{
 const out=fileURLToPath(dir);let list=[join(out,"index.html"),join(out,"archive/index.html")];
 for(const d of await readdir(join(out,"projects"),{withFileTypes:true}))if(d.isDirectory())list.push(join(out,"projects",d.name,"index.html"));
 let n=0;
 for(const f of list){let s;try{s=await readFile(f,"utf8")}catch(e){if(e.code==="ENOENT")continue;throw e}
   // All portfolio pages with a bottom tab bar measure its actual height.
   if(!s.includes("case-mobile-tabbar")&&!s.includes("mobile-tabbar"))continue;
   s=exactly(s,"</body>",'<script defer src="/portfolio/shared/prokha-mobile-gap.js"></script></body>',"mobile footer gap body");
   await writeFile(f,s);n++;
 }
 const f=join(out,"zecken","index.html"),s=await readFile(f,"utf8");await writeFile(f,patchZecken(s));
 logger.info(`Aligned mobile footer to visible navigation on ${n} pages; updated Zecken gestures and portfolio links`);
}}}}
