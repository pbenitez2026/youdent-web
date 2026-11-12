"use client";

import { useEffect } from "react";

export function EditorialMotion() {
  useEffect(()=>{
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[]=[];
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting || preference.matches) return;
        animations.push(entry.target.animate([{opacity:.7,transform:"translateY(18px)"},{opacity:1,transform:"translateY(0)"}],{duration:650,easing:"cubic-bezier(.2,.8,.2,1)"}));
        observer.unobserve(entry.target);
      });
    },{threshold:.18});
    document.querySelectorAll("[data-reveal]").forEach(e=>observer.observe(e));
    const reduce=()=>{if(preference.matches) animations.forEach(a=>a.cancel());};
    preference.addEventListener("change",reduce);
    return ()=>{observer.disconnect();preference.removeEventListener("change",reduce);animations.forEach(a=>a.cancel());};
  },[]);
  return null;
}
