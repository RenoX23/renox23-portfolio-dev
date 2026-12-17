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
import { SystemConsole, Atmosphere, ContactDesk } from "./Interface";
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
  ["LLM systems & guardrails", "Orchestration & control", ["LangGraph","GPT-OSS","Guardrails","Human approval"]],
  ["Retrieval & evaluations", "Grounding & verification", ["RAG","Hybrid retrieval","BM25","Reranking","pgvector","Citations & abstention","Model evaluation","Exact-match accuracy"]],
  ["ML & statistical modeling", "Classification & experimentation", ["scikit-learn","TF-IDF","LoRA"]],
  ["Backend & serving", "APIs & inference", ["Python","FastAPI","PostgreSQL","p95 latency","Token cost"]],
  ["Cloud & observability", "Deployment & telemetry", ["Docker"]],
  ["Frontend & data UI", "Interfaces & visualization", ["React"]],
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
      <div className="wrap"><Heading label="Foundations">Engineering foundations &amp; <i>open data.</i></Heading>
      <div className="foundation-layout"><div>
          {items.filter(i=>supporting.test(i.name)).map(i=><article className="foundation-row" key={i.name}>
            <h3><a href={i.links[0][1]}>{i.name} ↗</a></h3><p>{i.detail}</p>
          </article>)}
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
        <aside className="dataset-box"><Database size={22}/><h3>Open-source benchmarks &amp; dataset suite</h3>
          <p>Five synthetic datasets with reproducible generators and starter evaluations.</p>
          {content.chapters.Datasets.map(i=><details key={i.name}><summary><strong>{i.name}</strong><small>{i.summary}</small></summary>
            <p>{i.detail}</p><Links items={i.links}/></details>)}
          <a href="https://github.com/RenoX23/kaggle-datasets">Explore benchmark suite ↗</a>
        </aside></div></div>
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
            {["", "Published", "Publication pending", "Completed", "Registered IP"].map((s) => (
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
function Skills({ selectSkill }) {
  const notes = [
    "Check policy and require approval before writing to a ledger.",
    "Inspect answer faithfulness against cited passages and score retrieval separately.",
    "Compare a fine-tuned classifier with rules and a lexical baseline.",
    "ResolveOps hosted inference passed 32/36 synthetic cases at 732 ms p95 per API step. Estimated token cost was $0.00126 across 39 requests reporting usage.",
    "Monitor Kubernetes workloads with Prometheus and retrieve the matching runbook.",
    "Expose model decisions, comparisons and review actions in an inspectable interface.",
  ];
  const supporting = [
    null,null,["LightGBM · SHAP","https://github.com/RenoX23/saas-churn-early-warning-mlops"],null,
    ["Kubernetes · Prometheus","https://github.com/RenoX23/kubeiq-ops-agent"],
    ["Evaluation dashboard","https://github.com/RenoX23/EvalGate-SLM"],
  ];
  return <section id="skills" className="wrap block">
    <Heading label="Skills & technology">Capabilities behind the <i>systems.</i></Heading>
    <p className="chapter-lead">Choose a technology to inspect the projects that use it.</p>
    <div className="capabilities">{skillGroups.map(([name,subtitle,tools],i)=>
      <article key={name}><header><span aria-hidden="true">{["A1","A2","B1","B2","C1","C2"][i]}</span><div><h3>{name}</h3><small>{subtitle}</small></div></header>
        <div className="cap-tools">{tools.map(tool=><button key={tool} onClick={()=>selectSkill(tool)}>{tool} <b>{projects.filter(p=>p.stack.includes(tool)).length}</b></button>)}</div>
        <p>{notes[i]}</p>{supporting[i] && <a href={supporting[i][1]}>{supporting[i][0]} ↗</a>}
      </article>)}</div></section>;
}
function Experience() {
  return (
    <section className="about block" id="experience">
      <div className="wrap split">
        <div>
          <Heading label="Experience">
            From cloud operations to <i>applied AI.</i>
          </Heading>
          <p>
            I bring cloud operations and software delivery experience to applied
            AI engineering.
          </p>
        </div>
        <ol className="career-path">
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
          ].reverse().map(([year, name, desc]) => (
            <motion.li className="timeline" key={name} initial={{opacity:.55,x:-10}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
              <small>{year}</small>
              <div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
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
      <Atmosphere />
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
                I build AI systems
                <br />
                you can <i>put to work.</i>
              </motion.h1>
              <p>
                I build agents that use tools, retrieval systems that show their sources, and APIs that serve them. I test accuracy against a baseline and measure what each decision costs in time and tokens.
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
            <motion.div className="artifact" initial={false} animate={{ opacity: intro ? 0 : 1, y: intro ? 28 : 0 }} transition={{duration:1.1,ease:[.16,1,.3,1]}}>
              <SystemConsole studio={studio} openProject={id => openProject(projects.find(p => p.id === id))} />
            </motion.div>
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
