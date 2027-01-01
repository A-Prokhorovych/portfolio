import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";
import postcss from "postcss";
import { applyChapterLabels } from "./prokha-chapter-labels.mjs";

const BASE = "/portfolio/";
const ASSET = "shared/prokha-case-footer";
const walk = (n, out = []) => {
  if (n.tagName) out.push(n);
  for (const child of n.childNodes || []) walk(child, out);
  return out;
};
const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
const hasClass = (node, cls) => (attr(node, "class") || "").split(/\s+/).includes(cls);
const location = node => node.sourceCodeLocation;
const source = (html, node) => html.slice(location(node).startOffset, location(node).endOffset);

// Keep exactly the rules that style the homepage contact block and its controls.
// The homepage's compiled scope attributes are retained on the shared markup.
const footerSelector = /(?:\.contact(?:\b|-)|\.theme-toggle|\.theme-(?:moon|sun)|\.hero-field|\.control-arrow|\.magnetic-text)/;
function footerStyles(container) {
  const target = postcss.root();
  for (const n of container.nodes || []) {
    if (n.type === "rule") {
      const selectors = n.selectors.filter(s => footerSelector.test(s));
      if (selectors.length) { const clone = n.clone(); clone.selectors = selectors; target.append(clone); }
    } else if (n.type === "atrule" && n.name === "media") {
      const sub = footerStyles(n);
      if (sub.nodes.length) { const clone = n.clone({ nodes: [] }); clone.append(sub.nodes); target.append(clone); }
    }
  }
  return target;
}

// Existing modern case pages contain a theme-only prefix before their sidebar
// navigation code. Retire that prefix without touching the navigation logic.
const oldThemePrefix = /const root=document\.documentElement,media=matchMedia\("\(prefers-color-scheme: dark\)"\),toggle=document\.querySelector\("\.case-theme-toggle"\);let manual=null;function apply\(\)\{[^}]*\}toggle\.addEventListener\("click",\(\)=>\{[^}]*\}\);media\.addEventListener\("change",\(\)=>\{[^}]*\}\);apply\(\);(?=const links=)/g;
const fallbackMarker = '<meta name="prokha-case-theme-fallback" content="true">';
function transformCase(html, footer, cssLink, jsLink, fontLink, supportsTheme) {
  const nodes = walk(parse(html, { sourceCodeLocationInfo: true }));
  const main = nodes.find(n => n.tagName === "main");
  const head = nodes.find(n => n.tagName === "head");
  if (!main?.sourceCodeLocation || !head?.sourceCodeLocation?.endTag) throw new Error("Case missing main/head");
  const existing = nodes.filter(n =>
    attr(n, "id") === "contact" || (n.tagName === "footer" && n.parentNode?.tagName === "body"));
  if (existing.some(n => !location(n))) throw new Error("Cannot determine existing footer position");
  const sorted = existing.sort((a,b) => location(a).startOffset-location(b).startOffset);
  // A nested old footer is removed with its enclosing contact section, if any.
  const ranges = [];
  for (const n of sorted) {
    const l=location(n);
    if (!ranges.some(r=>l.startOffset>=r.start && l.endOffset<=r.end))
      ranges.push({start:l.startOffset,end:l.endOffset});
  }
  const pos = ranges.length ? ranges[0].start : location(main).endOffset;
  const footerBlock = "\n" + footer + "\n" + jsLink + "\n";
  const edits = ranges.map((r,i)=>({...r,replacement:i===0?footerBlock:""}));
  if (!ranges.length) edits.push({start:pos,end:pos,replacement:footerBlock});
  const fontPresent = nodes.some(n=>n.tagName==="link" &&
    (attr(n,"href")||"").includes("family=Archivo") && (attr(n,"href")||"").includes("Space+Grotesk"));
  const headPos=head.sourceCodeLocation.endTag.startOffset;
  edits.push({start:headPos,end:headPos,replacement:(fontPresent?"":fontLink)+cssLink+(supportsTheme?"":fallbackMarker)});
  edits.sort((a,b)=>b.start-a.start);
  let result=html;
  for(const edit of edits) result=result.slice(0,edit.start)+edit.replacement+result.slice(edit.end);
  // The legacy event binding would overwrite the new SVG icons. Preserve the
  // separate sidebar synchronization in the same inline script.
  if(result.includes('toggle=document.querySelector(".case-theme-toggle")')){
    const prior=result;
    result=result.replace(oldThemePrefix,"");
    if(prior===result || result.includes('toggle=document.querySelector(".case-theme-toggle")'))
      throw new Error("Unrecognized legacy theme handler; refusing to publish duplicate handlers");
  }
  const after=walk(parse(result,{sourceCodeLocationInfo:true}));
  const contacts=after.filter(n=>attr(n,"id")==="contact");
  if(contacts.length!==1 || !hasClass(contacts[0],"prokha-shared-footer") ||
    after.filter(n=>hasClass(n,"theme-toggle")).length!==1)
    throw new Error("Footer validation failed");
  return normalizeCaseControls(result);
}


