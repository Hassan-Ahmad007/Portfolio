"use client";
import { useEffect, useState } from "react";
import * as S from "react-icons/si";
import { TbBrandCSharp, TbBrandVscode, TbSql, TbCpu, TbEye, TbScan, TbBrain, TbDatabaseSearch, TbRobot, TbTrophy, TbMail, TbBrandLinkedin, TbMicrophone, TbBook, TbCash, TbMapPin, TbAlertTriangle } from "react-icons/tb";
import { me, projects as saved, fyp, volunteer, education, skills, awards, about } from "./data";
import { fetchProjects } from "./supabase";
import { Effects, Network, Count, Img } from "./effects";
import Sparks from "./sparks";

const icons = { Python: S.SiPython, "C++": S.SiCplusplus, JavaScript: S.SiJavascript, "C#": TbBrandCSharp, SQL: TbSql, Assembly: TbCpu,
  "Scikit-learn": S.SiScikitlearn, OpenCV: S.SiOpencv, YOLOv8: TbScan, LangChain: S.SiLangchain, FAISS: TbDatabaseSearch, "Hugging Face": S.SiHuggingface,
  LLMs: TbBrain, RAG: TbDatabaseSearch, "AI agents": TbRobot, React: S.SiReact, "Next.js": S.SiNextdotjs, "Node.js": S.SiNodedotjs, FastAPI: S.SiFastapi,
  Flask: S.SiFlask, "Tailwind CSS": S.SiTailwindcss, Bootstrap: S.SiBootstrap, HTML: S.SiHtml5, CSS: S.SiCss, MongoDB: S.SiMongodb, MySQL: S.SiMysql,
  Git: S.SiGit, GitHub: S.SiGithub, "VS Code": TbBrandVscode, Arduino: S.SiArduino };
const fypIcons = [TbMicrophone, TbEye, TbBook, TbCash, TbMapPin, TbAlertTriangle];
const hackathonNames = ["LegalAid Pakistan", "Vision Draft", "AI Support Triage", "Smart AI Tutor"];
const events = { "LegalAid Pakistan": "HEC Generative AI Hackathon", "Vision Draft": "Lablab AI, IBM BOB", "AI Support Triage": "HackerRank Orchestrate", "Smart AI Tutor": "Lablab AI, AI Genesis" };
const roles = ["AI/ML developer", "Full stack developer", "Hackathon builder"];
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const Out = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>;

const Cover = ({ name, src, Icon = TbBrain }) => <div className="shot">
  <Img key={src || "local"} sources={src ? [src] : ["png", "jpg", "jpeg", "webp"].map(e => `/projects/${slug(name)}.${e}`)} alt={`${name} screenshot`}
    fallback={<div className="cover"><Icon /><span>{name}</span></div>} /></div>;

function Card({ p, i }) {
  const tilt = e => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.transform = `perspective(800px) rotateX(${((r.top + r.height / 2 - e.clientY) / r.height) * 7}deg) rotateY(${((e.clientX - r.left - r.width / 2) / r.width) * 7}deg)`;
  };
  return <article onPointerMove={tilt} onPointerLeave={e => (e.currentTarget.style.transform = "")} style={{ animationDelay: `${i * 70}ms` }}>
    <Cover name={p.name} src={p.image} Icon={p.tags[0] === "AI/ML" ? TbBrain : S.SiReact} />
    <div className="body">
      {p.event && <span className="badge"><TbTrophy /> {p.event}</span>}
      <h3>{p.name}</h3><p>{p.text}</p>
      {p.note && <p className="note">{p.note}</p>}
      <small>{p.stack}</small>
      <p className="links"><Out href={p.url}>Code</Out>{p.cert && <Out href={p.cert}>Certificate</Out>}</p>
    </div>
  </article>;
}

