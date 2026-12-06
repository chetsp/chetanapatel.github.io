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
  Cpu,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Plug,
  Server,
  Sparkles,
  X,
} from "lucide-react";
import { categories, Category, profile, projects } from "@/data/portfolio";
import ThemeToggle from "./theme-toggle";
import PacificClock from "./pacific-clock";
import ExperienceTimeline from "./experience-timeline";
import Capabilities from "./capabilities";
const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "#contact" },
];
const heroStickers = [
  { label: "AI Agents", Icon: Sparkles },
  { label: "MCP & Tools", Icon: Plug },
  { label: "55M+ Scale", Icon: Server },
  { label: "Factory AI", Icon: Cpu },
  { label: "ML Systems", Icon: Network },
];
const [firstName, ...surname] = profile.name.split(" ");

function SectionTitle({
  title,
  description,
  eyebrow,
}: {
  title: React.ReactNode;
  eyebrow?: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="section-kicker">{eyebrow}</p>}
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
              {nav.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={href === `#${active}` ? "active" : ""}
                >
                  {label}
                </Link>
              ))}
            </div>
            <a href={profile.resume} className="resume-button" download>
              Résumé <ArrowDownToLine size={14} />
            </a>
            <PacificClock />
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
              {nav.map(({ label, href }) => (
                <Link href={href} key={href} onClick={() => setMenu(false)}>
                  {label}
                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </div>
          )}
        </header>
        <main id="main">
          <section className="hero wrap" id="home">
            <div className="hero-content">
              <div className="hero-badges">
                <span className="hero-badge">Role · AI Software Engineer</span>
                <span className="hero-badge">Based in · San Francisco, CA</span>
              </div>
              <h1>
                {firstName} <em>{surname.join(" ")}</em>
              </h1>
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
            <ul className="hero-stickers" aria-hidden="true">
              {heroStickers.map(({ label, Icon }) => (
                <li className="hero-sticker" key={label}>
                  <Icon size={18} /> {label}
                </li>
              ))}
            </ul>
          </section>
          <section id="experience" className="section wrap">
            <Reveal>
              <SectionTitle
                eyebrow="THE STORY SO FAR"
                title={
                  <>
                    My <em>Journey</em>
                  </>
                }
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
                  eyebrow="THINGS I'VE BUILT"
                  title="Selected Works"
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
          <section id="contact" className="section wrap contact-section">
            <Reveal>
              <SectionTitle
                eyebrow="SAY HELLO"
                title={
                  <>
                    Let&apos;s <em>Connect</em>
                  </>
                }
                description="Contact me about software engineering and applied AI roles, or questions about my projects."
              />
              <span className="contact-location">
                <MapPin size={14} aria-hidden="true" /> San Francisco, CA, USA
              </span>
              <div className="contact-grid">
                {[
                  {
                    title: "Email",
                    description: "Best for project inquiries",
                    href: `mailto:${profile.email}`,
                    Icon: Mail,
                  },
                  {
                    title: "LinkedIn",
                    description: "Professional networking",
                    href: profile.linkedin,
                    Icon: Linkedin,
                  },
                  {
                    title: "GitHub",
                    description: "Code repositories",
                    href: profile.github,
                    Icon: Github,
                  },
                ].map(({ title, description, href, Icon }) => (
                  <a
                    className="contact-card panel"
                    href={href}
                    key={title}
                    target={title === "Email" ? undefined : "_blank"}
                    rel={title === "Email" ? undefined : "noreferrer"}
                  >
                    <span className="contact-card-icon">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="contact-card-arrow"
                      size={19}
                      aria-hidden="true"
                    />
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </a>
                ))}
              </div>
              <div className="contact-callout">
                <p>
                  Every great system begins as an unseen idea brought to life
                  through focused, selfless craft. Let’s build what’s next.
                </p>
                <div className="contact-callout-actions">
                  <a
                    className="contact-callout-primary"
                    href={`mailto:${profile.email}`}
                  >
                    Start a Conversation
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
              <div className="contact-actions">
                <a className="button secondary" href={profile.resume} download>
                  <ArrowDownToLine size={16} aria-hidden="true" /> Résumé
                </a>
                <button
                  className="button secondary"
                  type="button"
                  onClick={copy}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Copy size={16} aria-hidden="true" />
                  )}
                  Copy email address
                </button>
              </div>
              <span className="copy-status" role="status">
                {copied ? "Copied!" : copyError}
              </span>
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
