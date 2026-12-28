import { useState, useRef } from "react";
import { useInView } from "motion/react";
import {
  FileCode2,
  Workflow,
  Search,
  Sparkles,
  Link2,
  Mic,
  AudioLines,
  Fingerprint,
  Bell,
  File,
  Scissors,
  Database,
  BookOpen,
  User,
  Text,
  ListChecks,
  Files,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "../projects";

const stages: Record<string, [LucideIcon, string][]> = {
  codeAtlas: [
    [FileCode2, "Read Python source files from the selected GitHub commit."],
    [Workflow, "Parse syntax trees and use NetworkX to map calls between functions."],
    [Search, "Combine BM25 matches with MiniLM vector similarity in pgvector."],
    [Sparkles, "Pass relevant source to Gemini along with the question."],
    [Link2, "Link each citation to exact lines in the analyzed commit."],
  ],
  safeEar: [
    [Mic, "Capture audio on the mobile device."],
    [AudioLines, "Silero VAD detects segments that contain speech."],
    [ListChecks, "YAMNet classifies sounds in the audio."],
    [
      Fingerprint,
      "Compare speaker embeddings using two cosine similarity scores to detect unfamiliar voices.",
    ],
    [
      Bell,
      "FastAPI, Redis and Firebase Cloud Messaging deliver alerts and GPS updates in under two seconds.",
    ],
  ],
  studyBuddy: [
    [File, "Accept notes with JWT authentication and document ownership checks."],
    [Scissors, "Split the text into passages that can be retrieved individually."],
    [Database, "Store embeddings in PostgreSQL with pgvector."],
    [Search, "Retrieve relevant passages to ground Gemini’s answers in the notes."],
    [BookOpen, "Present study materials and save chat history for later."],
  ],
  sensAI: [
    [User, "Start from the user’s background, skills and target role."],
    [Text, "Build structured prompts in Next.js API routes."],
    [Sparkles, "Generate tailored career guidance with Gemini."],
    [Workflow, "Use Inngest to coordinate background processing."],
    [Files, "Present tailored resumes, cover letters and interview exercises."],
  ],
};

export function Architecture({ project: p }: { project: Project }) {
  const [active, set] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const flow = stages[p.id];
  const connector =
    p.id === "safeEar"
      ? "M0 5H22L34 2L46 8L57 1L69 5H100"
      : p.id === "studyBuddy"
        ? "M0 5Q25 0 50 5T100 5"
        : p.id === "sensAI"
          ? "M0 5H35V2H65V5H100"
          : "M0 5H100";
  return (
    <div ref={ref} className={"architecture " + (visible ? "is-visible" : "")}>
      <h3>Pipeline &amp; Data Flow</h3>
      <div className="flow">
        {p.diagram.steps.map((label, i) => {
          const Icon = flow[i][0];
          return (
            <div className={Math.abs(i - active) <= 1 ? "adjacent" : ""} key={label}>
              <button
                onClick={() => set(i)}
                onFocus={() => set(i)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") set(i);
                }}
                aria-pressed={active === i}
              >
                <Icon size={22} />
                {label}
              </button>
              {i < flow.length - 1 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  className={active === i || active === i + 1 ? "connected" : ""}
                >
                  <path d={connector} />
                  <path className="pulse" pathLength={100} d={connector} />
                </svg>
              )}
            </div>
          );
        })}
      </div>
      <p aria-live="polite">
        <strong>{p.diagram.steps[active]} · </strong>
        {flow[active][1]}
      </p>
    </div>
  );
}
