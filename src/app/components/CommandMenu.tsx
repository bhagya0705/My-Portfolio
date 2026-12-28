import * as Dialog from "@radix-ui/react-dialog";
import { useRef } from "react";
import { Command } from "cmdk";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { projects } from "../projects";
import { email, social } from "./PortfolioTools";

const destinations = [
  ["Home", "/"],
  ["Selected Projects", "/projects"],
  ["About Me", "/about"],
  ["Contact form", "/contact"],
  ["Achievement Statistics", "/#stats"],
  ["Featured Work · CodeAtlas", "/#work"],
  ["Other projects", "/#featured"],
  ["Experience & Leadership", "/#experience"],
  ["Technical Expertise · Skills", "/#skills"],
  ["Competitive Programming", "/#competitive"],
  ["Get in Touch", "/#contact"],
  ["Education", "/about#education"],
];

export default function CommandMenu({
  open,
  setOpen,
  setNotice,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
  setNotice: (message: string) => void;
}) {
  const previous = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();
  const terminal = useLocation().pathname === "/terminal";
  const { toggleTheme, theme } = useTheme();
  function action(label: string, run: () => void, external = false) {
    return (
      <Command.Item
        key={label}
        value={label}
        onSelect={() => {
          setOpen(false);
          run();
        }}
      >
        {label}
        {external ? <ArrowUpRight size={15} /> : <CornerDownLeft size={15} />}
      </Command.Item>
    );
  }
  const link = (label: string, url: string) =>
    action(label, () => window.open(url, "_blank", "noopener,noreferrer"), true);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="palette-back" />
        <Dialog.Content
          className="palette-shell"
          aria-describedby={undefined}
          onOpenAutoFocus={() => {
            previous.current = document.activeElement as HTMLElement;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const target = previous.current;
            if (target?.isConnected && target !== document.body) target.focus({ preventScroll: true });
            else if (document.activeElement === document.body)
              document.querySelector<HTMLElement>(".shortcut")?.focus({ preventScroll: true });
          }}
        >
          <Dialog.Title className="sr-only">Portfolio commands</Dialog.Title>
          <Command label="Portfolio commands">
            <div className="search-row">
              <Search size={20} />
              <Command.Input placeholder="Search pages, projects, actions…" />
              <button aria-label="Close palette" onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <Command.List>
              <Command.Empty>No matches. Try “resume” or “projects”.</Command.Empty>
              <Command.Group heading="Navigate">
                {destinations.map(([title, path]) => action(title, () => navigate(path)))}
              </Command.Group>
              <Command.Group heading="Actions">
                {action(terminal ? "Switch to Portfolio" : "Switch to Terminal", () =>
                  navigate(terminal ? "/" : "/terminal"),
                )}
                {action("Toggle theme · " + (theme === "dark" ? "Light" : "Dark") + " mode", toggleTheme)}
                {action("Download resume", () => {
                  const a = document.createElement("a");
                  a.href = "/Bhagya_Resume.pdf";
                  a.download = "Bhagya_Dhingra_Resume.pdf";
                  a.click();
                })}
                {action("Copy email address", async () => {
                  try {
                    await navigator.clipboard.writeText(email);
                    setNotice("Email copied");
                  } catch {
                    setNotice(email);
                  }
                })}
              </Command.Group>
              <Command.Group heading="Projects">
                {projects.map((p) => (
                  <div key={p.id}>
                    {action(p.title + " architecture", () => navigate("/projects#" + p.id))}
                    {p.liveUrl && link(p.title + " live demo", p.liveUrl)}
                    {link(p.title + " GitHub repository", p.githubUrl)}
                  </div>
                ))}
              </Command.Group>
              <Command.Group heading="Connect">{social.map((s) => link(s.name, s.url))}</Command.Group>
            </Command.List>
            <div className="palette-hint">↑ ↓ Navigate&emsp; ↵ Select&emsp; Esc Close</div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
