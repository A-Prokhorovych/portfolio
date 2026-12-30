(()=>{
 const cue=document.querySelector(".scrollcue");if(!cue)return;
 const touch=matchMedia("(pointer:coarse)");
 const platform=navigator.userAgentData?.platform||navigator.platform||"";
 const isMac=/mac/i.test(platform),mobileOS=/android|iphone|ipad|ipod/i.test(navigator.userAgent);
 const swipe=cue.querySelector(".scrollcue-scroll"),key=cue.querySelector(".scrollcue-key");
 const apply=(kind)=>{
  cue.dataset.gesture=kind;
  if(kind==="touch"){swipe.textContent="Nach oben wischen";cue.setAttribute("aria-label","Mit dem Finger nach oben wischen, um weiterzulesen")}
  else{
   const msg=isMac?"Mit dem Trackpad scrollen oder ":"Mit dem Mausrad nach unten scrollen oder ";
   if(key?.firstChild?.nodeType===Node.TEXT_NODE)key.firstChild.textContent=msg;
   cue.setAttribute("aria-label",isMac?"Mit Trackpad oder Pfeiltaste nach unten weiter":"Mausrad nach unten oder Pfeiltaste nach unten für den nächsten Schritt");
  }
 };
 const initial=()=>apply(touch.matches||mobileOS?"touch":"desktop");
 initial();touch.addEventListener("change",initial);
 document.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")apply("touch");else if(e.pointerType==="mouse")apply("desktop")},{passive:true});
})();
