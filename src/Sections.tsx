import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { motion, useScroll } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Code2,
  BrainCircuit,
  Database,
  Cpu,
  Check,
  Copy,
  Mail,
  MapPin,
  GraduationCap,
  Trophy,
  Users,
} from "lucide-react";
import { Reveal, Tilt } from "./Effects";
import { email, linkedin } from "./data";
import certificates from "./certificates.json";

export function Certificates() {
  const [filter, setFilter] = useState("All");
  const filters = [
    "All",
    "Course completion",
    "Competition participation",
    "Professional development",
  ];
  const shown = certificates.filter(
    (c) => filter === "All" || c.category === filter,
  );
  return (
    <section className="section certificates" id="certificates">
      <SectionTitle
        number="05"
        label="CERTIFICATIONS & PARTICIPATION"
        title="LEARNING."
        accent="WITH PURPOSE."
        description="Course completions in C, SQL, and technology, alongside programming competitions and professional development."
      />
      <div
        className="certificate-filters"
        role="group"
        aria-label="Filter certificates"
      >
        {filters.map((label) => (
          <button
            key={label}
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
          >
            {label === "All" ? "All certificates" : label}
          </button>
        ))}
      </div>
      <p className="certificate-count" role="status">
        {shown.length} {shown.length === 1 ? "certificate" : "certificates"}
      </p>
      <div className="certificate-grid">
        {shown.map((c) => (
          <article className="certificate-card" key={c.file}>
            <div className="certificate-meta">
              <span>{c.category}</span>
              <time dateTime={c.date}>
                {new Date(`${c.date}T00:00:00`).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </time>
            </div>
            <h3>{c.title}</h3>
            <p className="certificate-issuer">{c.issuer}</p>
            <p className="certificate-description">{c.description}</p>
            <div className="certificate-proof">
              {"credentialId" in c && c.credentialId ? (
                <span>
                  Credential ID <b>{c.credentialId}</b>
                </span>
              ) : "team" in c && c.team ? (
                <span>
                  Team <b>{c.team}</b>
                </span>
              ) : (
                <span>Certificate of participation</span>
              )}
            </div>
            <a
              className="text-link certificate-link"
              href={`${import.meta.env.BASE_URL}certificates/${c.file}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${c.title} certificate`}
            >
              View certificate <ArrowUpRight size={17} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({
  number,
  label,
  title,
  accent,
  description,
}: {
  number: string;
  label: string;
  title: string;
  accent: string;
  description?: string;
}) {
  return (
    <Reveal className="section-heading">
      <div>
        <p className="eyebrow">
          {number} / {label}
        </p>
        <h2>
          {title} <span>{accent}</span>
        </h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}
export function About() {
  return (
    <section className="section about" id="about">
      <SectionTitle
        number="01"
        label="THE PERSON BEHIND THE CODE"
        title="A CURIOUS MIND."
        accent="A BUILDER AT HEART."
      />
      <div className="about-grid">
        <Reveal className="about-copy">
          <p className="lead">
            Hello, I’m Nikky<span className="gold">.</span>
            <br />
            Always learning. Always making.
          </p>
          <p>
            I’m a final-year Computer Science undergraduate at the University of
            Vavuniya, exploring the space where thoughtful software, intelligent
            systems, and real-world problems meet.
          </p>
          <p>
            Building Smart Attendance, ShopFlow, and StudentRiskAI has helped me
            connect user interfaces, backend services, data, and machine
            learning. I enjoy understanding how those pieces work together. My
            interests span AI, data analysis, and web development — with curiosity
            at the center of everything.
          </p>
          <p>
            Alongside my degree, I’ve completed Sololearn courses in C, SQL, and
            technology, taken part in IEEEXtreme programming competitions, and
            joined Trailblazers ’24 for personal and professional development.{" "}
            <a className="about-certificate-link" href="#certificates">
              Explore my certificates <ArrowUpRight size={14} />
            </a>
          </p>
          <div className="about-facts">
            <div>
              <GraduationCap size={19} />
              <span>
                B.Sc. (Hons) Computer Science
                <small>University of Vavuniya · Expected June 2027</small>
              </span>
            </div>
            <div>
              <MapPin size={19} />
              <span>
                Jaffna, Sri Lanka<small>Open to new opportunities</small>
              </span>
            </div>
          </div>
          <a
            className="button cv-button"
            href={`${import.meta.env.BASE_URL}Niketha-Thavaneswaran-CV.pdf?v=20261218-projects`}
            download
          >
            Download my CV <Download size={17} />
          </a>
        </Reveal>
        <Reveal>
          <Tilt className="profile-card">
            <div className="profile-top">
              <span>THE HUMAN / 01</span>
              <span className="status-dot" />
            </div>
            <div className="profile-monogram">
              <span>N</span>
              <span className="orbit-text">LEARN · BUILD · REPEAT</span>
              <div className="profile-cross">+</div>
            </div>
            <div className="profile-bottom">
              <span>
                NIKETHA
                <br />
                THAVANESWARAN
              </span>
              <p>
                COMPUTER SCIENCE
                <br />
                UNDERGRADUATE
              </p>
            </div>
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}

export { Work, ProjectDetails } from "./Work";
const skills = [
  {
    icon: Code2,
    no: "01",
    label: "WEB & MOBILE DEVELOPMENT",
    title: "Connected experiences.",
    text: "Building web and mobile interfaces with React, Next.js, and Expo, with Express APIs backed by direct MongoDB queries and parameterized PostgreSQL queries.",
    tags: [
      "JavaScript",
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Node.js",
      "Express",
      "SQL",
      "PostgreSQL",
      "MongoDB",
    ],
    className: "wide",
  },
  {
    icon: BrainCircuit,
    no: "02",
    label: "PYTHON & MACHINE LEARNING",
    title: "Learning from data.",
    text: "Exploring intelligent systems through experimentation, model training, and evaluation.",
    tags: [
      "Python",
      "Scikit-learn",
      "Classification",
      "Neural networks",
      "Model evaluation",
    ],
    className: "",
  },
  {
    icon: Database,
    no: "03",
    label: "DATA & DISCOVERY",
    title: "Clarity in complexity.",
    text: "Cleaning, exploring, and visualizing datasets to make their patterns understandable.",
    tags: ["Pandas", "NumPy", "Matplotlib", "SQL", "Database design"],
    className: "",
  },
  {
    icon: Cpu,
    no: "04",
    label: "COMPUTING FOUNDATIONS",
    title: "Beyond the surface.",
    text: "Understanding how things work — from algorithms and processor instructions to parallel computing.",
    tags: ["Java", "MIPS Assembly", "Data structures", "MPI", "CUDA concepts"],
    className: "wide",
  },
];
export function Skills() {
  return (
    <section className="section skills" id="skills">
      <SectionTitle
        number="03"
        label="MY EVOLVING TOOLKIT"
        title="THE TOOLS."
        accent="THE POSSIBILITIES."
        description="A growing foundation, built through coursework, hands-on projects, and a lot of curiosity."
      />
      <div className="skills-grid">
        {skills.map((s) => (
          <Reveal key={s.no} className={s.className}>
            <Tilt className="skill-card">
              <div className="skill-top">
                <s.icon size={25} strokeWidth={1.3} />
                <span>{s.no} /</span>
              </div>
              <p className="eyebrow">{s.label}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="chips">
                {s.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <div className="tools-row">
        <span>IN MY WORKSPACE</span>
        <p>
          VS Code <i>·</i> Jupyter <i>·</i> Google Colab <i>·</i> Git & GitHub{" "}
          <i>·</i> Laragon <i>·</i> Android Studio
        </p>
      </div>
    </section>
  );
}
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 70%"],
  });
  return (
    <section className="section journey" id="journey">
      <SectionTitle
        number="04"
        label="LEARNING IN MOTION"
        title="STILL LEARNING."
        accent="ALWAYS MOVING."
      />
      <div className="journey-grid">
        <Reveal className="journey-intro">
          <p className="lead">
            Every challenge
            <br />
            adds a new perspective.
          </p>
          <p>
            University, competitions, and community. Different ways to grow as a
            developer — and as a person.
          </p>
          <span className="handwritten">The journey is the good part.</span>
        </Reveal>
        <div ref={ref} className="timeline">
          <motion.div
            className="timeline-progress"
            style={{ scaleY: scrollYProgress }}
          />
          {[
            {
              time: "PRESENT",
              icon: GraduationCap,
              title: "B.Sc. (Hons) Computer Science",
              org: "University of Vavuniya, Sri Lanka",
              text: "Final year · Expected June 2027. Faculty of Applied Science · Department of Physical Science. Studying software development, AI, databases, architecture, and parallel computing.",
            },
            {
              time: "18.0 / 19.0",
              icon: Trophy,
              title: "Thinking under pressure.",
              org: "IEEEXtreme programming competitions",
              text: "Participated in IEEEXtreme 18.0 and 19.0, bringing problem-solving, teamwork, and programming practice into a competitive setting.",
            },
            {
              time: "COMMUNITY",
              icon: Users,
              title: "Growing beyond the code.",
              org: "AIESEC member",
              text: "Building communication, collaboration, and leadership skills through community involvement.",
            },
          ].map((j) => (
            <Reveal className="timeline-item" key={j.time}>
              <span className="timeline-node">
                <j.icon size={17} />
              </span>
              <p className="eyebrow">{j.time}</p>
              <h3>{j.title}</h3>
              <p className="timeline-org">{j.org}</p>
              <p>{j.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Contact() {
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [draft, setDraft] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const body = `Hi Nikky,\n\n${form.get("message")}\n\nFrom: ${form.get("name")}\nReply to: ${form.get("email")}`;
    setDraft(
      `mailto:${email}?subject=${encodeURIComponent(`Portfolio inquiry from ${form.get("name")}`)}&body=${encodeURIComponent(body)}`,
    );
    setPrepared(true);
  }
  return (
    <section className="section contact" id="contact">
      <div className="contact-grid">
        <Reveal>
          <p className="eyebrow">06 / LET’S MAKE SOMETHING MEANINGFUL</p>
          <h2>
            GREAT THINGS
            <br />
            START WITH
            <br />
            <span>A HELLO.</span>
            <ArrowUpRight className="contact-arrow" size={70} strokeWidth={1} />
          </h2>
          <p>
            I’m looking for opportunities to learn, contribute, and grow. Have
            an internship, a junior developer role, or a project in mind? I’d
            love to hear from you.
          </p>
          <a className="email-link" href={`mailto:${email}`}>
            {email}
            <ArrowUpRight size={18} />
          </a>
          <div className="contact-links">
            <a
              href="https://github.com/tniketha"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} />
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} />
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <button onClick={copy}>
              {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
          {copyError && (
            <p role="status">Please select and copy the email address above.</p>
          )}
          <div className="availability">
            <span className="status-dot" /> Open to internships & junior
            developer roles
          </div>
        </Reveal>
        <Reveal className="contact-panel">
          <div className="form-bar">
            <span>
              <i />
              <i />
              <i />
            </span>
            <span>NEW TRANSMISSION</span>
            <Mail size={14} />
          </div>
          {prepared ? (
            <div className="draft-ready" role="status">
              <span className="ready-icon">
                <Check size={35} />
              </span>
              <p className="eyebrow">MESSAGE PREPARED</p>
              <h3>Ready when you are.</h3>
              <p>
                Open your email app to review and send your message. Nothing has
                been sent yet.
              </p>
              <a className="button primary" href={draft}>
                Open email draft <ArrowUpRight size={17} />
              </a>
              <button className="text-link" onClick={() => setPrepared(false)}>
                Write another message <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label htmlFor="sender">// SENDER</label>
              <input
                id="sender"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
                maxLength={100}
              />
              <label htmlFor="channel">// CHANNEL</label>
              <input
                id="channel"
                name="email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                required
                maxLength={200}
              />
              <label htmlFor="payload">// YOUR IDEA</label>
              <textarea
                id="payload"
                name="message"
                placeholder="Tell me what you have in mind…"
                required
                minLength={10}
                maxLength={3000}
                rows={4}
              />
              <button className="button primary" type="submit">
                Prepare message <ArrowUpRight size={18} />
              </button>
              <small>
                Opens a draft in your email app. You choose when to send.
              </small>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
