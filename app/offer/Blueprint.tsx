"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { useStillMode } from "./ScrollEffects";

const range = (count:number) => Array.from({length: count}, (_,i) => i);

// One front elevation repeated along the depth axis. Both skins meet at the ridge.
function Frame() {
  return <g fill="none" stroke="#ebc17a">
    <path d="M105 353V201L215 198L325 301V453M105 216L325 316M105 201L325 301" strokeWidth="2"/>
    <path d="M105 201L125 225L145 200L165 243L185 199L205 262L225 208L245 280L265 245L285 298L305 282L325 316"/>
    <path d="M111 353V217M319 450V315M215 198V266" />
  </g>;
}

export default function Blueprint() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useStillMode();
  const {scrollYProgress} = useScroll({target:ref,offset:["start 0.25","end start"]});
  const lift = useTransform(scrollYProgress,[0,.65,1],[0,-78,-84]);
  const frame = useTransform(scrollYProgress,[0,1],[0,-38]);
  const foundation = useTransform(scrollYProgress,[0,1],[0,52]);
  const drift = useTransform(scrollYProgress,[0,1],[0,86]);
  return <div ref={ref} className="drawing" aria-hidden="true">
    <svg viewBox="0 0 650 560" fill="none" strokeLinejoin="round">
      <defs>
        <pattern id="survey-grid" width="64" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 0L64 30M64 0L0 30" stroke="#90c3d6" strokeWidth=".65"/>
        </pattern>
        <pattern id="cladding" width="7" height="12" patternUnits="userSpaceOnUse">
          <path d="M1 0V12" stroke="#e6c789" opacity=".29"/>
        </pattern>
        <linearGradient id="slab" x2="0" y2="1">
          <stop stopColor="#253541"/><stop offset="1" stopColor="#101821"/>
        </linearGradient>
        <linearGradient id="copper-sheet" x2=".8" y2=".65">
          <stop stopColor="#b98546"/><stop offset=".45" stopColor="#55442d"/>
          <stop offset=".68" stopColor="#866338"/><stop offset="1" stopColor="#2f271e"/>
        </linearGradient>
        <linearGradient id="lights" x2="1" y2=".6">
          <stop stopColor="#a7e0f3" stopOpacity=".7"/><stop offset=".42" stopColor="#294855"/>
          <stop offset="1" stopColor="#eacc88" stopOpacity=".8"/>
        </linearGradient>
      </defs>
      <motion.g style={{y:reduce ? 0 : drift}}>
        <path d="M-60 366L335 182L720 360L322 552Z" fill="url(#survey-grid)" opacity=".32"/>
        {range(6).map(i => <path key={i} d={"M"+(90+i*94)+" 48v433"} stroke="#d6ae71" strokeDasharray="3 7" opacity=".38"/>)}
      </motion.g>
      <motion.g style={{y:reduce ? 0 : foundation}} stroke="#ba935b">
        {[20,9,0].map(n=><path key={n} transform={"translate(0 "+n+")"} d="M40 353L338 217L617 344L319 480Z" fill="url(#slab)" opacity={n ? .72 : 1}/>)}
        <path d="M40 353L338 217L617 344L319 480Z" fill="url(#survey-grid)" stroke="#f8d895"/>
        <path d="M55 370L312 487M332 488L612 360M109 355L108 420M321 451V512M565 343V407" strokeDasharray="5 5"/>
        {range(8).map(i=><path key={i} d="M0 0l37 17m-37-17l-19 9" transform={"translate("+(342+i*30)+" "+(451-i*13.75)+")"} opacity=".65"/>)}
      </motion.g>
      <motion.g style={{y:reduce ? 0 : frame}}>
        {range(7).reverse().map(i=><g key={i} transform={"translate("+(40*i)+" "+(-18*i)+")"} opacity=".7"><Frame /></g>)}
        <g transform="matrix(1 .4545 0 1 105 201)" stroke="#dfb674">
          <rect width="220" height="152" fill="#292623"/>
          <rect width="220" height="152" fill="url(#cladding)"/>
          {[14,87].map(x=><g key={x} transform={"translate("+x+" 65)"}>
            <rect width="62" height="87" fill="#0e171d" strokeWidth="3"/>
            {range(10).map(i=><path key={i} d={"M2 "+(7+i*8)+"h58"} opacity=".58"/>)}
            <rect x="4" y="28" width="54" height="7" fill="url(#lights)"/>
          </g>)}
          <rect x="173" y="91" width="31" height="61" fill="#131e24"/>
          <rect x="177" y="96" width="23" height="23" fill="url(#lights)"/>
          <rect x="11" y="20" width="197" height="26" fill="url(#lights)"/>
          {range(12).map(i=><path key={i} d={"M"+(16*i+20)+" 20v26"} stroke="#152029" strokeWidth="3"/>)}
        </g>
        <g transform="matrix(1 -.45 0 1 325 301)" stroke="#d2ae71">
          <rect width="240" height="152" fill="url(#slab)"/>
          <rect width="240" height="152" fill="url(#cladding)" opacity=".65"/>
          {range(6).map(i=><g key={i} transform={"translate("+(i*40)+" 0)"}>
            <path d="M1 0v152" strokeWidth="3"/>
            <rect x="5" y="21" width="31" height="26" fill="url(#lights)"/>
            <path d="M20 21v26M5 34h31" stroke="#101923" strokeWidth="2"/>
            <path d="M5 57l30 84M35 57L5 141" opacity=".32"/>
          </g>)}
          <path d="M0 132H240M0 138H240M0 6H240M0 51H240"/>
        </g>
        <Frame />
      </motion.g>
      <motion.g style={{y:reduce ? 0 : lift}} stroke="#f0c579">
        <path d="M99 185L209 182L455 71L345 74Z" fill="#26282a"/>
        <path d="M209 182L455 71L572 180L326 291Z" fill="url(#copper-sheet)" fillOpacity=".95"/>
        {range(32).map(i=><path key={i} transform={"translate("+(7.7*i)+" "+(-3.47*i)+")"} d="M99 185L209 182L326 291" opacity=".56"/>)}
        <path d="M99 185L209 182L326 291L572 180V186L326 297L209 188L99 191Z" fill="#422f1a"/>
        <path d="M209 182L455 71M99 185L345 74" strokeWidth="3"/>
        {[0,1,2].map(i=><g key={i} transform={"translate("+(61*i)+" "+(-27.5*i)+")"}>
          <path d="M274 217L320 196L349 223L303 244Z" fill="url(#lights)"/>
          <path d="M274 217v6l29 27 46-21v-6l-46 21Z" fill="#171d22"/>
          <path d="M289 210l29 27m-14-34 29 27"/>
        </g>)}
      </motion.g>
      <g stroke="#efc980" strokeWidth="1" opacity=".85">
        <path d="M105 174V116M345 67V13M101 137L349 25M98 131l14 12M338 21l14 12M579 180h32M579 345h32M598 177v171M593 186l10-10M593 350l10-10"/>
        {[[86,353],[319,480],[584,344],[338,217]].map(([x,y])=><g key={x} transform={"translate("+x+" "+y+")"}>
          <circle r="5" fill="#0b1014"/><path d="M-10 0h20M0-10v20"/>
        </g>)}
      </g>
    </svg>
  </div>;
}
