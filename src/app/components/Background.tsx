import { useRef, type ElementType } from "react";
import { motion, useScroll, useReducedMotion } from "motion/react";
import { Binary, Brain, Code2, Database, Network, Workflow, Coffee } from "lucide-react";
import {
  SiSuzuki,
  SiAcm,
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiPostgresql,
  SiRedis,
  SiMongodb,
  SiMysql,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiFirebase,
  SiPrisma,
  SiDocker,
  SiSqlalchemy,
} from "react-icons/si";

const skills: Record<string, [string, ElementType][]> = {
  Languages: [
    ["C / C++", SiCplusplus],
    ["Python", SiPython],
    ["Java", Coffee],
    ["JavaScript", SiJavascript],
    ["TypeScript", SiTypescript],
    ["SQL", Database],
    ["Kotlin", Code2],
  ],
  Frontend: [
    ["React", SiReact],
    ["Next.js", SiNextdotjs],
    ["Tailwind CSS", SiTailwindcss],
    ["React Flow", Workflow],
    ["Shadcn UI", Code2],
    ["HTML5 / CSS3", Code2],
  ],
  Backend: [
    ["FastAPI", SiFastapi],
    ["Node.js", SiNodedotjs],
    ["Express", SiExpress],
    ["REST APIs", Network],
    ["JWT", Binary],
    ["Inngest", Workflow],
    ["SQLAlchemy", SiSqlalchemy],
    ["Prisma", SiPrisma],
  ],
  Databases: [
    ["PostgreSQL / Neon", SiPostgresql],
    ["Redis", SiRedis],
    ["MongoDB", SiMongodb],
    ["MySQL", SiMysql],
    ["pgvector", Database],
  ],
  "AI & search": [
    ["Gemini API", SiGooglegemini],
    ["RAG", Brain],
    ["BM25", Binary],
    ["Semantic search", Network],
    ["Speaker embeddings", Brain],
    ["NetworkX", Network],
  ],
  "Developer tools": [
    ["Git", SiGit],
    ["GitHub", SiGithub],
    ["Firebase Cloud Messaging", SiFirebase],
    ["Docker", SiDocker],
  ],
};

export function Skills() {
  return (
    <section id="skills" className="wrap section">
      <h2>Technical Expertise</h2>
      <div className="skills">
        {Object.entries(skills).map(([name, items]) => (
          <div key={name}>
            <h3>{name}</h3>
            <ul>
              {items.map(([label, Icon]) => (
                <li key={label}>
                  <Icon size={17} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const jobs = [
  {
    company: "Maruti Suzuki India Limited",
    icon: SiSuzuki,
    role: "Application Operations & Sustenance Intern",
    dates: "May – June 2026",
    city: "Gurugram",
    detail:
      "I reviewed historical IT service tickets to find recurring incidents and bottlenecks. I worked with technical teams to identify ways to improve application support.",
  },
  {
    company: "ACM LNMIIT Student Chapter",
    icon: SiAcm,
    role: "Web Development Lead",
    dates: "Nov 2024 – Present",
    city: "Jaipur",
    detail:
      "I lead React and JavaScript projects, organize development sprints and workshops, and mentor students as they build web applications.",
  },
];

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 52%"] });
  return (
    <section id="experience" className="section">
      <h2>Experience &amp; Leadership</h2>
      <div className="timeline" ref={ref}>
        <motion.div className="track" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        {jobs.map(({ icon: Icon, company, dates, city, role, detail }) => (
          <motion.article
            key={company}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px 80px 0px" }}
          >
            <span>
              <Icon size={23} />
            </span>
            <div>
              <h3>{company}</h3>
              <strong>{role}</strong>
              <p>{detail}</p>
            </div>
            <small>
              {dates} · {city}
            </small>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