function ContactForm() {
  const [status, setStatus] = useState("");
  const send = async e => {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form));
    if (!me.formKey) {
      location.href = `mailto:${me.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`)}`;
      return setStatus("Your email app should open. Press send there to finish.");
    }
    setStatus("Sending…");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, access_key: me.formKey }) });
      if (!(await res.json()).success) throw new Error();
      form.reset(); setStatus("Message sent. Thank you!");
    } catch { setStatus(`Message not sent. Please email me at ${me.email}.`); }
  };
  return <form onSubmit={send}>
    <label>Your name<input name="name" required autoComplete="name" /></label>
    <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
    <label className="wide">Subject<input name="subject" required /></label>
    <label className="wide">Message<textarea name="message" rows="5" required /></label>
    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
    <button className="btn">Send message</button>
    <p role="status">{status}</p>
  </form>;
}

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [role, setRole] = useState(0);
  useEffect(() => { const t = setInterval(() => setRole(r => (r + 1) % roles.length), 2500); return () => clearInterval(t); }, []);
  const [projects, setProjects] = useState(() => saved.map(p => ({ ...p, event: events[p.name] })));
  useEffect(() => { fetchProjects().then(list => list && setProjects(list)); }, []);
  const hacks = projects.filter(p => p.event);
  const others = projects.filter(p => !p.event && (filter === "All" || p.tags.includes(filter)));
  return (
    <>
      <Effects />
      <Sparks />
      <nav><strong>{me.name}</strong><span>
        {["About", "Skills", "Projects", "Hackathons", "Education", "Activities", "Contact"].map(s => <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>)}
      </span></nav>
      <main>
        <header className="hero">
          <Network />
          <div>
            <p className="role" key={role}>{roles[role]}</p>
            <h1>I build AI systems and the web apps around them.</h1>
            <p>Computer Science graduate working across machine learning, RAG, AI agents and full stack development.</p>
            <p className="actions"><a className="btn" href="#projects">View projects</a><a className="btn alt" href={me.cv} download>Download CV</a></p>
          </div>
          <figure className="detect">
            <Img sources={["/photo.jpg", "/photo.jpeg", "/photo.png"]} alt={me.name} fallback={<div className="cover">Add public/photo.jpeg</div>} />
            <figcaption>person: Hassan</figcaption>
          </figure>
        </header>

        <div className="stats">
          <div><b><Count to={20} suffix="+" /></b>projects built</div>
          <div><b><Count to={30} suffix="+" /></b>technologies and tools</div>
          <div><b><Count to={10} suffix="+" /></b>international hackathons</div>
          <div><b><Count to={3.81} decimals={2} /></b>CGPA out of 4.00</div>
          <div><b><Count to={96} suffix="th" /></b>percentile in NSTC</div>
          <div><b><Count to={10} suffix="/10" /></b>CS50x Puzzle Day puzzles</div>
          <div><b><Count to={76} suffix="th" /></b>place, MIT M(IT)² contest</div>
        </div>
        <div className="marquee" aria-hidden="true"><div>{[...Object.entries(icons), ...Object.entries(icons)].map(([n, I], i) => <I key={n + i} />)}</div></div>

        <section id="about"><h2>About me</h2>
  <div className="about">{about.map(t => <p key={t}>{t}</p>)}</div>
  <div className="focus">
    {[
      ["Machine learning", "PhishGuard compares Random Forest, Logistic Regression and Decision Tree models to detect phishing URLs."],
      ["LLMs, RAG and agents", "LegalAid Pakistan, PakCyber.ai, a university knowledge assistant and CrewAI support agents."],
      ["Computer vision and speech", "Smart Vision Aid uses YOLOv8, OCR and Vosk. I’ve also built a voice assistant with Whisper."],
      ["Full stack and APIs", "Supervisor Outreach Agent, VeriLex AI and NetScope, using React, Next.js, FastAPI and Express."],
    ].map(([t, x]) => <div key={t}><h3>{t}</h3><p>{x}</p></div>)}
  </div>
  <ul className="roles">{["AI/ML Engineer", "LLM and RAG Developer", "Full Stack Developer", "Python Developer", "Computer Vision"].map(r => <li key={r}>{r}</li>)}</ul>
</section>

        <section id="skills"><h2>Skills</h2>
          {Object.entries(skills).map(([group, list]) => <div key={group} className="group"><h3>{group}</h3>
            <ul className="skills">{list.map(n => { const I = icons[n]; return <li key={n}><I aria-hidden="true" />{n}</li>; })}</ul></div>)}
        </section>

        <section id="projects" className="feature">
          <span className="badge">Final year project</span>
          <div className="intro">
            <div>
              <h2>{fyp.name}</h2><p>{fyp.text}</p>
              <ul className="chips">{fyp.stack.split(", ").map(t => <li key={t}>{t}</li>)}</ul>
              <a className="btn" href={fyp.url} target="_blank" rel="noreferrer">View code on GitHub</a>
            </div>
            <Cover name={fyp.name} Icon={TbEye} />
          </div>
          <div className="modules">{fyp.points.map(([t, x], i) => { const I = fypIcons[i] || TbBrain; return <div key={t}><I aria-hidden="true" /><h3>{t}</h3><p>{x}</p></div>; })}</div>
        </section>

        <section><h2>More projects</h2>
          <div className="filters">{["All", "AI/ML", "Full stack"].map(f => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}</div>
          <div className="grid">{others.map((p, i) => <Card key={filter + p.name} p={p} i={i} />)}</div>
          <p><Out href={me.github}>See all repositories on GitHub</Out></p>
        </section>

        <section id="hackathons"><h2>Built at international hackathons</h2>
          <p className="lead">Selected projects from 10+ hackathons.</p>
          <div className="grid">{hacks.map((p, i) => <Card key={p.name} p={p} i={i} />)}</div>
        </section>

        <section id="education"><h2>Education</h2>
          {education.map(e => <div className="vol" key={e.degree}>
            <h3>{e.degree}</h3><p><strong>{e.school}</strong> <small>{e.when}</small></p><p className="note">{e.score}</p>
            {e.points.map(x => <p key={x}>{x}</p>)}
            {e.result && <Out href={e.result}>View university result</Out>}
          </div>)}
        </section>

        <section id="activities"><h2>Leadership and Activities</h2><h3 style={{ marginBottom: "1rem" }}>Achievements</h3>
          <div className="tiles">{awards.map(([t, x, u]) => <div key={t}><TbTrophy /><h3>{t}</h3><p>{x}</p><Out href={u}>Certificate</Out></div>)}</div>
        </section>

        <section><h2>Volunteer experience</h2>
          {volunteer.map(v => <div className="vol" key={v.role}>
            <h3>{v.role}</h3><p><strong>{v.org}</strong> <small>{v.when}</small></p>
            <ul className="list">{v.points.map(x => <li key={x}>{x}</li>)}</ul>
            <p className="links">{v.links.map(([l, u]) => <Out key={l} href={u}>{l}</Out>)}</p>
          </div>)}
        </section>

        <footer id="contact"><h2>Let’s work together</h2>
          <p className="lead">I’m open to AI/ML and full stack roles, freelance projects and collaborations. Send me a message about what you’re building.</p>
          <ContactForm />
          <p className="actions">
            <a className="btn alt" href={`mailto:${me.email}`}><TbMail /> {me.email}</a>
            <a className="btn alt" href={me.linkedin} target="_blank" rel="noreferrer"><TbBrandLinkedin /> LinkedIn</a>
            <a className="btn alt" href={me.github} target="_blank" rel="noreferrer"><S.SiGithub /> GitHub</a>
          </p>
        </footer>
      </main>
    </>
  );
}