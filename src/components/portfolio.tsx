"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { categories, Category, profile, projects } from "@/data/portfolio";
import ThemeToggle from "./theme-toggle";
import ExperienceTimeline from "./experience-timeline";
import Capabilities from "./capabilities";
const nav = ["Experience", "Skills", "Work", "Contact"];
function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
export default function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState<Category>("All work");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    document
      .querySelectorAll("section[id]")
      .forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError("Copy unavailable. Email: " + profile.email);
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        <header className="nav-shell">
          <nav className="navbar" aria-label="Main navigation">
            <a href="#" className="brand">
              <span className="monogram">
                c<span>p</span>
                <i />
              </span>
              <span>
                Chetana Patel<span className="brand-dot">.</span>
              </span>
            </a>
            <div className="nav-links">
              {nav.map((n) => (
                <a
                  key={n}
                  href={`#${n.toLowerCase()}`}
                  className={active === n.toLowerCase() ? "active" : ""}
                >
                  {n}
                </a>
              ))}
            </div>
            <a href={profile.resume} className="resume-button" download>
              Résumé <ArrowDownToLine size={14} />
            </a>
            <ThemeToggle />
            <button
              className="menu-toggle"
              aria-label={menu ? "Close navigation" : "Open navigation"}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </nav>
          {menu && (
            <div className="mobile-menu">
              {nav.map((n) => (
                <a
                  href={`#${n.toLowerCase()}`}
                  key={n}
                  onClick={() => setMenu(false)}
                >
                  {n}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          )}
        </header>
        <main id="main">
          <section className="hero wrap" id="home">
            <div className="hero-content">
              <div className="availability">
                <span className="status-dot" />
                Open to full-time Software & Applied AI roles
                <ArrowUpRight size={12} />
              </div>
              <h1>{profile.name}</h1>
              <p className="hero-intro">{profile.title}</p>
              <p className="hero-description">{profile.tagline}</p>
              <div className="hero-buttons">
                <a href="#work" className="button primary">
                  Explore my work <ArrowUpRight size={16} />
                </a>
                <a href={profile.resume} className="button secondary" download>
                  <ArrowDownToLine size={15} /> Download résumé
                </a>
              </div>
            </div>
          </section>
          <section id="experience" className="section wrap">
            <Reveal>
              <SectionTitle
                title="Experience & Education"
                description="Roles, responsibilities, and the systems I worked on."
              />
            </Reveal>
            <ExperienceTimeline />
            <div className="section-actions">
              <a href={profile.resume} download>
                Download résumé <ArrowDownToLine size={14} />
              </a>
            </div>
          </section>
          <section id="skills" className="section wrap">
            <Reveal>
              <SectionTitle
                title="Technical Expertise"
                description="Four areas of engineering practice, with the tools and implementation details behind them."
              />
            </Reveal>
            <Capabilities />
          </section>
          <section id="work" className="section wrap">
            <Reveal>
              <div className="section-title-row">
                <SectionTitle
                  title="Selected Work & Open-Source Projects"
                  description="Implementation details, architecture decisions, and source code for selected projects."
                />
                <a
                  className="inline-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  All repositories <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="filters" aria-label="Filter projects">
                {categories.map((c) => (
                  <button
                    aria-pressed={filter === c}
                    onClick={() => setFilter(c)}
                    className={filter === c ? "selected" : ""}
                    key={c}
                  >
                    {c}
                    {c === "All work" && (
                      <span>{String(projects.length).padStart(2, "0")}</span>
                    )}
                  </button>
                ))}
              </div>
            </Reveal>
            <motion.div layout className="project-grid">
              <AnimatePresence mode="popLayout">
                {projects
                  .filter((p) => filter === "All work" || p.category === filter)
                  .map((p) => (
                    <motion.article
                      layout
                      initial={false}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                      className={`project-card panel ${p.color}`}
                      key={p.slug}
                    >
                      <Link
                        href={`/work/${p.slug}`}
                        className="project-art"
                        aria-label={`Read ${p.name} case study`}
                      >
                        <div className="art-top">
                          <span>{p.kicker}</span>
                          <ArrowUpRight size={17} />
                        </div>
                        {p.slug === "routemind-ai" ? (
                          <div className="route-diagram">
                            <div className="route-path" />
                            <div className="route-point start">
                              <i />
                              <span>FREMONT</span>
                            </div>
                            <div className="route-point via">
                              <i />
                              <span>PHOENIX</span>
                            </div>
                            <div className="route-point end">
                              <i />
                              <span>AUSTIN</span>
                            </div>
                            <div className="route-result">
                              <Sparkles size={12} /> Constraints met{" "}
                              <Check size={12} />
                            </div>
                          </div>
                        ) : p.slug === "gita-guru" ? (
                          <div className="language-art">
                            <span>ज्ञान</span>
                            <span>Knowledge</span>
                            <span>அறிவு</span>
                            <div>
                              <Sparkles size={16} /> Multilingual learning
                            </div>
                          </div>
                        ) : (
                          <div className="modern-art">
                            <div className="wireframe">
                              <i />
                              <i />
                              <i />
                              <i />
                            </div>
                            <ArrowRight size={23} />
                            <div className="polished">
                              <span />
                              <i />
                              <i />
                              <strong>Submit survey ↗</strong>
                            </div>
                          </div>
                        )}
                        <div className="art-bottom">
                          <span>{p.metric}</span>
                          <small>{p.metricLabel}</small>
                        </div>
                      </Link>
                      <div className="project-info">
                        <span className="tiny-label">{p.category}</span>
                        <h3>
                          <Link href={`/work/${p.slug}`}>{p.name}</Link>
                        </h3>
                        <p>{p.description}</p>
                        <div className="tags">
                          {p.tags.slice(0, 4).map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                        <div className="project-links">
                          <Link href={`/work/${p.slug}`}>
                            Explore case study <ArrowUpRight size={14} />
                          </Link>
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${p.name} on GitHub`}
                          >
                            <Github size={16} />
                            <span>Source</span>
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
              </AnimatePresence>
            </motion.div>
          </section>
          <section id="more" className="section wrap" aria-label="Coming soon">
            <div className="project-grid">
              <Link href="/blogs" className="project-card panel upcoming-link">
                <div>
                  <h2>Blogs</h2>
                  <p>Coming soon</p>
                </div>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
              <Link
                href="/100-things-to-do"
                className="project-card panel upcoming-link"
              >
                <div>
                  <h2>100 Things to do</h2>
                  <p>Coming soon</p>
                </div>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </section>
          <section id="contact" className="section wrap contact-section">
            <Reveal>
              <h2>Get in Touch</h2>
              <p>
                Contact me about software engineering and applied AI roles, or
                questions about my projects.
              </p>
              <div className="email-row">
                <a href={`mailto:${profile.email}`}>
                  {profile.email}
                  <ArrowUpRight size={22} />
                </a>
                <button onClick={copy} aria-label="Copy email address">
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>
              <span className="copy-status" role="status">
                {copied ? "Copied!" : copyError}
              </span>
              <div className="social-links">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={16} />
                  GitHub
                  <ArrowUpRight size={13} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} />
                  LinkedIn
                  <ArrowUpRight size={13} />
                </a>
                <a href={profile.resume} download>
                  <ArrowDownToLine size={16} />
                  Résumé
                </a>
              </div>
            </Reveal>
          </section>
        </main>
        <footer className="footer wrap">
          <a href="#" className="brand">
            <span className="monogram">
              c<span>p</span>
              <i />
            </span>
            <span>
              Chetana Patel<span className="brand-dot">.</span>
            </span>
          </a>
          <span>Chetana Patel</span>
          <span>
            © {new Date().getFullYear()} Chetana Patel{" "}
            <a href="#home" aria-label="Back to top">
              ↑
            </a>
          </span>
        </footer>
      </div>
    </MotionConfig>
  );
}
