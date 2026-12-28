import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Download, Terminal } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { CopyEmail, email, follow, Socials, leetcode } from "./PortfolioTools";
import { Experience, Skills } from "./Background";
import { Featured } from "./Showcase";

const tabs = {
  bio: [
    ["Focus", "Full-stack & backend"],
    ["Leadership", "Web Dev Lead · ACM"],
    ["Internship", "Maruti Suzuki India"],
  ],
  stack: [
    ["Languages", "Python, TypeScript, C++"],
    ["Core", "Next.js, React, FastAPI"],
    ["Data", "PostgreSQL, Redis, pgvector"],
  ],
  metrics: [
    ["Audio inference", "<500 ms"],
    ["Voice detection", "95% accuracy"],
    ["LeetCode", "700+ solved"],
  ],
};

function Profile() {
  const [selected, select] = useState<keyof typeof tabs>("bio");
  return (
    <div className="portrait tilt" {...follow}>
      <img
        src="/profile.webp"
        srcSet="/profile-small.webp 480w, /profile.webp 900w"
        sizes="(max-width: 760px) 90vw, (max-width: 1100px) 38vw, 405px"
        alt="Bhagya Dhingra"
        width={900}
        height={900}
        decoding="async"
      />
      <div className="inspector">
        <div className="inspector-top">
          <span>
            <Terminal size={15} /> developer.profile.ts
          </span>
          <div role="group" aria-label="Profile details">
            {(Object.keys(tabs) as (keyof typeof tabs)[]).map((tab) => (
              <button key={tab} aria-pressed={selected === tab} onClick={() => select(tab)}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <dl key={selected} className="page-entry">
          {tabs[selected].map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!visible || reduce) return;
    const animation = animate(0, value, {
      duration: 0.85,
      ease: "easeOut",
      onUpdate(n) {
        if (ref.current) ref.current.textContent = String(Math.round(n));
      },
    });
    return () => animation.stop();
  }, [visible, value, reduce]);
  return <span ref={ref}>{value}</span>;
}

function Stats() {
  const stats = [
    { label: "LeetCode Problems Solved", value: 700, suffix: "+" },
    { label: "LeetCode Contest Rating", value: 1734 },
    { label: "Audio Inference Latency", value: 500, prefix: "<", suffix: " ms" },
    { label: "Voice Detection Accuracy", value: 95, suffix: "%" },
  ];
  return (
    <section className="numbers" id="stats" aria-label="Achievement statistics">
      {stats.map(({ label, value, prefix, suffix }, i) => {
        const body = (
          <>
            <strong>
              {prefix}
              <Count value={value} />
              {suffix}
            </strong>
            {label}
          </>
        );
        return i < 2 ? (
          <a key={label} href={leetcode} target="_blank" rel="noreferrer">
            {body}
          </a>
        ) : (
          <Link key={label} to="/projects#safeEar">
            {body}
          </Link>
        );
      })}
    </section>
  );
}

export function Hero() {
  return (
    <div className="wrap home">
      <section className="hero-grid">
        <div className="greeting">
          <span className="available">Open to software engineering roles</span>
          <h1>
            Hi, I’m <span>Bhagya Dhingra</span>
          </h1>
          <h2>Full-Stack &amp; Backend Developer</h2>
          <p>
            I build real-time applications, developer tools and AI-powered systems. Currently a final-year
            Computer Science student at LNMIIT, Jaipur, exploring the intersection of backend engineering and
            applied AI.
          </p>
          <div className="actions">
            <Link {...follow} className="action primary magnet" to="/projects">
              Explore Projects <ArrowRight />
            </Link>
            <a {...follow} className="action magnet" href="/Bhagya_Resume.pdf" download>
              Download Resume <Download />
            </a>
          </div>
          <Socials />
        </div>
        <Profile />
      </section>
      <Stats />
      <Featured />
      <Experience />
      <Skills />
      <section id="competitive" className="section competition">
        <SiLeetcode />
        <div>
          <h2>Competitive Programming</h2>
          <p>
            I’ve solved 700+ problems on LeetCode and reached a contest rating of 1734. I practice dynamic
            programming, graphs and trees.
          </p>
        </div>
        <a className="action" href={leetcode} target="_blank" rel="noreferrer">
          LeetCode <ArrowUpRight />
        </a>
      </section>
      <section id="contact" className="section reach">
        <span className="available">Available for roles</span>
        <h2>Get in Touch</h2>
        <div>
          <a href={"mailto:" + email}>{email}</a>
          <CopyEmail />
        </div>
        <Link to="/contact">
          Send a message <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
