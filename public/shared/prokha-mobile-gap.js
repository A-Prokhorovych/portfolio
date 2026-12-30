(()=>{
 const nav=document.querySelector(".case-mobile-tabbar, .mobile-tabbar");
 if(!nav)return;
 const body=document.body, saved=body.style.getPropertyValue("padding-bottom"), priority=body.style.getPropertyPriority("padding-bottom");
 let applied=false;
 const sync=()=>{
   const r=nav.getBoundingClientRect(), shown=getComputedStyle(nav).display!=="none" && r.height>0;
   if(shown){body.style.setProperty("padding-bottom",r.height+"px","important");applied=true}
   else if(applied){if(saved)body.style.setProperty("padding-bottom",saved,priority);else body.style.removeProperty("padding-bottom");applied=false}
 };
 new ResizeObserver(sync).observe(nav);window.addEventListener("resize",sync,{passive:true});
 window.visualViewport?.addEventListener("resize",sync,{passive:true});document.fonts.ready.then(sync);sync();
})();
