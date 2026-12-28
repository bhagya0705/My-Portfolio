import { lazy, Suspense, useEffect, useState } from "react";
import { Search } from "lucide-react";
const loadCommands = () => import("./CommandMenu");
const CommandMenu = lazy(loadCommands);

export function Palette() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (open) setLoaded(true);
  }, [open]);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!event.repeat && !document.querySelector(".welcome[open]")) setOpen((old) => !old);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <>
      <button
        onPointerEnter={loadCommands}
        onFocus={loadCommands}
        className="shortcut"
        aria-label="Open command palette"
        title="Search commands"
        onClick={() => setOpen(true)}
      >
        <Search size={16} />
        <kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"} K</kbd>
      </button>
      {(open || loaded) && (
        <Suspense fallback={null}>
          <CommandMenu open={open} setOpen={setOpen} setNotice={setNotice} />
        </Suspense>
      )}
      {notice && (
        <div className="notice" role="status">
          {notice}
        </div>
      )}
    </>
  );
}
