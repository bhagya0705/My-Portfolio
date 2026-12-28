import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import "./Welcome.css";

const seenKey = "portfolio-intro-seen";

function shouldPlay() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (new URLSearchParams(window.location.search).get("intro") === "1") return true;
  try {
    return !sessionStorage.getItem(seenKey);
  } catch {
    return true;
  }
}

// Vary the control points across the strands so the ribbon folds over itself.
function Ribbon({ lower = false }: { lower?: boolean }) {
  const id = lower ? "lower-wave" : "upper-wave";
  return (
    <svg aria-hidden="true" className={lower ? "welcome-wave lower" : "welcome-wave"}
      viewBox="0 0 1440 340" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#5031db" />
          <stop offset=".28" stopColor="#9b72ff" />
          <stop offset=".5" stopColor="#e3cfff" />
          <stop offset=".72" stopColor="#748cff" />
          <stop offset=".88" stopColor="#50ecff" />
          <stop offset="1" stopColor="#196aba" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`}>
        {Array.from({ length: 40 }, (_, i) => {
          const t = i / 39;
          return (
            <path key={i} vectorEffect="non-scaling-stroke" strokeWidth=".8"
              opacity={0.2 + 0.45 * (1 - t)}
              d={`M-20 ${110 + t * 215}
                C290 ${385 - t * 390} 455 ${-115 + t * 320} 765 ${90 + t * 55}
                S1190 ${360 - t * 250} 1460 ${36 + t * 185}`} />
          );
        })}
      </g>
    </svg>
  );
}

export function Welcome() {
  const { pathname, hash } = useLocation();
  const [playing, setPlaying] = useState(() => pathname === "/" && !hash && shouldPlay());
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node) {
      setPlaying(false);
      return;
    }
    node.showModal();
    try {
      sessionStorage.setItem(seenKey, "1");
    } catch {
      // Private browsing can disable session storage.
    }
    const finish = () => setPlaying(false);
    const timeout = window.setTimeout(finish, 3200);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", finish);
    return () => {
      window.clearTimeout(timeout);
      media.removeEventListener("change", finish);
      node.close();
    };
  }, [playing, pathname]);

  if (!playing || pathname !== "/") return null;

  return (
    <dialog ref={dialog} className="welcome" aria-labelledby="welcome-heading"
      onCancel={() => setPlaying(false)}
      onAnimationEnd={(event) => {
        if (event.animationName === "welcome-exit") setPlaying(false);
      }}>
      <Ribbon />
      <Ribbon lower />
      <div className="welcome-stars" aria-hidden="true">
        {Array.from({ length: 58 }, (_, i) => (
          <i key={i} style={{ left: `${(37 * i + 7) % 100}%`, top: `${(i * i * 13 + 23 * i + 3) % 101}%` }} />
        ))}
      </div>
      <h1 id="welcome-heading">
        <span className="welcome-kicker">Entering</span>{" "}
        <span className="welcome-word"><strong>Bhagya&rsquo;s</strong></span>{" "}
        <span className="welcome-word"><em>Portfolio</em></span>
      </h1>
      <button type="button" onClick={() => setPlaying(false)}>
        Skip intro <ArrowRight size={16} />
      </button>
    </dialog>
  );
}
