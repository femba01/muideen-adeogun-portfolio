"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const projects = [
  {
    number: "01",
    title: "ProcureFlow",
    kind: "Procurement operations platform",
    description:
      "An end-to-end workspace for purchase requests, approvals, supplier quotations, purchase orders, budgets, inventory and audit trails.",
    stack: ["React", "TypeScript", "Supabase", "TanStack Query", "Zustand"],
    live: "https://procure-flow-app.vercel.app/",
    source: "https://github.com/femba01/procureFlowApp",
    images: ["/projects/procureflow.png"],
  },
  {
    number: "02",
    title: "Unpause Global",
    kind: "Logistics management platform",
    description:
      "A multi-role operations dashboard for managing international shipments, invoices, pickups, users, rates and procurement workflows.",
    stack: ["Next.js", "TypeScript", "RTK Query", "Tailwind CSS"],
    source: "https://github.com/unpauseglobal/frontend-dev",
    images: ["/projects/unpause-dashboard.png", "/projects/shipment-admin.png"],
  },
  {
    number: "03",
    title: "TTF Limited",
    kind: "Technology consulting website",
    description:
      "A performance-focused corporate platform that communicates complex technology services clearly and turns visitors into qualified enquiries.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
    live: "https://www.ttfltd.com/",
    source: "https://github.com/femba01/ttfltd",
    images: ["/projects/ttfltd.png"],
  },
  {
    number: "04",
    title: "Phoenix Projects",
    kind: "Energy & construction website",
    description:
      "A responsive industry website presenting EPC capabilities, operational discipline and project expertise with an accessible content system.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://phoenix-webiste.vercel.app/",
    source: "https://github.com/femba01/phoenix-webiste",
    images: ["/projects/phoenix.png"],
  },
  {
    number: "05",
    title: "Silk Lagos",
    kind: "Interior design & construction website",
    description:
      "A refined, responsive showcase for an interior design and construction studio, presenting its services, portfolio and brand story through an image-led experience.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
    live: "https://silklagos.vercel.app/",
    source: "https://github.com/femba01/silk-lagos",
    images: ["/projects/silk-lagos.png"],
  },
];

