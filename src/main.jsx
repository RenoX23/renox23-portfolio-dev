import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  BookOpen,
  Check,
  Copy,
  RotateCcw,
  ChevronDown,
  Database,
  FileText,
  FlaskConical,
  FolderGit2,
  GitFork,
  Globe2,
  Layers,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/dm-sans";
import { Comparator, ContactDesk } from "./Interface";
import content from "./content.json";
import "./design.css";

const nav = [
  ["Work", "work"],
  ["Research", "research"],
  ["Foundations", "foundations"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
];
const projects = content.features;
const projectIcons = [
  FlaskConical,
  BookOpen,
  GitFork,
  Database,
  FileText,
  Layers,
];
const skillGroups = [
  ["Application engineering", ["Python", "FastAPI", "React"]],
  ["Search & grounding", ["RAG", "BM25", "pgvector", "Reranking"]],
  ["Evaluation", ["Model evaluation", "GPT-OSS"]],
  ["Agents & state", ["LangGraph", "PostgreSQL"]],
  ["Applied ML", ["TF-IDF", "scikit-learn", "LoRA"]],
  ["Delivery", ["Docker"]],
];
const media = import.meta.glob(
  "../assets/{invoicematch.png,resolveops.webp,finaudit.png}",
  { eager: true, query: "?url", import: "default" },
);
const file = (name) => media["../assets/" + name];
function get(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* preferences remain in memory */
  }
}
function Links({ items }) {
  return (
    <div className="links">
      {items.map(([text, url]) => (
        <a key={url} href={url}>
          {text.replace(/\s*↗$/, "")} <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
function Heading({ label, children }) {
  return (
    <motion.div
      className="section-head"
      initial={{ opacity: 0.5, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="kicker">
        <span />
        {label}
      </div>
      <h2>{children}</h2>
    </motion.div>
  );
}
function SystemFlow({ project }) {
  return (
    <ol
      className="system-flow"
      aria-label={project.name + " processing stages"}
    >
      {project.flow.map((node, i) => (
        <li key={node}>
          {i > 0 && <ArrowRight size={14} aria-hidden="true" />}
          <span>{node}</span>
        </li>
      ))}
    </ol>
  );
}

function Casebook({ skill, setSkill, category, setCategory, openProject }) {
  const track = useRef(null);
  const rail = useRef(null);
  const distance = useMotionValue(0);
  const glide = useSpring(distance, { stiffness: 240, damping: 33, restDelta: .05 });
  useEffect(() => glide.on("change", value => { if (track.current) track.current.scrollLeft = value; }), [glide]);
  const [active, setActive] = useState(0);
  const categories = [...new Set(projects.map((p) => p.category))];
  const shown = projects.filter(
    (p) =>
      (!category || p.category === category) &&
      (!skill || p.stack.includes(skill)),
  );
  // The sticky window follows document scroll. Native wheel and touch events stay free.
  useEffect(() => {
    const container = rail.current;
    const strip = track.current;
    const screen = matchMedia("(min-width: 1040px) and (min-height: 630px) and (prefers-reduced-motion: no-preference)");
    function sync() {
      if (!screen.matches || shown.length < 2) {
        distance.jump(0);
        glide.jump(0);
        strip.scrollLeft = 0;
        setActive(0);
        return;
      }
      const offset = 84 - container.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, offset / ((shown.length - 1) * innerHeight * 0.62)));
      distance.set(progress * (strip.scrollWidth - strip.clientWidth));
      setActive(Math.round(progress * (shown.length - 1)));
    }
    sync();
    const resize = new ResizeObserver(sync);
    resize.observe(strip);
    screen.addEventListener("change", sync);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      resize.disconnect();
      screen.removeEventListener("change", sync);
      window.removeEventListener("scroll", sync);
    };
  }, [shown.length, category, skill, distance, glide]);
  function jump(index, behavior = "smooth") {
    const top = scrollY + rail.current.getBoundingClientRect().top - 84;
    window.scrollTo({ top: top + index * innerHeight * 0.62, behavior });
  }
  return (
    <section id="work" className="wrap block work-section">
      <Heading label="Selected AI systems">
        Systems in <i>practice.</i>
      </Heading>
      <p className="chapter-lead">
        Six projects across evaluation, document intelligence, and agent
        workflows. Each includes the architecture, measured results, and where
        the evidence runs out.
      </p>
      <div className="case-nav" aria-label="Filter projects">
        {["", ...categories].map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c || "All systems"}
          </button>
        ))}
      </div>
      {skill && (
        <button className="filter-chip" onClick={() => setSkill("")}>
          Stack: {skill} <X size={15} />
        </button>
      )}
      <div ref={rail} className={shown.length > 1 ? "showcase sequence" : "showcase"}
        style={{ "--travel": (Math.max(0, shown.length - 1) * 62) + "vh" }}>
        <div className="showcase-window">
          <div className="project-index" aria-label="Jump to a project">
            {shown.map((p, index) => (
              <button key={p.id} aria-pressed={index === active} onClick={() => jump(index)}>
                {p.name}
              </button>
            ))}
            <a href="#research">Skip showcase <ArrowDown size={14} /></a>
          </div>
          <div className="flagships" ref={track}>
        {shown.map((p) => {
          const Icon = projectIcons[projects.indexOf(p)];
          return (
            <motion.article
              className="flagship"
              onFocusCapture={(event) => {
                if (event.target.matches(":focus-visible") && getComputedStyle(track.current).display === "flex") {
                  jump(shown.indexOf(p), "instant");
                }
              }}
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-plate">
                <Icon size={30} strokeWidth={1.3} />
                <SystemFlow project={p} />
              </div>
              <div className="flagship-body">
                <div className="meta">{p.category}</div>
                <h3>{p.name}</h3>
                <p className="pitch">{p.pitch}</p>
                <p className="project-intro">{p.intro}</p>
                <dl className="metric-pair">
                  <dt>{p.metric}</dt>
                  <dd>
                    {p.values[0][1]} <ArrowRight size={15} aria-hidden="true" />{" "}
                    {p.values[1][1]}
                  </dd>
                </dl>
                <small className="metric-context">
                  {p.values[0][0]} / {p.values[1][0]}. {p.scope}
                </small>
                <div className="tags">
                  {p.stack.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <button
                  className="case-open"
                  onClick={() => openProject(p)}
                  aria-label={"Architecture and evaluation for " + p.name}
                >
                  Architecture &amp; evaluation <ArrowUpRight size={18} />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
        </div>
      </div>
      {!shown.length && (
        <p>
          No systems match both filters.{" "}
          <button
            className="filter-chip"
            onClick={() => {
              setCategory("");
              setSkill("");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </section>
  );
}

function ProjectDrawer({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (project && !dialog.current.open) dialog.current.showModal();
    if (!project && dialog.current.open) dialog.current.close();
  }, [project]);
  return (
    <dialog
      ref={dialog}
      className="project-drawer"
      aria-labelledby="drawer-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {project && (
        <motion.div
          className="drawer-inner"
          key={project.id}
          initial={{ opacity: 0.5, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28 }}
        >
          <div className="drawer-bar">
            <span className="meta">{project.category}</span>
            <button
              aria-label="Close case study"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
          </div>
          <h2 id="drawer-title">{project.name}</h2>
          <p className="pitch">{project.pitch}</p>
          <SystemFlow project={project} />
          <h3>Engineering decisions</h3>
          <ul>
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <h3>Recorded evaluation</h3>
          <p>{project.scope}</p>
          <table>
            <caption>{project.metric}</caption>
            <thead>
              <tr>
                <th scope="col">Configuration</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {project.values.map(([name, value]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {project.id === "evalgate" && <GateReplay />}
          <p className="caveat" role="note">
            <strong>Scope and limitations</strong>
            <br />
            {project.caveat}
          </p>
          <div className="tags">
            {project.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {project.image && (
            <details className="entry">
              <summary>
                View the product capture <ChevronDown size={17} />
              </summary>
              <a href={file(project.image)}>
                <img
                  loading="lazy"
                  src={file(project.image)}
                  alt={project.name + " recorded interface"}
                />
              </a>
            </details>
          )}
          <Links items={project.links} />
        </motion.div>
      )}
    </dialog>
  );
}

function GateReplay() {
  const [floor, setFloor] = useState(90);
  return (
    <div className="caveat">
      <label htmlFor="eval-floor">Try a joint-match threshold · {floor}%</label>
      <input
        id="eval-floor"
        type="range"
        min="40"
        max="100"
        value={floor}
        onChange={(e) => setFloor(Number(e.target.value))}
      />
      <p aria-live="polite">
        Rules {42.5 >= floor ? "pass" : "fall below"} · 120B{" "}
        {92.5 >= floor ? "passes" : "falls below"} the selected floor.
      </p>
    </div>
  );
}

function Entry({ item }) {
  return (
    <details className="entry">
      <summary>
        <span>{item.name}</span>
        <small>
          {item.status && <b>{item.status} · </b>}
          {item.summary}
        </small>
        <ChevronDown size={17} />
      </summary>
      <p>{item.detail}</p>
      {item.quote && (
        <blockquote>
          “{item.quote}” <cite>— IJIRT article abstract</cite>
        </blockquote>
      )}
      {!!item.links.length && <Links items={item.links} />}
    </details>
  );
}
function Archive() {
  const [q, set] = useState("");
  const items = content.chapters["Project archive"];
  const supporting = /payment risk|saas churn|datalens|kubeiq/i;
  return (
    <section id="foundations" className="about block">
      <div className="wrap split">
        <div>
          <Heading label="Foundations">
            Beyond the <i>flagships.</i>
          </Heading>
          {items
            .filter((i) => supporting.test(i.name))
            .map((i) => (
              <Entry key={i.name} item={i} />
            ))}
          <details className="archive">
            <summary>
              <FolderGit2 size={18} /> More projects <ChevronDown size={16} />
            </summary>
            <label className="search">
              <Search size={16} />
              <input
                placeholder="Search additional work"
                aria-label="Search projects"
                value={q}
                onChange={(e) => set(e.target.value)}
              />
            </label>
            {items
              .filter(
                (i) =>
                  !supporting.test(i.name) &&
                  (i.name + " " + i.detail)
                    .toLowerCase()
                    .includes(q.toLowerCase()),
              )
              .map((i) => (
                <Entry key={i.name} item={i} />
              ))}
          </details>
        </div>
        <div className="collection">
          <h3>Open data collections</h3>
          <p>
            Generators and starter analyses for testing models and exploring
            data.
          </p>
          {content.chapters.Datasets.map((i) => (
            <Entry key={i.name} item={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
function Research() {
  const [status, setStatus] = useState("");
  const records = content.chapters.Research;
  return (
    <section id="research" className="research block">
      <div className="wrap split">
        <div>
          <Heading label="Research & intellectual property">
            Questions worth <i>testing.</i>
          </Heading>
          <p>
            Reliability, infrastructure and machine learning, from Raspberry Pi
            devices to cloud workloads.
          </p>
        </div>
        <div>
          <div className="case-nav compact" aria-label="Filter research">
            {["", "Published", "Presented", "Registered IP"].map((s) => (
              <button
                key={s}
                aria-pressed={status === s}
                onClick={() => setStatus(s)}
              >
                {s || "All work"}
              </button>
            ))}
          </div>
          {records
            .filter((r) => !status || r.status === status)
            .map((i) => (
              <Entry key={i.name} item={i} />
            ))}
        </div>
      </div>
    </section>
  );
}
function Skills({ selectSkill, openProject }) {
  const [selected, setSelected] = useState(1);
  const [name, tools] = skillGroups[selected];
  const examples = projects.filter(p => tools.some(tool => p.stack.includes(tool)));
  const decisions = [
    "Build an API around the model so its inputs, outputs and failures can be inspected.",
    "Retrieve the source passage, preserve its page number, and check whether it supports the answer.",
    "Run the same cases through a baseline and a candidate before making a release decision.",
    "Keep the proposed action and the human approval in a recoverable workflow.",
    "Compare a simple text classifier with a fine-tuned model on the same validation split.",
    "Package the service and its dependencies so another engineer can reproduce the run.",
  ];
  return <section id="skills" className="wrap block">
    <Heading label="Skills & technology">How I build <i>AI systems.</i></Heading>
    <div className="stack-workbench"><div className="stack-selector" aria-label="Choose a capability">
      {skillGroups.map(([group], i) => <button key={group} aria-pressed={selected === i} onClick={()=>setSelected(i)}>
        {group}<ArrowRight size={16}/></button>)}
    </div><motion.article className="stack-detail" key={name} initial={{ opacity:.45, x:10 }} animate={{opacity:1,x:0}}>
      <h3>{name}</h3><p>{decisions[selected]}</p><div className="tags">{tools.map(tool =>
        <button key={tool} onClick={()=>selectSkill(tool)}>{tool} <small>{projects.filter(p=>p.stack.includes(tool)).length}</small></button>)}</div>
      <h4>Applied in</h4>{examples.map(p=><button key={p.id} className="stack-case" onClick={()=>openProject(p)}>{p.name}<ArrowUpRight size={15}/></button>)}
    </motion.article></div>
  </section>;
}
function Experience() {
  return (
    <section className="about block" id="experience">
      <div className="wrap split">
        <div>
          <Heading label="Experience">
            From research to <i>delivery.</i>
          </Heading>
          <p>
            I bring cloud operations and software delivery experience to applied
            AI engineering.
          </p>
        </div>
        <div>
          {[
            [
              "May–Jun 2026",
              "AI Research Intern · Mesanite / IIIC",
              "Built GapIQ, a résumé-to-job matcher pairing weighted lexical scores with model-generated skill-gap explanations.",
            ],
            [
              "Dec 2025–Jan 2026",
              "DevOps Trainee · C-DAC",
              "Hands-on work with Terraform, Kubernetes autoscaling, Jenkins, and monitoring.",
            ],
            [
              "Oct 2024–Feb 2025",
              "IBM Cloud training",
              "Worked with IBM Kubernetes Service, CI/CD, Prometheus, and Grafana.",
            ],
          ].map(([year, name, desc]) => (
            <div className="timeline" key={name}>
              <small>{year}</small>
              <div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Education() {
  return (
    <section id="education" className="wrap block split">
      <div>
        <Heading label="Education">
          Academic <i>background.</i>
        </Heading>
        {content.chapters.Education.map((i) => (
          <div className="degree" key={i.name}>
            <h3>{i.name}</h3>
            <p>{i.summary}</p>
            <strong>{i.detail}</strong>
          </div>
        ))}
      </div>
      <div className="collection">
        <h3>Recognition &amp; credentials</h3>
        {content.chapters.Credentials.map((i) => (
          <Entry key={i.name} item={i} />
        ))}
        <a className="trace-link" href="#research">
          Publications, presentations and registered work{" "}
          <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
function ChapterRail() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const chapters = ["home", ...nav.map(([, id]) => id)].map((id) =>
      document.getElementById(id),
    );
    const update = () =>
      setActive(
        chapters.findLast(
          (e) => e && e.getBoundingClientRect().top <= innerHeight * 0.44,
        )?.id || "home",
      );
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <aside className="chapter-rail" aria-label="Page chapters">
      {[["Intro", "home"], ...nav].map(([name, id]) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={active === id ? "location" : undefined}
        >
          {name}
          <span />
        </a>
      ))}
    </aside>
  );
}
function EvidenceSearch({ openProject }) {
  const dialog = useRef(null),
    input = useRef(null);
  const [query, setQuery] = useState("");
  function open() {
    if (dialog.current.open || document.querySelector(".project-drawer[open]"))
      return;
    setQuery("");
    dialog.current.showModal();
    input.current.focus();
  }
  useEffect(() => {
    function shortcut(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const hits = projects.filter((p) => {
    const evidence = [
      p.name,
      p.intro,
      p.metric,
      p.scope,
      p.caveat,
      ...p.stack,
      ...p.notes,
      ...p.flow,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => evidence.includes(term));
  });
  return (
    <>
      <button
        className="evidence-search-button"
        onClick={open}
        aria-label="Search project evidence"
      >
        <Search size={17} />
      </button>
      <dialog
        className="evidence-search"
        ref={dialog}
        aria-labelledby="evidence-search-title"
      >
        <div className="drawer-bar">
          <h2 id="evidence-search-title">Search project evidence</h2>
          <button
            aria-label="Close search"
            onClick={() => dialog.current.close()}
          >
            <X size={20} />
          </button>
        </div>
        <label className="search">
          <Search size={16} />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try pgvector or approval"
            aria-label="Find a project"
          />
        </label>
        {hits.map((p) => (
          <button
            className="search-hit"
            key={p.id}
            onClick={() => {
              dialog.current.close();
              openProject(p);
            }}
          >
            <strong>{p.name}</strong>
            <small>{p.pitch}</small>
            <ArrowUpRight size={17} />
          </button>
        ))}
        {!hits.length && <p role="status">No projects match these terms.</p>}
      </dialog>
    </>
  );
}
function Cursor({ reduced }) {
  const x = useMotionValue(-80),
    y = useMotionValue(-80);
  const position = {
    x: useSpring(x, { stiffness: 430, damping: 35 }),
    y: useSpring(y, { stiffness: 430, damping: 35 }),
  };
  const ring = useRef(null);
  useEffect(() => {
    if (reduced) return;
    function move(e) {
      if (e.pointerType !== "mouse" || !ring.current) return;
      x.set(e.clientX);
      y.set(e.clientY);
      ring.current.classList.add("visible");
      ring.current.classList.toggle(
        "active",
        Boolean(e.target.closest?.("a,button,summary")),
      );
    }
    function hide() {
      ring.current?.classList.remove("visible");
    }
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [reduced, x, y]);
  return (
    <motion.div
      aria-hidden="true"
      className="cursor"
      ref={ring}
      style={position}
    />
  );
}
function HeroEvidence({ openProject, studio }) {
  const [step, setStep] = useState(1);
  const stages = [
    {
      name: "Source",
      title: "Find the unit price.",
      text: "The bundled invoice lists item A-10 at ₹120.00. The reviewer can open the PDF excerpt behind that field.",
    },
    {
      name: "Compare",
      title: "A ₹20.00 difference.",
      text: "The purchase order sets the unit price at ₹100.00. Comparing the two amounts flags the line for review.",
    },
    {
      name: "Review",
      title: "A person makes the call.",
      text: "In the recorded sample, the reviewer saved a Hold decision alongside the invoice evidence.",
    },
  ];
  const current = stages[step];
  return (
    <article className="trace" aria-label="Interactive InvoiceMatch sample">
      <div className="trace-head">
        <span>
          <FileText size={15} /> InvoiceMatch
        </span>
        <small>Sample trace · A-10</small>
      </div>
      {studio ? (
        <svg className="desk-drawing" viewBox="0 0 460 190" role="img"
          aria-label="Purchase order for 100 rupees and invoice for 120 rupees">
          {[[30, 66, "Purchase order", "₹100.00"], [218, 44, "Invoice", "₹120.00"]].map(
            ([x, y, label, amount], i) => (
              <g key={label} transform={`translate(${x} ${y}) matrix(.97 -.18 .44 .84 0 0)`}>
                <rect x="1" y="8" width="172" height="112" fill="#c5b79d" />
                <rect width="172" height="112" fill={i ? "#fff9e9" : "#e8eedf"} stroke="#58705c" />
                <text x="13" y="27" fill="#365443" fontSize="13">{label}</text>
                <path d="M13 39H158 M13 92H87" stroke="#acb49d" />
                <text x="13" y="75" fill="#163d30" fontSize="29">{amount}</text>
              </g>
            )
          )}
        </svg>
      ) : (
        <div className="terminal-output" aria-label="Recorded invoice comparison">
          <Comparator step={step} />
          <code><span aria-hidden="true">› </span>compare(order, invoice)</code>
          <dl>
            <div><dt>order.unit_price</dt><dd>₹100.00</dd></div>
            <div><dt>invoice.unit_price</dt><dd>₹120.00</dd></div>
            <div className="terminal-result"><dt>{["source", "difference", "review.decision"][step]}</dt>
              <dd>{["Invoice PDF", "+₹20.00", "Hold"][step]}</dd></div>
          </dl>
        </div>
      )}
      <div className="trace-controls" role="group" aria-label="Review stages">
        {stages.map((stage, i) => (
          <button
            key={stage.name}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            <small>0{i + 1}</small>
            {stage.name}
          </button>
        ))}
      </div>
      <div key={step} className="trace-note" aria-live="polite">
        <h2>{current.title}</h2>
        <p>{current.text}</p>
      </div>
      <a className="trace-link" href={file("invoicematch.png")}>
        Inspect recorded review <ArrowUpRight size={15} />
      </a>
      <button
        className="trace-link"
        onClick={() => openProject(projects.find((p) => p.id === "invoice"))}
      >
        Explore the system <ArrowRight size={15} />
      </button>
    </article>
  );
}

function App() {
  const reduced = useReducedMotion(),
    { scrollYProgress } = useScroll();
  const [studio, setStudio] = useState(() => get("portfolio-world-v2") === "studio"),
    [menu, setMenu] = useState(false),
    [intro, setIntro] = useState(
      () =>
        (!get("arrival-console-v2") ||
          new URLSearchParams(location.search).get("intro") === "1") &&
        !location.hash &&
        !new URLSearchParams(location.search).has("work") &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const [skill, setSkill] = useState("");
  const [category, setCategory] = useState("");
  const [project, setProject] = useState(() =>
    projects.find(
      (p) => p.id === new URLSearchParams(location.search).get("work"),
    ),
  );
  const [copied, setCopied] = useState("");
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });
  function openProject(p) {
    const url = new URL(location.href);
    url.searchParams.set("work", p.id);
    history.replaceState(null, "", url);
    setProject(p);
  }
  function closeProject() {
    const url = new URL(location.href);
    url.searchParams.delete("work");
    history.replaceState(null, "", url);
    setProject(undefined);
  }
  function selectSkill(value) {
    setCategory("");
    setSkill(value);
    document.getElementById("work").scrollIntoView();
    document
      .getElementById("work")
      .querySelector("button")
      ?.focus({ preventScroll: true });
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("renoldstephen23@gmail.com");
      setCopied("Email copied");
    } catch {
      setCopied("Select the email address to copy it.");
    }
  }
  useEffect(() => {
    document.documentElement.dataset.edition = studio ? "studio" : "night";
    save("portfolio-world-v2", studio ? "studio" : "night");
  }, [studio]);
  useEffect(() => {
    if (!intro) return;
    const finish = () => {
      setIntro(false);
      save("arrival-console-v2", "1");
    };
    const timer = setTimeout(finish, 2250);
    const skip = (event) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", skip);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", skip);
    };
  }, [intro]);
  function switchTheme(e) {
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = e.detail ? e.clientX : bounds.left + bounds.width / 2;
    const y = e.detail ? e.clientY : bounds.top + bounds.height / 2;
    const update = () => flushSync(() => setStudio(!studio));
    if (reduced || !document.startViewTransition) {
      update();
      return;
    }
    const t = document.startViewTransition(update);
    t.ready
      .then(() =>
        document.documentElement.animate(
          {
            clipPath: [
              "circle(0px at " + x + "px " + y + "px)",
              "circle(" +
                Math.hypot(
                  Math.max(x, innerWidth - x),
                  Math.max(y, innerHeight - y),
                ) +
                "px at " +
                x +
                "px " +
                y +
                "px)",
            ],
          },
          {
            duration: 1380,
            easing: "cubic-bezier(.55,.04,.22,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {});
  }
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <motion.div
        className="progress"
        style={{ scaleX: reduced ? scrollYProgress : smoothProgress }}
      />
      <Cursor reduced={reduced} />
      <ChapterRail />
      <AnimatePresence>
        {intro && (
          <motion.div
            className="entrance"
            initial={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)", y: -12 }}
            transition={{ duration: 0.85, ease: [0.45, 0, 0.25, 1] }}
          >
            <button
              className="skip-intro"
              onClick={() => {
                setIntro(false);
                save("arrival-console-v2", "1");
              }}
            >
              Skip intro <ArrowRight size={14} />
            </button>
            <div className="arrival-signature">
              <div className="arrival-sweep" aria-hidden="true" />
              <code className="boot-command">{studio ? "Paper Studio" : "> open renold.portfolio"}</code>
              <motion.div
                className="arrival-rule"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.05, ease: "easeOut" }}
              />
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                Renold Stephen <i>R.</i>
              </motion.span>
              <motion.small
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.6 }}
              >
                Applied AI engineering
              </motion.small>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <header>
        <div className="wrap bar">
          <a href="#home" className="brand">
            <AudioWaveform />
            Renold Stephen R
          </a>
          <nav className={menu ? "open" : ""}>
            {nav.map(([name, id]) => (
              <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
                {name}
              </a>
            ))}
          </nav>
          <button
            className="edition"
            onClick={switchTheme}
            aria-label={
              "Switch to " + (studio ? "Night Console" : "Paper Studio")
            }
          >
            {studio ? <Moon /> : <Sun />}
            <span>{studio ? "Use Night Console" : "Use Paper Studio"}</span>
          </button>
          <EvidenceSearch openProject={openProject} />
          <button
            className="hamb"
            aria-expanded={menu}
            aria-label="Navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="home">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="kicker">
                <span />
                Applied AI engineer
              </div>
              <motion.h1
                initial={false}
                animate={{ opacity: intro ? 0 : 1, y: intro ? 12 : 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                I build AI for
                <br />
                decisions that
                <br />
                need <i>evidence.</i>
              </motion.h1>
              <p>
                I build tools that trace financial answers to the page, flag
                invoice discrepancies, and test whether a model is ready to ship.
              </p>
              <div className="actions">
                <a className="cta" href="#work">
                  Explore the work <ArrowDown size={17} />
                </a>
                <a href="#contact">
                  Get in touch <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="artifact">
              <HeroEvidence openProject={openProject} studio={studio} />
            </div>
          </div>
          <div className="wrap hero-foot">
            <span>
              <Globe2 size={15} /> Bengaluru, India
            </span>
            <span>
              Applied AI <b>/</b> Evaluation <b>/</b> Cloud engineering
            </span>
          </div>
        </section>
        <Casebook
          skill={skill}
          setSkill={setSkill}
          category={category}
          setCategory={setCategory}
          openProject={openProject}
        />
        <Research />
        <Archive />
        <Skills selectSkill={selectSkill} openProject={openProject} />
        <Experience />
        <Education />
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="contact-layout"><div><Heading label="Contact · Bengaluru">
            Have a role <i>in mind?</i>
          </Heading>
          <p className="contact-pitch">I’m looking for applied AI engineering opportunities. Tell me what your team is building.</p>
          <a className="email" href="mailto:renoldstephen23@gmail.com">
            <Mail />
            renoldstephen23@gmail.com <ArrowUpRight />
          </a>
          <div className="contact-actions">
            <button className="filter-chip" onClick={copyEmail}>
              {copied === "Email copied" ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}{" "}
              Copy email
            </button>
            <span role="status">{copied}</span>
          </div>
          <Links
            items={[
              ["GitHub", "https://github.com/RenoX23"],
              ["LinkedIn", "https://www.linkedin.com/in/renoldstephen/"],
              ["Back to top", "#home"],
            ]}
          />
          </div><ContactDesk /></div>
          {!reduced && (
            <button
              className="replay"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "instant" });
                setIntro(true);
              }}
            >
              <RotateCcw size={15} /> Replay opening
            </button>
          )}
        </div>
      </footer>
      <ProjectDrawer project={project} onClose={closeProject} />
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
