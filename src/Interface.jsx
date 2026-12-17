import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

// Parallel traces represent the two document amounts. Their separation is the discrepancy.
export function Comparator({ step }) {
  const reduced = useReducedMotion();
  const target = useMotionValue(0);
  const rotation = useSpring(target, { stiffness: 95, damping: 18 });
  function tilt(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    target.set(((event.clientX - box.left) / box.width - .5) * 9);
  }
  return <svg className="comparator" viewBox="0 0 500 192" role="img"
    aria-label="Two streams represent the order and invoice. Their separation marks the price discrepancy."
    onPointerMove={tilt} onPointerLeave={() => target.set(0)}>
    <defs>
      <pattern id="scope-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0H0V20" fill="none" stroke="#31403d" strokeWidth=".6"/>
      </pattern>
    </defs>
    <rect width="500" height="192" fill="url(#scope-grid)"/>
    <motion.g style={{ rotate: reduced ? 0 : rotation, transformOrigin: "50% 50%" }}>
      {["#8de1ca","#ff7969"].map((color, channel) =>
        <motion.g key={color} stroke={color} fill="none" animate={{opacity: step === 0 && !channel ? .28 : 1}}>
          {Array.from({ length: 25 }, (_, i) => {
            const t = i / 24;
            const path = channel
              ? `M-10 ${99+t*15} C90 ${109+t*55} 124 ${-85+t*170} 248 ${69+t*50} S387 ${216-t*195} 512 ${68+t*12}`
              : `M-10 ${118+t*10} C87 ${85-t*42} 142 ${240-t*150} 248 ${126-t*38} S391 ${-39+t*144} 512 ${121+t*12}`;
            return <motion.path key={i} d={path} strokeWidth={i % 6 === 0 ? 1.4 : .7}
              initial={reduced ? false : {pathLength:0}} animate={{pathLength:1}}
              transition={{duration:1.3, delay:t*.25}}/>;
          })}
        </motion.g>)}
    </motion.g>
    <path d="M452 79v45m-4-45h8m-8 45h8" stroke="#fff0cd" fill="none"/>
    <text x="15" y="22">ORDER / ₹100</text><text x="367" y="174">INVOICE / ₹120</text>
  </svg>;
}

export function ContactDesk() {
  const [topic, setTopic] = useState("AI engineering role");
  const [message, setMessage] = useState("");
  const address = "renoldstephen23@gmail.com";
  return <form className="contact-desk" onSubmit={event => {
    event.preventDefault();
    location.href = "mailto:"+address+"?subject="+encodeURIComponent(topic)+"&body="+encodeURIComponent(message);
  }}>
    <label>Reason for reaching out<select value={topic} onChange={e=>setTopic(e.target.value)}>
      <option>AI engineering role</option><option>Project collaboration</option><option>Research enquiry</option>
    </select></label>
    <label>Your message<textarea required maxLength={2200} rows="3" value={message}
      placeholder="Tell me about the team or the problem you’re working on." onChange={e=>setMessage(e.target.value)}/></label>
    <button className="draft-button"><Mail size={16}/> Open email draft <ArrowUpRight size={17}/></button>
  </form>;
}