const experience = [
  {
    role: "Lead Frontend Engineer",
    company: "Chisquares",
    period: "Dec 2023 — Sep 2025",
    copy: "Led a distributed frontend team delivering scalable React and Next.js products. Defined architecture, improved delivery workflows and mentored engineers across the team.",
  },
  {
    role: "Frontend Engineer",
    company: "Chisquares",
    period: "Oct 2022 — Nov 2023",
    copy: "Built scientific web applications and reusable data-rich interfaces, partnering with product and data teams to improve performance and usability.",
  },
  {
    role: "Frontend Developer / Web Lead",
    company: "Zarttech",
    period: "Jun 2021 — Jun 2023",
    copy: "Led frontend delivery for enterprise projects across Europe and the United States, improving application load performance by 40% and supporting developer growth.",
  },
  {
    role: "Frontend Developer",
    company: "Zarttech",
    period: "Dec 2020 — Jun 2021",
    copy: "Developed modular interfaces for healthcare, finance and e-commerce clients with close attention to accessibility, responsiveness and maintainability.",
  },
  {
    role: "Frontend Web Developer",
    company: "Independent · TTF Ltd",
    period: "Oct 2019 — Present",
    copy: "Design and build responsive websites and web applications for business clients, from discovery and information architecture through production delivery.",
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "TanStack Query",
  "Redux Toolkit",
  "Zustand",
  "REST & GraphQL",
  "Supabase",
  "Accessibility",
  "Performance",
  "Git & CI/CD",
  "WordPress",
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function EngineeringPanel() {
  const activity = Array.from({ length: 42 }, (_, index) => index);
  return (
    <div className="engineering-panel reveal delay-2" aria-label="Engineering strengths">
      <article className="signal-card stack-card">
        <div className="card-heading"><span>Core stack</span><em>PRIMARY</em></div>
        <div className="stack-row"><i>R</i><span>React</span></div>
        <div className="stack-row"><i>N</i><span>Next.js</span></div>
        <div className="stack-row"><i>TS</i><span>TypeScript</span></div>
        <div className="stack-row"><i>TW</i><span>Tailwind CSS</span></div>
      </article>
      <article className="signal-card status-card">
        <div className="card-heading"><span>System status</span><b><i /> Operational</b></div>
        {[
          ["Performance", "98"],
          ["Accessibility", "96"],
          ["Reliability", "99"],
          ["Best practices", "97"],
        ].map(([label, score]) => (
          <div className="status-row" key={label}>
            <span>{label}</span><div><i style={{ width: `${score}%` }} /></div><strong>{score}%</strong>
          </div>
        ))}
      </article>
      <article className="signal-card code-card">
        <div className="card-heading"><span>Shipping code</span><em>TSX</em></div>
        <pre aria-label="Code sample"><code>
          <span className="pink">export function</span> <span className="mint">Impact</span>() {"{"}{"\n"}
          {"  "}<span className="pink">return</span> ({"\n"}
          {"    "}&lt;<span className="blue">Product</span>{"\n"}
          {"      "}<span className="cyan">accessible</span>={"{"}<span className="mint">true</span>{"}"}{"\n"}
          {"      "}<span className="cyan">fast</span>={"{"}<span className="mint">true</span>{"}"} /&gt;{"\n"}
          {"  "});{"\n"}
          {"}"}
        </code></pre>
      </article>
      <article className="signal-card activity-card">
        <div className="card-heading"><span>Delivery rhythm</span><em>2026</em></div>
        <div className="activity-grid">
          {activity.map((cell) => <i key={cell} className={`level-${(cell * 7 + 3) % 5}`} />)}
        </div>
        <p>Consistent iteration · thoughtful releases</p>
      </article>
      <article className="signal-card deploy-card">
        <div className="card-heading"><span>Deployment health</span><strong>97%</strong></div>
        <div className="trend" aria-hidden="true">
          {[18, 23, 20, 34, 31, 40, 39, 52, 55, 68, 75, 86].map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
        <p>Stable delivery over time</p>
      </article>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Muideen Adeogun, home">
            Muideen Adeogun<span>.</span>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
          <nav
            id="primary-navigation"
            className={menuOpen ? "nav open" : "nav"}
            aria-label="Primary navigation"
          >
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow reveal">Frontend Engineer · React &amp; Next.js</p>
              <h1 className="reveal delay-1">
                I build fast, accessible products that earn user trust.
              </h1>
              <p className="hero-intro reveal delay-2">
                Frontend engineer with 5+ years shipping scalable SaaS platforms
                and leading distributed teams across global markets.
              </p>
              <div className="hero-actions reveal delay-3">
                <a className="button button-primary" href="#work">
                  View selected work <span aria-hidden="true">→</span>
                </a>
                <a
                  className="button button-secondary"
                  href="/documents/Muideen_Adeogun_Frontend_Engineer_Resume.pdf"
                  download
                >
                  Download résumé <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <EngineeringPanel />
          </div>
        </section>

        <section className="proof" aria-label="Career highlights">
          <div className="shell proof-grid">
            <article>
              <span className="proof-icon" aria-hidden="true">05</span>
              <div><strong>5+ years</strong><p>Building modern web products</p></div>
            </article>
            <article>
              <span className="proof-icon gauge" aria-hidden="true">↗</span>
              <div><strong>40% faster experiences</strong><p>Performance-focused by default</p></div>
            </article>
            <article>
              <span className="proof-icon" aria-hidden="true">10+</span>
              <div><strong>Engineers mentored</strong><p>Growing talent and strong teams</p></div>
            </article>
          </div>
        </section>

        <section className="work" id="work">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker">Selected work</p>
                <h2>Products built around real business needs.</h2>
              </div>
              <p>
                From operational dashboards to public-facing platforms, every
                project balances business goals with resilient frontend engineering.
              </p>
            </div>
            <div className="projects">
              {projects.map((project) => (
                <article className="project" key={project.title}>
                  <div className="project-visual-wrap">
                    <span className="project-number">{project.number}</span>
                    <div className={project.images.length > 1 ? "project-gallery two-images" : "project-gallery"}>
                      {project.images.map((image, index) => (
                        <Image
                          src={image}
                          alt={`${project.title} ${index === 0 ? "interface" : "admin interface"} screenshot`}
                          width={2048}
                          height={1040}
                          sizes="(max-width: 820px) 100vw, 50vw"
                          loading="lazy"
                          key={image}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="project-details">
                    <p className="project-kind">{project.kind}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul aria-label={`${project.title} technologies`}>
                      {project.stack.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="project-links">
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer">
                          Visit live site <Arrow />
                        </a>
                      )}
                      <a href={project.source} target="_blank" rel="noreferrer">
                        View source <Arrow />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="shell about-grid">
            <div>
              <p className="kicker">About</p>
              <h2>Engineering the details users can feel.</h2>
            </div>
            <div className="about-copy">
              <p className="lead">
                I turn complex product requirements into clear, dependable
                interfaces that work for people—and for the teams maintaining them.
              </p>
              <p>
                My work sits at the intersection of frontend architecture,
                thoughtful interaction design and measurable performance. I have
                contributed across healthcare, scientific research, logistics,
                procurement, finance and consulting products.
              </p>
              <p>
                Beyond shipping code, I enjoy strengthening engineering culture:
                defining reusable patterns, reviewing implementation decisions
                and helping developers grow into confident product engineers.
              </p>
              <div className="skill-list" aria-label="Skills and technologies">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="experience" id="experience">
          <div className="shell">
            <div className="section-heading compact">
              <div>
                <p className="kicker">Experience</p>
                <h2>From contributor to frontend lead.</h2>
              </div>
              <p>Progressive responsibility across product delivery, architecture and mentorship.</p>
            </div>
            <div className="timeline">
              {experience.map((item) => (
                <article key={`${item.role}-${item.period}`}>
                  <div>
                    <h3>{item.role}</h3>
                    <p className="company">{item.company}</p>
                  </div>
                  <p className="period">{item.period}</p>
                  <p className="experience-copy">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="shell contact-grid">
            <div>
              <p className="kicker">Start a conversation</p>
              <h2>Looking for a frontend engineer who cares about the outcome?</h2>
            </div>
            <div className="contact-action">
              <p>
                I&apos;m open to remote frontend and product-engineering
                opportunities with ambitious teams around the world.
              </p>
              <a className="button button-light" href="mailto:adeogunmuideen01@gmail.com">
                adeogunmuideen01@gmail.com <Arrow />
              </a>
              <div className="social-links">
                <a href="https://www.linkedin.com/in/muideen-adeogun/" target="_blank" rel="noreferrer">
                  LinkedIn <Arrow />
                </a>
                <a href="https://github.com/femba01" target="_blank" rel="noreferrer">
                  GitHub <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell">
          <p>© 2026 Muideen Adeogun</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
