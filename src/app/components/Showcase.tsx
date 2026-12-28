import { lazy, Suspense, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useInView, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Github,
  Network,
  ShieldCheck,
  AudioLines,
  Bell,
  BookOpen,
  FileText,
  Layers,
} from "lucide-react";
import { projects, type Project } from "../projects";
import { follow } from "./PortfolioTools";

const AtlasDemo = lazy(() => import("./AtlasDemo"));

function Study() {
  return (
    <div className="study" aria-hidden="true">
      <div>
        <BookOpen /> Study Buddy
      </div>
      <div className="study-body">
        <aside>
          My library
          <span>
            <FileText /> Graphs.pdf
          </span>
          <span>Week 03</span>
          <span>Algorithms</span>
        </aside>
        <div>
          <b>Graph traversal</b>
          <small>
            Summary&emsp; <strong>Flashcards</strong>&emsp; Quiz
          </small>
          <div className="flash">
            <Layers />
            Which structure does BFS use?<strong>A first-in, first-out queue.</strong>
          </div>
          <small>←&emsp;&emsp; 03 / 12&emsp;&emsp; →</small>
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="phone" aria-hidden="true">
      <b>
        <ShieldCheck />
        SafeEar
      </b>
      <div className="map-art">
        <span>●</span>
      </div>
      <b>
        <AudioLines /> Listening
      </b>
      <div className="sound">
        {Array.from({ length: 34 }, (_, i) => (
          <i key={i} style={{ height: 15 + ((i * i * 17) % 85) + "%" }} />
        ))}
      </div>
      <div className="alarm">
        <Bell size={15} /> Unfamiliar voice detected
      </div>
    </div>
  );
}

export function Preview({ project: p }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);

  const visible = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const media = matchMedia("(hover: hover) and (min-width: 768px)");
    const check = () => setDesktop(media.matches);
    check();
    media.addEventListener("change", check);
    return () => media.removeEventListener("change", check);
  }, []);
  const phone = p.id === "safeEar";
  const asset = p.preview;
  return (
    <figure className={"preview " + p.id} ref={ref} {...follow}>
      <div className={phone ? "device" : "browser"}>
        {!phone && (
          <div className="tool-bar">
            <span className="dots" />
            {p.title}
          </div>
        )}
        {asset?.video && visible && desktop && !reduced ? (
          <video
            muted
            playsInline
            loop
            autoPlay
            poster={asset.image}
            src={asset.video}
            aria-label={asset.alt}
          />
        ) : asset?.image ? (
          <img
            loading="lazy"
            decoding="async"
            src={asset.image}
            width={asset.width}
            height={asset.height}
            alt={asset.alt}
          />
        ) : phone ? (
          <Phone />
        ) : (
          <Study />
        )}
      </div>
      <figcaption>{asset?.alt ?? "Illustrative preview"}</figcaption>
    </figure>
  );
}

export function ProjectActions({
  project: p,
  architecture = true,
}: {
  project: Project;
  architecture?: boolean;
}) {
  return (
    <div className="actions project-actions">
      {p.liveUrl && (
        <a className="action primary" href={p.liveUrl} target="_blank" rel="noreferrer">
          Live Demo <ArrowUpRight />
        </a>
      )}
      <a className="action" href={p.githubUrl} target="_blank" rel="noreferrer">
        <Github /> GitHub
      </a>
      {architecture && (
        <Link className="architecture-link" to={"/projects#" + p.id}>
          <Network />
          {p.id === "codeAtlas" ? "Explore" : "View"} Architecture
        </Link>
      )}
    </div>
  );
}

export function Featured() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const [atlas, ...others] = projects;
  return (
    <>
      <section className="section flagship" id="work" ref={ref}>
        <div className="eyebrow">Featured Work</div>
        <div className="feature-head">
          <div>
            <h2>CodeAtlas</h2>
            <p>
              Trace a change through a Python repository. Explore the call graph, ask a question and follow
              the answer back to the source.
            </p>
          </div>
          <ProjectActions project={atlas} />
        </div>
        <Suspense fallback={<div className="atlas-placeholder" />}>
          {near ? <AtlasDemo /> : <div className="atlas-placeholder" />}
        </Suspense>
        <div className="techline">{atlas.tags.join("  ·  ")}</div>
      </section>
      <section id="featured" aria-label="Other featured projects">
        {others.map((p) => (
          <article key={p.id} className="work-row">
            <Preview project={p} />
            <div>
              <h2>{p.title}</h2>
              <p>
                {p.id === "sensAI"
                  ? "Build a resume, tailor a cover letter and practice interview questions for a specific role."
                  : p.summary}
              </p>
              {p.id === "safeEar" && (
                <p>
                  GPS alerts arrive in under two seconds, with audio inference under 500 ms on mobile CPUs.
                </p>
              )}
              <div className="techline">{p.tags.slice(0, 6).join("  ·  ")}</div>
              <ProjectActions project={p} />
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