/* Normalize portfolio controls only, leaving media and artwork intact. */
const UI_PATHS = {
  left:"M20 12H5m6-6-6 6 6 6", right:"M4 12h15m-6-6 6 6-6 6",
  up:"M12 20V5m-6 6 6-6 6 6", down:"M12 4v15m-6-6 6 6 6-6",
  external:"M6 18 18 6M8 6h10v10", close:"M6 6 18 18M18 6 6 18",
  prev:"M14.5 6.5 9 12l5.5 5.5", next:"M9.5 6.5 15 12l-5.5 5.5"
};
const uiSvg = (kind, extra="") => '<svg class="prokha-ui-arrow'+(extra?' '+extra:'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+UI_PATHS[kind]+'"></path></svg>';
const uiText = n => n.nodeName==="#text" ? (n.value||"") : (n.childNodes||[]).map(uiText).join("");
const uiGlyphs = {"←":"left","→":"right","↑":"up","↓":"down","↗":"external","‹":"prev","›":"next","×":"close"};
const uiTextNodes = (n, out=[]) => {
  if(n.tagName==="svg"||n.tagName==="img"||n.tagName==="picture")return out;
  if(n.nodeName==="#text"){out.push(n);return out;}
  for(const c of n.childNodes||[])uiTextNodes(c,out);
  return out;
};
function normalizeCaseControls(html) {
  const nodes=walk(parse(html,{sourceCodeLocationInfo:true})), edits=[];
  const add=(start,end,replacement)=>{if(Number.isInteger(start)&&Number.isInteger(end)&&end>=start)edits.push({start,end,replacement});};
  for(const n of nodes.filter(n=>n.tagName==="a"||n.tagName==="button")){
    const l=location(n);if(!l?.startTag||!l?.endTag)continue;
    const c=attr(n,"class")||"";
    const prev=n.tagName==="button"&&(attr(n,"data-gallery-prev")!==undefined||attr(n,"data-archive-prev")!==undefined||/(?:^|\s)(?:c-prev|sk-prev)(?:\s|$)/.test(c));
    const next=n.tagName==="button"&&(attr(n,"data-gallery-next")!==undefined||attr(n,"data-archive-next")!==undefined||/(?:^|\s)(?:c-next|sk-next)(?:\s|$)/.test(c));
    if(prev||next){add(l.startTag.endOffset,l.endTag.startOffset,uiSvg(prev?"prev":"next","prokha-carousel-symbol"));continue;}
    const close=n.tagName==="button"&&(/(?:schließ|schliess|close|entfernen)/i.test(attr(n,"aria-label")||"")||/(?:^|\s)(?:close|modal-close|case-runner-close)(?:\s|$)/.test(c));
    // Replace edge glyphs in action labels, not arrows used within sentences.
    for(const t of uiTextNodes(n)){
      const loc=location(t);if(!loc)continue;
      let raw=html.slice(loc.startOffset,loc.endOffset);
      const old=raw;
      raw=raw.replace(/^(\s*)([←→↑↓↗‹›×])(?=\s|$)/,(m,space,g)=>g==="×"&&!close?m:space+uiSvg(uiGlyphs[g]));
      raw=raw.replace(/([←→↑↓↗‹›×])(\s*)$/,(m,g,space)=>g==="×"&&!close?m:uiSvg(uiGlyphs[g])+space);
      if(raw!==old)add(loc.startOffset,loc.endOffset,raw);
    }
    // Existing small diagonal SVGs are the same navigation icon at a different scale.
    for(const svg of walk(n,[]).filter(x=>x.tagName==="svg"&&hasClass(x,"ext-arrow"))){
      const sl=location(svg);if(sl)add(sl.startOffset,sl.endOffset,uiSvg("external","ext-arrow"));
    }
  }
  edits.sort((a,b)=>b.start-a.start||b.end-a.end);
  let result=html,last=html.length;
  for(const e of edits){if(e.end>last)continue;result=result.slice(0,e.start)+e.replacement+result.slice(e.end);last=e.start;}
  return result;
}


/* Same public presentation links the case already provides; do not broaden access. */
const FIGMA_CASES={
  eichenberg:{key:"sRnGhdXNY2bPq60NpVl1MQ",anchor:"farben"},
  "dr-langhammer":{key:"p9MAkSxXEAVutaAM55az8h",anchor:"typografie"},
  "adhs-ulm":{key:"EyxmtEhr0BJEktvQXI1A1l",anchor:"typografie"},
  schatzkiste:{key:"v2vHHnomaIUTED1ZQlgZtT",anchor:"archive"},
  bukhta:{key:"BPTp7T8ScyCf3fn3TViDLK",anchor:"outro",single:true}
};
const htmlEsc=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
function appendCaseFigma(html,slug){
  const cfg=FIGMA_CASES[slug];if(!cfg||html.includes('id="prokha-figma-design"'))return html;
  const nodes=walk(parse(html,{sourceCodeLocationInfo:true}));
  const main=nodes.find(n=>n.tagName==="main");
  const link=nodes.find(n=>n.tagName==="a"&&(attr(n,"href")||"").startsWith("https://www.figma.com/design/"+cfg.key+"/"));
  if(!main||!link)return html; // never guess a private or absent URL
  const destination=new URL(attr(link,"href"));
  const embed=new URL(destination.href);embed.hostname="embed.figma.com";embed.searchParams.set("embed-host","prokha");embed.searchParams.set("theme","system");embed.searchParams.set("viewport-controls","true");embed.searchParams.set("page-selector",cfg.single?"false":"true");
  const viewer='<div class="prokha-figma-section" id="prokha-figma-design"><h3>Gestaltung in Figma</h3><div class="prokha-figma-frame"><iframe title="Interaktiver Figma-Entwurf" loading="lazy" src="'+htmlEsc(embed.href)+'" allow="fullscreen" allowfullscreen></iframe></div><p class="prokha-figma-link"><a href="'+htmlEsc(destination.href)+'" target="_blank" rel="noopener noreferrer">In Figma öffnen '+uiSvg("external")+'</a></p></div>';
  if(slug==="schatzkiste"){
    const bottom=nodes.find(n=>hasClass(n,"sk-archive-bottom"));if(bottom&&location(bottom)){const l=location(bottom);return html.slice(0,l.startOffset)+viewer+html.slice(l.endOffset);}
  }
  let target=nodes.find(n=>attr(n,"id")===cfg.anchor);
  if(slug==="bukhta")target=nodes.find(n=>n.tagName==="section"&&hasClass(n,"outro"));
  target=target||nodes.find(n=>attr(n,"id")==="typografie")||main;
  const end=location(target)?.endTag?.startOffset;
  return Number.isInteger(end)?html.slice(0,end)+viewer+html.slice(end):html;
}

export default function prokhaCaseFooter(){
  return {
    name:"prokha-case-footer",
    hooks:{
      "astro:build:done":async({dir,logger})=>{
        const out=fileURLToPath(dir);
        const home=await readFile(join(out,"index.html"),"utf8");
        const nodes=walk(parse(home,{sourceCodeLocationInfo:true}));
        const original=nodes.find(n=>attr(n,"id")==="contact");
        if(!original || !hasClass(original,"contact")) throw new Error("Homepage footer missing");
        const footer=source(home,original).replace(/class="contact section"/,'class="contact section prokha-shared-footer"');
        if(!footer.includes("prokha-shared-footer") || !footer.includes("theme-moon") || !footer.includes("theme-sun"))
          throw new Error("Homepage contact design changed unexpectedly");
        const fonts=nodes.find(n=>n.tagName==="link"&&(attr(n,"href")||"").includes("family=Archivo")&&(attr(n,"href")||"").includes("Space+Grotesk"));
        if(!fonts) throw new Error("Homepage font link missing");
        const cssParts=[];
        for(const node of nodes){
          const href=attr(node,"href")||"";
          if(node.tagName==="link"&&attr(node,"rel")==="stylesheet"&&href.startsWith(BASE)&&href.endsWith(".css")){
            cssParts.push(await readFile(join(out,href.slice(BASE.length)),"utf8"));
          }else if(node.tagName==="style")cssParts.push(node.childNodes?.map(x=>x.value||"").join("")||"");
        }
        let css=cssParts.map(part=>footerStyles(postcss.parse(part)).toString()).join("\n");
        if(!css.includes(".contact")||!css.includes(".theme-toggle"))throw new Error("Homepage contact styles not found");
        css+=`
/* Shared shell: scope typography and spacing to the portfolio contact block. */
.prokha-shared-footer#contact{--accent:#2457f5;--body:"Space Grotesk",Arial,sans-serif;--display:"Archivo",Arial,sans-serif;--control-font:15px;--control-height:48px;--control-weight:600;position:relative;isolation:isolate;overflow:hidden;display:block;width:100%;max-width:none;margin:0;padding:0 0 32px;border-top:1px solid rgba(255,255,255,.25);background:#2457f5;color:#fff;font-family:var(--body);-webkit-font-smoothing:antialiased;scroll-margin-top:72px}
.prokha-shared-footer,.prokha-shared-footer *{box-sizing:border-box}
.prokha-shared-footer#contact a{color:inherit;text-decoration:none}
.prokha-shared-footer#contact h2{color:#fff;font-family:var(--display);font-weight:600;letter-spacing:-.055em;line-height:.98}
.prokha-shared-footer#contact footer{background:transparent;color:#fff;width:auto;max-width:none;min-height:0;border-bottom:0;border-left:0;border-right:0}
.prokha-shared-footer#contact footer>p{margin:0;color:#fff;line-height:1.35;font-size:12px}
.prokha-shared-footer#contact footer a{color:#fff}
.prokha-shared-footer#contact .contact-address{text-decoration:underline;text-underline-offset:4px;overflow-wrap:anywhere}
.prokha-shared-footer#contact .contact-button:focus-visible,.prokha-shared-footer#contact a:focus-visible,.prokha-shared-footer#contact button:focus-visible{outline:2px solid #fff;outline-offset:3px}
.prokha-shared-footer#contact .contact .contact-field{pointer-events:none}
@media(max-width:760px){.prokha-shared-footer#contact footer>p{display:none}.prokha-shared-footer#contact footer>div{width:100%;display:flex;flex-wrap:nowrap;gap:16px;align-items:center}.prokha-shared-footer#contact footer>div>a{white-space:nowrap;flex-shrink:0}.prokha-shared-footer#contact .theme-toggle{margin-left:auto;flex-shrink:0}}
@media(max-width:374px){.prokha-shared-footer#contact footer>div{gap:10px}}
/* Legacy case templates use the same neutral palette in dark mode. Leave
   project imagery, color-coded sections and project-specific CSS untouched. */
:root[data-prokha-footer-theme-fallback][data-theme="dark"]{color-scheme:dark;--bg:#18191c;--paper:#202125;--surface:#202125;--ink:#f4f3f0;--muted:#bcbec6;--line:#45464c;--rule:#45464c;--ocean:#f4f3f0;--soft:#282c38}
:root[data-prokha-footer-theme-fallback][data-theme="dark"] body{background:#18191c;color:#f4f3f0}
:root[data-prokha-footer-theme-fallback][data-theme="dark"] .site-header,:root[data-prokha-footer-theme-fallback][data-theme="dark"] .case-sidebar{background:#18191c;color:#f4f3f0;border-color:#45464c}
:root[data-prokha-footer-theme-fallback][data-theme="dark"] .button.dark{background:#f4f3f0;color:#18191c}

/* PROKHA: actual action icons use the same rounded paths as the style guide. */
.prokha-ui-arrow{display:inline-block;width:18px;height:18px;vertical-align:-.18em;flex:none;pointer-events:none}
.case-back .prokha-ui-arrow,.back .prokha-ui-arrow{width:16px;height:16px}
:root :is(.gallery-arrows,.carousel-controls,.film-controls,.sk-archive-controls)>button{display:inline-grid!important;place-items:center!important;width:38px!important;height:38px!important;min-width:38px!important;min-height:38px!important;padding:0!important;border-radius:4px!important;box-sizing:border-box;border:1px solid var(--line,var(--rule,#d9d9df))!important;background:transparent!important;color:var(--ink,currentColor)!important;flex:0 0 auto}
:root :is(.gallery-arrows,.carousel-controls,.film-controls,.sk-archive-controls)>button:hover,:root :is(.gallery-arrows,.carousel-controls,.film-controls,.sk-archive-controls)>button[aria-pressed="true"]{border-color:#2457f5!important;color:#2457f5!important}
:root :is(.gallery-arrows,.carousel-controls,.film-controls,.sk-archive-controls)>button>svg{width:18px!important;height:18px!important;display:block;margin:auto}
:root :is(.carousel-controls,.sk-archive-controls)>button[aria-pressed]>svg{width:15px!important;height:15px!important}
:root :is(.carousel-controls,.sk-archive-controls) button[aria-pressed] svg path[fill="currentColor"],:root :is(.carousel-controls,.sk-archive-controls) button[aria-pressed] svg[fill="currentColor"] path{stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:650px),(pointer:coarse){:root :is(.gallery-arrows,.carousel-controls,.film-controls,.sk-archive-controls)>button{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}}

/* Media controls may update their text at runtime. Use the same SVG silhouettes
   without interfering with their original handlers or aria labels. */
:root :is(.mini-play,.mockup-play,.proto-toggle,.zecken-hero-motion,.c-pause,.sk-pause,.mood-pause){font-size:0!important;display:inline-grid!important;place-items:center!important;padding:0!important;box-sizing:border-box}
:root button:is(.mini-play,.mockup-play,.proto-toggle,.zecken-hero-motion,.c-pause,.sk-pause,.mood-pause)>svg{display:none!important}
:root :is(.mini-play,.mockup-play,.proto-toggle,.zecken-hero-motion,.mood-pause){width:38px!important;height:38px!important;min-width:38px;min-height:38px;border-radius:50%!important}
:root :is(.mini-play,.mockup-play,.proto-toggle,.zecken-hero-motion,.c-pause,.sk-pause,.mood-pause)::before{content:"";display:block;width:15px;height:15px;background:currentColor;mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M5.5 4 12.5 8 5.5 12Z' fill='black' stroke='black' stroke-width='1.6' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
:root :is(.mini-play,.mockup-play,.proto-toggle,.zecken-hero-motion,.c-pause,.sk-pause,.mood-pause):is([aria-label*="pausieren"],[aria-pressed="false"])::before{mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M6 3v10M11 3v10' stroke='black' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E")}
@media(pointer:coarse){:root :is(.mini-play,.mockup-play,.proto-toggle,.zecken-hero-motion,.mood-pause){min-width:44px;min-height:44px;width:44px!important;height:44px!important}}
@media(prefers-reduced-motion:reduce){:root .mood-pause{display:none!important}}
.prokha-figma-section{width:100%;min-width:0;margin:clamp(28px,5vw,60px) 0 0;color:var(--ink);box-sizing:border-box}
.prokha-figma-section h3{font:600 clamp(21px,2.4vw,32px)/1.14 "Archivo",Arial,sans-serif;letter-spacing:-.035em;margin:0 0 16px}
.prokha-figma-frame{height:clamp(420px,68vh,720px);width:100%;border:1px solid var(--line,#d9d9df);border-radius:4px;overflow:hidden;background:var(--surface,#fff)}
.prokha-figma-frame iframe{display:block;width:100%;height:100%;border:0}
.prokha-figma-link{font:400 13px/1.35 "Space Grotesk",Arial,sans-serif;margin:12px 0 0;text-align:right}
.prokha-figma-link a{color:inherit;text-decoration:underline;text-underline-offset:3px}
@media(max-width:650px){.prokha-figma-frame{height:60svh;min-height:320px}.prokha-figma-section{margin-top:24px}}
`;
        const sharedDir=join(out,"shared");
        await mkdir(sharedDir,{recursive:true});
        await writeFile(join(out,ASSET+".css"),css);
        const cssLink=`<link rel="stylesheet" href="${BASE+ASSET}.css">`;
        const jsLink=`<script defer src="${BASE+ASSET}.js?v=theme-top-2"></script>`;
        let count=0;
        for(const entry of await readdir(join(out,"projects"),{withFileTypes:true})){
          if(!entry.isDirectory())continue;
          const path=join(out,"projects",entry.name,"index.html");
          let html;
          try{html=await readFile(path,"utf8")}catch(e){if(e.code==="ENOENT")continue;throw e}
          const caseNodes=walk(parse(html,{sourceCodeLocationInfo:true}));
          let caseCss=caseNodes.filter(n=>n.tagName==="style").map(n=>n.childNodes?.map(x=>x.value||"").join("")||"").join("\n");
          for(const node of caseNodes){
            const href=attr(node,"href")||"";
            if(node.tagName==="link"&&attr(node,"rel")==="stylesheet"&&href.startsWith(BASE)&&href.endsWith(".css")){
              try{caseCss+="\n"+await readFile(join(out,href.slice(BASE.length)),"utf8")}catch(e){if(e.code!=="ENOENT")throw e}
            }
          }
          const supportsTheme=/data-theme[^{}]*dark/.test(caseCss);
          try{const updated=appendCaseFigma(applyChapterLabels(transformCase(html,footer,cssLink,jsLink,source(home,fonts),supportsTheme),entry.name),entry.name);await writeFile(path,updated);count++;}
          catch(e){throw new Error(`Footer for ${entry.name}: ${e.message}`)}
        }
        for(const relative of ["index.html","archive/index.html"]){const path=join(out,relative);try{const raw=await readFile(path,"utf8");const normalized=normalizeCaseControls(raw).replace("</head>","<style id=\"prokha-common-arrow-style\">.prokha-ui-arrow{display:inline-block;width:18px;height:18px;vertical-align:-.18em;flex:none;pointer-events:none}.archive-case-link .prokha-ui-arrow{width:15px;height:15px}</style>"+"</head>");await writeFile(path,normalized);}catch(e){if(e.code!=="ENOENT")throw e;}}
        logger.info(`Unified homepage footer on ${count} case pages`);
      }
    }
  }
}
