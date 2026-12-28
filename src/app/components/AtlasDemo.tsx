import { useState, useRef } from "react";
import { useInView } from "motion/react";
import { ArrowRight, GitBranch, FolderOpen, FileCode2, Sparkles, Braces } from "lucide-react";

// A self-contained example. Citation text and line ranges come from the same source.
const functions = [
  {
    name: "checkout",
    file: "api",
    x: 16,
    y: 50,
    info: "Starts an order and charges the final amount.",
    code: ["def checkout(cart):", "    amount = total(cart)", "    return charge(amount)"],
  },
  {
    name: "total",
    file: "pricing",
    x: 50,
    y: 23,
    info: "Applies a discount before calculating tax.",
    code: ["def total(cart):", "    net = discount(sum(cart))", "    return net + tax(net)"],
  },
  {
    name: "charge",
    file: "payments",
    x: 50,
    y: 77,
    info: "Converts the final amount to cents.",
    code: ["def charge(amount):", "    return round(amount * 100)"],
  },
  {
    name: "discount",
    file: "offers",
    x: 84,
    y: 23,
    info: "Takes 10% off subtotals of 100 or more.",
    code: ["def discount(amount):", "    return amount * 0.9 if amount >= 100 else amount"],
  },
  {
    name: "tax",
    file: "taxes",
    x: 84,
    y: 77,
    info: "Computes tax on the discounted subtotal.",
    code: ["def tax(net):", "    return net * 0.05"],
  },
];
const calls = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
];
const examples = [
  {
    question: "Where is a discount applied?",
    refs: [1, 3],
    answer: "total() calls discount() before tax. Orders of 100 or more get 10% off.",
  },
  {
    question: "What changes if I edit tax()?",
    refs: [4, 1, 0],
    answer: "total() adds tax to the discounted amount. checkout() passes that total to charge().",
  },
  {
    question: "Where is payment converted to cents?",
    refs: [0, 2],
    answer: "checkout() sends the total to charge(), which multiplies it by 100 and rounds to whole cents.",
  },
];

export default function AtlasDemo() {
  const [selected, select] = useState(1);
  const [query, setQuery] = useState(0);
  const [result, setResult] = useState(0);
  const [run, setRun] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const current = functions[selected];
  const example = examples[result];
  function node(i: number) {
    return { onClick: () => select(i), onFocus: () => select(i), "aria-pressed": selected === i };
  }
  return (
    <div ref={ref} className={"atlas " + (visible ? "is-visible" : "")}>
      <div className="tool-bar">
        <span className="dots" />
        <GitBranch size={15} /> checkout-api / main <small>Interactive example</small>
      </div>
      <div className="atlas-body">
        <div className="repo">
          <b>
            <FolderOpen size={15} /> src
          </b>
          {functions.map(({ file }, i) => (
            <button key={file} {...node(i)}>
              <FileCode2 size={14} />
              {file}.py
            </button>
          ))}
        </div>
        <div className="graph-area">
          <div className="graph" key={run}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {calls.map(([from, to]) => {
                const a = functions[from],
                  b = functions[to];
                const mid = (a.x + b.x) / 2;
                const d = `M${a.x} ${a.y} C${mid} ${a.y},${mid} ${b.y},${b.x} ${b.y}`;
                return (
                  <g
                    key={to}
                    className={
                      [from, to].includes(selected) ||
                      (example.refs.includes(from) && example.refs.includes(to))
                        ? "connected"
                        : ""
                    }
                  >
                    <path d={d} />
                    <path className="pulse" pathLength={100} d={d} />
                  </g>
                );
              })}
            </svg>
            {functions.map(({ name, x, y }, i) => (
              <button
                key={name}
                {...node(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") select(i);
                }}
                className={example.refs.includes(i) ? "cited" : ""}
                style={{ left: x + "%", top: y + "%" }}
              >
                <Braces size={14} />
                {name}
              </button>
            ))}
          </div>
          <div className="snippet" aria-live="polite">
            <strong>{current.file}.py</strong> {current.info}
            <pre>
              {current.code.map((line, i) => (
                <code key={i}>
                  <span>{i + 1}</span>
                  {line}
                </code>
              ))}
            </pre>
          </div>
        </div>
        <div className="ask">
          <b>
            <Sparkles size={16} /> Ask CodeAtlas
          </b>
          <label htmlFor="sample-query">Choose a sample question</label>
          <select id="sample-query" value={query} onChange={(e) => setQuery(Number(e.target.value))}>
            {examples.map((item, i) => (
              <option key={i} value={i}>
                {item.question}
              </option>
            ))}
          </select>
          <button
            className="run"
            onClick={() => {
              setResult(query);
              select(examples[query].refs[0]);
              setRun(run + 1);
            }}
          >
            Trace calls <ArrowRight size={15} />
          </button>
          <div key={run} className="answer" aria-live="polite">
            <div>Python AST → Hybrid search → Gemini</div>
            <p>{example.answer}</p>
            {example.refs.map((i) => (
              <button
                key={i}
                {...node(i)}
                onClick={() => {
                  select(i);
                  ref.current?.querySelector(".snippet")?.scrollIntoView({ block: "nearest" });
                }}
              >
                {functions[i].file}.py:1–{functions[i].code.length}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
