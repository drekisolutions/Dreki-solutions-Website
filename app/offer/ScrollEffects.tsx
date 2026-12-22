"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { animate, inView, scroll, stagger } from "motion";
import { motion, useMotionValue, useSpring } from "motion/react";

const spring = { type: "spring", stiffness: 180, damping: 23, mass: 1.1 } as const;

const query = "(prefers-reduced-motion: reduce)";
function subscribe(listener: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change",listener);
  return () => media.removeEventListener("change",listener);
}

export function useStillMode() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
}

function Tracer() {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const opacity = useMotionValue(0);
  const trail = {stiffness: 310, damping: 29};
  const tailX = useSpring(x,trail);
  const tailY = useSpring(y,trail);
  const glowX = useSpring(tailX,{stiffness:190,damping:24});
  const glowY = useSpring(tailY,{stiffness:190,damping:24});
  const fade = useSpring(opacity,{stiffness:260,damping:30});
  useEffect(() => {
    const fine = matchMedia("(any-pointer:fine)");
    let active: HTMLElement | null = null;
    function clear() {
      opacity.set(0);
      active?.classList.remove("lit");
      active = null;
    }
    function track(e:PointerEvent) {
      if (!fine.matches || e.pointerType !== "mouse") return clear();
      if (!opacity.get()) {
        tailX.jump(e.clientX); tailY.jump(e.clientY);
        glowX.jump(e.clientX); glowY.jump(e.clientY);
      }
      x.set(e.clientX); y.set(e.clientY);
      opacity.set(e.target instanceof Element && e.target.closest("a, button, input, textarea, summary, label") ? .34 : 1);
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>(".offer .tile,.offer details,.desktop-nav a,.services-toggle") : null;
      if (active !== el) {
        active?.classList.remove("lit");
        active = el;
        el?.classList.add("lit");
      }
      if (el) {
        const bounds = el.getBoundingClientRect();
        el.style.setProperty("--mx", e.clientX-bounds.left+"px");
        el.style.setProperty("--my", e.clientY-bounds.top+"px");
      }
    }
    window.addEventListener("pointermove",track,{passive:true});
    document.documentElement.addEventListener("pointerleave",clear);
    window.addEventListener("blur",clear);
    return () => {
      window.removeEventListener("pointermove",track);
      document.documentElement.removeEventListener("pointerleave",clear);
      window.removeEventListener("blur",clear);
      clear();
    };
  },[x,y,opacity,tailX,tailY,glowX,glowY]);
  return <motion.div aria-hidden className="cursor-light" style={{opacity:fade}}>
    <motion.i style={{x:glowX,y:glowY}}/>
    <motion.b style={{x:tailX,y:tailY}}/>
  </motion.div>;
}

export default function ScrollEffects() {
  const marker = useRef<HTMLDivElement>(null);
  const reduced = useStillMode();
  useEffect(() => {
    const root = marker.current?.closest("main");
    if (!root || reduced) return;
    const cleanup: Array<() => void> = [];
    const track = root.querySelector<HTMLElement>("#how-it-works");
    if (track) {
      cleanup.push(scroll(progress => {
        track.style.setProperty("--journey",String(Math.min(1,progress*1.12)));
      },{target:track,offset:["start 66%","end 65%"]}));
      cleanup.push(() => track.style.removeProperty("--journey"));
    }
    for (const selector of ["#giveaway-prizes .tiles", "#giveaway-selection .tile", "#search .tiles","#how-it-works .tile","#services .capability","#about .offer-heading","#faq .offer-heading"]) {
      root.querySelectorAll<HTMLElement>(selector).forEach(el=>{
        cleanup.push(inView(el,()=>{
          const group = el.matches(".tiles,.comparison");
          const items = group ? Array.from(el.querySelectorAll<HTMLElement>(".tile")) : [el];
          const shift = el.matches(".capability") ? {x:[-24,0]} : {y:[group?38:24,0]};
          const playback = animate(items, { ...shift, opacity:[.52,1] }, {
            ...spring, delay:stagger(.09),
          });
          cleanup.push(()=>playback.cancel());
        },{margin:"0px 0px -4% 0px"}));
      });
    }
    const links=Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-header .desktop-nav a[href^='#']"));
    if (links.length) {
      const sections = Array.from(root.querySelectorAll("section"));
      const update = () => {
        const current = sections.find(s=>{
          const rect=s.getBoundingClientRect();
          return rect.top<=innerHeight*.38 && rect.bottom>innerHeight*.38;
        });
        for(const a of links) {
          if (current && a.hash==="#"+current.id) a.setAttribute("aria-current","location");
          else a.removeAttribute("aria-current");
        }
      };
      update();
      window.addEventListener("scroll",update,{passive:true});
      cleanup.push(()=>{window.removeEventListener("scroll",update); links.forEach(a=>a.removeAttribute("aria-current"));});
    }
    return () => cleanup.forEach(fn=>fn());
  },[reduced]);
  return <div ref={marker} className="fx-layer" aria-hidden>{!reduced && <Tracer />}</div>;
}
