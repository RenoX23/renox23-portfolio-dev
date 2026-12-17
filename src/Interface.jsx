import React, { useEffect, useState } from "react";
import { motion, useScroll, useVelocity, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

const routes = [
  { name: "Route", code: "classify(input) → ranked_queue", layers: ["Features", "Classifier", "Review queue"], id: "issuelens", note: "Compare a model with simple rules before choosing how to route the request." },
  { name: "Retrieve", code: "retrieve(query) → cite_or_abstain", layers: ["Index", "Retriever", "Evidence"], id: "finaudit", note: "Check answer faithfulness against the retrieved source. Abstain when the evidence is missing." },
  { name: "Act", code: "propose(action) → policy → approval", layers: ["Planner", "Guardrails", "Approval"], id: "resolveops", note: "Separate the model’s proposal from permission to act. Route consequential actions through a human checkpoint." },
];

export function Atmosphere() {
  const {scrollY} = useScroll();
  const velocity = useVelocity(scrollY);
  const shift = useSpring(useTransform(velocity, [-2800,0,2800], [-60,0,60]), {stiffness:115,damping:24});
  const reduced = useReducedMotion();
  return <motion.div aria-hidden="true" className="atmosphere" style={{ y: reduced ? 0 : shift }}/>;
}

export function SystemConsole({studio, openProject}) {
  const [index,setIndex] = useState(2);
  const route = routes[index];
  const reduced = useReducedMotion();
  const [command,setCommand] = useState("");
  const [feedback,setFeedback] = useState("");
  const [stage,setStage] = useState(0);
  const [playing,setPlaying] = useState(true);
  useEffect(()=>{
    if (!playing || reduced) return;
    const timer = setInterval(()=>setStage(value=>(value+1)%3),1150);
    return ()=>clearInterval(timer);
  },[playing,reduced]);
  return <article className="system-console" aria-label="Interactive AI systems architecture">
    <div className="instrument-head"><span>{studio ? "Architecture study" : "~/systems / trace"}</span><span>Workflow explorer</span></div>
    <svg viewBox="0 0 500 245" role="img" aria-label={route.layers.join(" to ")}>
      <defs><pattern id="plane" width="26" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 8L13 0l13 8-13 8Z" fill="none" stroke="currentColor" opacity=".16" strokeWidth=".7"/>
      </pattern></defs>
      <rect width="500" height="245" fill="url(#plane)"/>
      <motion.g key={route.name} initial={reduced ? false : {opacity:.35,y:8}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
      {route.layers.map((label,i) => {
        const y = 143 - i*45;
        return <g key={label} transform={`translate(0 ${y})`}>
          <g className={`slab slab-${i} ${stage===i?"energized":""}`}>
            <path d="M65 0l110-43 108 43-108 44Z"/>
            <path className="edge" d="M65 0v12l110 44 108-44V0L175 44Z"/>
            {Array.from({length:9},(_,n)=><path key={n} className="etch" d={`M${78+n*10} ${-5-n*4}l96 38`}/>)}
          </g>
          <path className="callout" d="M279 3h27l12-9h22"/><circle cx="340" cy="-6" r="2" fill="currentColor"/>
          <text x="350" y="-2">{label}</text>
        </g>;
      })}
      </motion.g>
    </svg>
    <div className="trace-controls" role="group" aria-label="Explore a system workflow">
      {routes.map((r,i)=><button key={r.name} onClick={()=>{ setIndex(i); setStage(0); }} aria-pressed={index===i}>{r.name}</button>)}
    </div>
    {!studio && <form className="command-line" onSubmit={event=>{
      event.preventDefault();
      const input=command.trim().toLowerCase();
      const next=routes.findIndex(candidate=>candidate.name.toLowerCase()===input);
      if(next>=0){setIndex(next);setStage(0);setFeedback("Tracing "+routes[next].name.toLowerCase());}
      else setFeedback(input==="help" ? "Commands: route, retrieve, act" : "Unknown command. Type help for available workflows.");
      setCommand("");
    }}>
      <label htmlFor="shell-command">renold@lab:~$</label>
      <input id="shell-command" autoComplete="off" spellCheck="false" aria-label="Workflow command" placeholder="route | retrieve | act" value={command} onChange={e=>setCommand(e.target.value)}/>
      <button>Run</button>{feedback && <output>{feedback}</output>}
    </form>}
    <div className="system-readout" key={index} aria-live="polite"><div className="shell-run"><code>$ {route.code}</code><div><samp>→ {route.layers[stage]}</samp><button aria-label={playing && !reduced ? "Pause trace" : "Step trace"} onClick={()=>{if(playing && !reduced) setPlaying(false); else setStage(value=>(value+1)%3);}}>{playing && !reduced ? "Pause" : "Step →"}</button></div></div><p>{route.note}</p>
      <button onClick={()=>openProject(route.id)}>Inspect {["IssueLens","FinAudit-RAG","ResolveOps Agent"][index]} ↗</button>
    </div>
  </article>;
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
