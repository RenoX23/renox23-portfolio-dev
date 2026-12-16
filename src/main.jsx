import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  BookOpen,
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
import content from "./content.json";
import "./design.css";

const nav = [
  ["Work", "work"],
  ["Research", "research"],
  ["Skills", "skills"],
  ["About", "about"],
  ["Contact", "contact"],
];
const projects = content.features;
const media = import.meta.glob("../assets/*", {
  eager: true,
  query: "?url",
  import: "default",
});
const file = (name) => media["../assets/" + name];
const categories = [
  "Document intelligence",
  "Agent workflows",
  "Retrieval systems",
];
const tools = [
  ["FastAPI", "PostgreSQL", "GPT-OSS"],
  ["LangGraph", "FastAPI", "PostgreSQL"],
  ["RAG", "pgvector", "FastAPI"],
];
const marks = [FileText, GitFork, BookOpen];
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
function Casebook() {
  const [active, set] = useState(0),
    p = projects[active],
    Icon = marks[active];
  return (
    <section id="work" className="wrap block">
      <Heading label="Selected engineering work">
        Systems in <i>practice.</i>
      </Heading>
      <div className="case-nav" aria-label="Select featured project">
        {projects.map((p, i) => (
          <button
            key={p.name}
            aria-pressed={active === i}
            onClick={() => set(i)}
          >
            <small>0{i + 1}</small>
            {p.name}
            <ArrowUpRight size={16} />
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={p.name}
          className={"case case-" + active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
        >
          <div className="case-copy">
            <div className="meta">
              <Icon size={17} /> {categories[active]}
            </div>
            <h3>{p.name}</h3>
            <p className="pitch">{p.pitch}</p>
            <p>{p.intro}</p>
            <div className="tags">
              {tools[active].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <Links items={p.links} />
          </div>
          <div className="product-stage">
            <div className="window">
              <div className="windowbar">
                <span>● ● ●</span>
                {p.name} / workspace
              </div>
              <a href={file(p.image)}>
                <img
                  src={file(p.image)}
                  alt={p.name + " application screenshot, open full size"}
                />
              </a>
            </div>
          </div>
          <details key={p.name} className="case-notes">
            <summary>
              <FlaskConical size={17} /> Engineering decisions &amp; evaluation{" "}
              <ChevronDown size={16} />
            </summary>
            {p.notes.map((n) => (
              <p key={n}>{n}</p>
            ))}
            {active === 0 && (
              <video
                controls
                preload="none"
                poster={file("invoice-start.png")}
                src={file("review.mp4")}
                aria-label="InvoiceMatch walkthrough"
              />
            )}
          </details>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
function Entry({ item }) {
  return (
    <details className="entry">
      <summary>
        <span>{item.name}</span>
        <small>{item.summary}</small>
        <ChevronDown size={17} />
      </summary>
      <p>{item.detail}</p>
      <Links items={item.links} />
    </details>
  );
}
function Archive() {
  const [q, set] = useState(""),
    items = content.chapters["Project archive"].filter((i) =>
      (i.name + " " + i.summary + " " + i.detail)
        .toLowerCase()
        .includes(q.toLowerCase()),
    );
  return (
    <section className="wrap archive">
      <details>
        <summary>
          <FolderGit2 />
          Explore the project archive{" "}
          <small>{content.chapters["Project archive"].length} projects</small>
          <ChevronDown />
        </summary>
        <label className="search">
          <Search size={16} />
          <input
            placeholder="Search by project or technology"
            value={q}
            onChange={(e) => set(e.target.value)}
            aria-label="Search projects"
          />
        </label>
        {items.map((i) => (
          <Entry key={i.name} item={i} />
        ))}
        {!items.length && <p>No projects match “{q}”.</p>}
      </details>
    </section>
  );
}
function Research() {
  return (
    <section id="research" className="research block">
      <div className="wrap split">
        <div>
          <Heading label="Research">
            Questions worth <i>testing.</i>
          </Heading>
          <p>
            Reliability, infrastructure and machine learning, from Raspberry Pi
            hardware to cloud workloads.
          </p>
        </div>
        <div>
          {content.chapters.Research.map((i) => (
            <Entry key={i.name} item={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
function Skills() {
  return (
    <section id="skills" className="wrap block skill-section">
      <Heading label="Capabilities">
        From models to <i>operations.</i>
      </Heading>
      <div className="skill-grid">
        {[
          [
            FlaskConical,
            "Model evaluation",
            "Benchmark design, prompt comparisons and failure analysis.",
            "EvalGate-SLM",
            "EvalGate-SLM",
          ],
          [
            Layers,
            "Applied AI",
            "Retrieval, document extraction and approval-gated agents.",
            "ResolveOps Agent",
            "ResolveOps-Agent",
          ],
          [
            Database,
            "Systems & delivery",
            "Python APIs, PostgreSQL, containerisation and reproducible builds.",
            "InvoiceMatch",
            "invoicematch-document-ai",
          ],
        ].map(([Icon, name, desc, project, repo]) => (
          <article key={name}>
            <Icon />
            <h3>{name}</h3>
            <p>{desc}</p>
            <a href={"https://github.com/RenoX23/" + repo}>
              {project} <ArrowUpRight size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
function Background() {
  return (
    <>
      <section className="wrap block split">
        <div>
          <Heading label="Open datasets">
            Working <i>collections.</i>
          </Heading>
          <p>
            Generators and starter analyses for testing models and exploring
            data.
          </p>
        </div>
        <div>
          {content.chapters.Datasets.map((i) => (
            <Entry key={i.name} item={i} />
          ))}
        </div>
      </section>
      <Skills />
      <section className="about block" id="about">
        <div className="wrap split">
          <div>
            <Heading label="Experience & education">
              Behind <i>the work.</i>
            </Heading>
            <p>
              I bring a cloud operations background to applied AI engineering. I
              work in Bengaluru, where I’m pursuing an M.Tech in Computer
              Science at CHRIST University.
            </p>
          </div>
          <div>
            {[
              [
                "2026",
                "Mesanite Software Solutions",
                "AI research internship · NLP matching and evaluation",
              ],
              [
                "2025–26",
                "C-DAC, Bengaluru",
                "DevOps training · Terraform, Kubernetes and monitoring",
              ],
              [
                "2024–25",
                "IBM Cloud training",
                "Kubernetes Service, CI/CD and observability",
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
            <Entry item={content.chapters["Behind the work"][0]} />
          </div>
        </div>
      </section>
    </>
  );
}
function HeroEvidence() {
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
      <svg
        className="trace-drawing"
        viewBox="0 0 460 162"
        aria-label="Purchase order 100 rupees compared with an invoice for 120 rupees"
        role="img"
      >
        <defs>
          <pattern
            id="grid"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M18 0H0V18"
              fill="none"
              stroke="currentColor"
              opacity=".12"
            />
          </pattern>
        </defs>
        <rect width="460" height="162" fill="url(#grid)" />
        <path className="wire" d="M144 85H197L212 70H255L270 85H315" />
        <circle className="packet" cx="230" cy="70" r="5" />
        {[
          [30, "Order", "₹100.00"],
          [302, "Invoice", "₹120.00"],
        ].map(([x, label, value], i) => (
          <g
            key={label}
            transform={`translate(${x},25)`}
            className={step === 0 && i === 1 ? "lit" : ""}
          >
            <path className="paper" d="M0 6H96L119 29V107H0ZM96 6V29H119" />
            <text x="12" y="45" className="sheet-label">
              {label}
            </text>
            <text x="12" y="74" className="amount">
              {value}
            </text>
            <path className="sheet-line" d="M12 88h66" />
          </g>
        ))}
      </svg>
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
      <div className="trace-note" aria-live="polite">
        <h2>{current.title}</h2>
        <p>{current.text}</p>
      </div>
      <a className="trace-link" href={file("invoicematch.png")}>
        Inspect recorded review <ArrowUpRight size={15} />
      </a>
    </article>
  );
}

function App() {
  const reduced = useReducedMotion(),
    { scrollYProgress } = useScroll();
  const [studio, setStudio] = useState(() => get("edition") === "studio"),
    [menu, setMenu] = useState(false),
    [intro, setIntro] = useState(
      () =>
        (!get("arrival-blueprint-1") ||
          new URLSearchParams(location.search).get("intro") === "1") &&
        !location.hash &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const cursor = useRef(null);
  useEffect(() => {
    document.documentElement.dataset.edition = studio ? "studio" : "night";
    save("edition", studio ? "studio" : "night");
  }, [studio]);
  useEffect(() => {
    if (!intro) return;
    const finish = () => {
      setIntro(false);
      save("arrival-blueprint-1", "1");
    };
    const timer = setTimeout(finish, 1600);
    const skip = (event) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", skip);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", skip);
    };
  }, [intro]);
  useEffect(() => {
    const move = (e) => {
      if (cursor.current) {
        cursor.current.style.transform =
          "translate(" + e.clientX + "px," + e.clientY + "px)";
        cursor.current.classList.toggle(
          "active",
          !!e.target.closest("a,button,summary"),
        );
      }
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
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
            duration: 1080,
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
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <div className="cursor" ref={cursor} />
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
                save("arrival-blueprint-1", "1");
              }}
            >
              Skip intro <ArrowRight size={14} />
            </button>
            <div className="arrival-signature">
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
              "Switch to " + (studio ? "Night Lab" : "Blueprint Monograph")
            }
          >
            {studio ? <Moon /> : <Sun />}
            <span>{studio ? "Blueprint Monograph" : "Night Lab"}</span>
          </button>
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
                I build AI you
                <br />
                can <i>question.</i>
              </motion.h1>
              <p>
                I’m Renold. I build the data infrastructure and AI systems
                behind document review, grounded answers and human decisions.
              </p>
              <div className="actions">
                <a className="cta" href="#work">
                  Explore the work <ArrowDown size={17} />
                </a>
                <a href="https://github.com/RenoX23">
                  GitHub <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="artifact">
              <HeroEvidence />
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
        <Casebook />
        <Archive />
        <Research />
        <Background />
      </main>
      <footer id="contact">
        <div className="wrap">
          <Heading label="Contact">
            Let’s work <i>together.</i>
          </Heading>
          <a className="email" href="mailto:renoldstephen23@gmail.com">
            <Mail />
            renoldstephen23@gmail.com <ArrowUpRight />
          </a>
          <Links
            items={[
              ["GitHub", "https://github.com/RenoX23"],
              ["LinkedIn", "https://www.linkedin.com/in/renoldstephen/"],
              ["Back to top", "#home"],
            ]}
          />
        </div>
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
