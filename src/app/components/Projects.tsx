import { useState } from "react";
import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Architecture } from "./Architecture";
import { ProjectActions } from "./Showcase";
import { projects } from "../projects";

const categories = ["All", "Full Stack", "AI & ML Systems"];

export function Projects() {
  const { key } = useLocation();
  return <ProjectList key={key} />;
}

function ProjectList() {
  const [filter, setFilter] = useState("All");
  const filteredProjects = projects.filter((p) => filter === "All" || filter === p.category);
  return (
    <div className="project-list wrap">
      <h1>Selected Projects</h1>
      {/* Filter Tabs */}
      <section className="border-y border-slate-200 dark:border-white/10 bg-[#F8FAFC]/95 dark:bg-[#03040B]/95 py-3.5 transition-colors">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-200/60 dark:bg-[#070A20] border border-slate-200 dark:border-white/10">
            {categories.map((category) => (
              <button
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className="relative px-2 sm:px-4 py-2 rounded-lg text-xs font-medium transition-colors"
              >
                {filter === category && (
                  <motion.div
                    layoutId="project-active-filter"
                    className="absolute inset-0 rounded-lg bg-white dark:bg-gradient-to-r dark:from-violet-600 dark:to-indigo-700 border border-slate-200 dark:border-transparent shadow-sm dark:shadow-[0_0_15px_rgba(124,58,237,0.4)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors ${
                    filter === category
                      ? "text-slate-950 dark:text-white font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {category}
                </span>
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:block">
            Showing {filteredProjects.length} of {projects.length} systems
          </div>
        </div>
      </section>

      {filteredProjects.map((p) => (
        <article key={p.id} id={p.id} className={"project-section " + p.id}>
          <div className="feature-head">
            <div>
              <small>{p.period}</small>
              <h2>{p.title}</h2>
              <p>{p.subtitle}</p>
            </div>
            <ProjectActions project={p} architecture={false} />
          </div>
          <p>{p.summary}</p>
          <Architecture project={p} />
          <div className="outcomes">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <span>{m.label}</span>
                <strong>{m.value}</strong>
                <small>{m.detail}</small>
              </div>
            ))}
          </div>
          <details>
            <summary>Engineering highlights</summary>
            <ul>
              {p.architectureDetails.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            {p.id === "safeEar" && (
              <div className="designs">
                <figure>
                  <figcaption>SafeEar dashboard design</figcaption>
                  <img
                    loading="lazy"
                    alt="SafeEar dashboard mockup"
                    src="/dashboard_home_compact_updated.png"
                  />
                </figure>
                <figure>
                  <figcaption>Alerts feed design</figcaption>
                  <img loading="lazy" alt="SafeEar alerts mockup" src="/alerts_feed.png" />
                </figure>
              </div>
            )}
          </details>
          <div className="techline">{p.tags.join("  /  ")}</div>
        </article>
      ))}
      <Link className="action" to="/contact">
        Get in Touch
      </Link>
    </div>
  );
}
