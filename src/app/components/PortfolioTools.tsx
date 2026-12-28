import { useState, type PointerEvent } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

export const email = "dhingrabhagya@gmail.com";
export const leetcode = "https://leetcode.com/u/bhagya_0705/";
export const social = [
  { name: "GitHub", url: "https://github.com/bhagya0705", Icon: Github },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/bhagya-dhingra-27b899204/", Icon: Linkedin },
  { name: "LeetCode", url: leetcode, Icon: SiLeetcode },
  { name: "Email", url: "mailto:" + email, Icon: Mail },
];

export function Socials() {
  return (
    <div className="socials">
      {social.map(({ name, url, Icon }) => (
        <a key={name} aria-label={name} title={name} href={url} target="_blank" rel="noreferrer">
          <Icon size={19} />
        </a>
      ))}
    </div>
  );
}

export function CopyEmail() {
  const [message, setMessage] = useState("");
  return (
    <button
      className="copy-email"
      aria-label="Copy email address"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setMessage("Copied");
        } catch {
          setMessage("Select the address to copy");
        }
        setTimeout(() => setMessage(""), 2500);
      }}
    >
      {message === "Copied" ? <Check /> : <Copy />}
      <span role="status">{message}</span>
    </button>
  );
}

// Limit the effect to the hovered element. Pointer movement never updates React state.
export const follow = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--px", String((e.clientX - rect.left) / rect.width - 0.5));
    el.style.setProperty("--py", String((e.clientY - rect.top) / rect.height - 0.5));
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.removeProperty("--px");
    e.currentTarget.style.removeProperty("--py");
  },
};
