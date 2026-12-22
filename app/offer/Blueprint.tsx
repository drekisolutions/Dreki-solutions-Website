"use client";

import { Apple, Cookie, Croissant, Gift, Wheat, Search, Megaphone, Play, Users, ChartColumn } from "lucide-react";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { useStillMode } from "./ScrollEffects";

const range = (count:number) => Array.from({length: count}, (_,i) => i);

export default function Blueprint({ focus = "seo-ai-search" }: { focus?: string }) {
  const icons = focus === "food-makers-giveaway"
    ? [Gift, Wheat, Croissant, Apple, Cookie]
    : [Search, Megaphone, Play, Users, ChartColumn];
  const index = ["seo-ai-search","paid-ads-creative","video-marketing","outbound-leads","marketing-analytics"].indexOf(focus);
  if (index > 0) [icons[0], icons[index]] = [icons[index], icons[0]];
  const [Center, Left, Right, BottomLeft, BottomRight] = icons;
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
        <radialGradient id="globe" cx=".34" cy=".3" r=".75">
          <stop stopColor="#395468"/><stop offset=".74" stopColor="#0d1b29"/>
          <stop offset=".95" stopColor="#192e3a"/><stop offset="1" stopColor="#6595ac"/>
        </radialGradient>
        <linearGradient id="gold-ring" x2=".88" y2=".6">
          <stop stopColor="#d79948"/><stop offset=".47" stopColor="#fff1bb"/>
          <stop offset="1" stopColor="#b17637"/>
        </linearGradient>
        <radialGradient id="beacon">
          <stop stopColor="#ffe499"/><stop offset="1" stopColor="#f0aa41" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="badge" x2=".3" y2="1">
          <stop stopColor="#42596a"/><stop offset=".7" stopColor="#0e1821"/>
        </linearGradient>
      </defs>
      <motion.g style={{y:reduce ? 0 : drift}}>
        <path d="M-60 366L335 182L720 360L322 552Z" fill="url(#survey-grid)" opacity=".32"/>
        {range(6).map(i => <path key={i} d={"M"+(90+i*94)+" 48v433"} stroke="#d6ae71" strokeDasharray="3 7" opacity=".38"/>)}
      </motion.g>
      <motion.g style={{y:reduce ? 0 : foundation}} stroke="url(#gold-ring)">
        {[1,.86,.54].map(k=><ellipse key={k} cx="325" cy="436" rx={230*k} ry={68*k} opacity={k*.55}/>)}
        <ellipse cx="325" cy="436" rx="135" ry="27" fill="url(#beacon)" stroke="none" opacity=".65"/>
      </motion.g>
      <motion.g style={{y:reduce ? 0 : frame}}>
        <g transform="translate(325 256) rotate(18)" stroke="#9cd3e4">
          <circle r="184" fill="url(#globe)"/>
          <circle r="202" strokeDasharray="1 6" strokeWidth="6" opacity=".7"/>
          {range(7).map(i=><ellipse key={i} rx={184*Math.sin((i+1)*Math.PI/16)} ry="184" opacity=".53"/>)}
          {range(11).map(i=>{
            const angle=(i-5)*Math.PI/12;
            return <ellipse key={i} cy={177*Math.sin(angle)} rx={184*Math.cos(angle)} ry={47*Math.cos(angle)} opacity=".47"/>;
          })}
        </g>
        <g transform="translate(325 256) rotate(-26)" stroke="url(#gold-ring)">
          <path d="M-290 0a290 87 0 0 1 154-77M143-76A290 87 0 1 1 -290 0" strokeWidth="3"/>
          <path d="M-304 0a304 102 0 0 0 608 0" strokeDasharray="5 8"/>
          {[-1,1].map(side=><g key={side} transform={"translate("+side*133+" 77)"}>
            <circle r="26" fill="url(#beacon)" stroke="none"/><circle r="5" fill="#fff6d5"/>
          </g>)}
        </g>
      </motion.g>
      <motion.g style={{y:reduce ? 0 : lift}}>
        {([ [Center,325,235,76], [Left,135,142,43], [Right,513,115,43],
          [BottomLeft,120,383,43], [BottomRight,512,390,43] ] as const).map(([Icon,x,y,r])=>
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r={r+9} stroke="#ffdb8d" opacity=".4"/>
            <circle r={r} fill="url(#badge)" stroke="url(#gold-ring)" strokeWidth="3"/>
            <Icon x={-r*.56} y={-r*.56} size={r*1.12} color="#ffe1a0" strokeWidth={1.5}/>
          </g>)}
      </motion.g>
    </svg>
  </div>;
}
