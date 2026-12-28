import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Terminal, Sun, Moon, ArrowUp } from "lucide-react";
import { Palette } from "./Palette";
import { Socials } from "./PortfolioTools";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { motion, useScroll, MotionConfig } from "motion/react";
import { Welcome } from "./Welcome";
import { AmbientBackground } from "./AmbientBackground";
import { useTheme } from "../context/ThemeContext";
import { NavbarModeToggle } from "./NavbarModeToggle";

function LocalTime() {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }) + " IST",
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return timeStr ? <div className="text-slate-500 dark:text-slate-400">Local Time: {timeStr}</div> : null;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />;
}

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menu = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    setMobileMenuOpen(false);
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  const navigation = [
    ["Home", "/"],
    ["Projects", "/projects"],
    ["Experience", "/#experience"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];
  const links = navigation.map(([title, path]) => {
    const active = path === (location.hash === "#experience" ? "/#experience" : location.pathname);
    return (
      <Link key={path} to={path} aria-current={active ? "page" : undefined}>
        {active && <motion.span className="nav-mark" layoutId="nav-mark" transition={{ duration: 0.25 }} />}
        {title}
      </Link>
    );
  });
  const isDark = theme === "dark";

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#03040B] text-slate-800 dark:text-slate-100 relative selection:bg-violet-500/30 selection:text-white flex flex-col font-sans transition-colors duration-300">
      <Welcome />
      {CSS.supports("animation-timeline: scroll()") ? (
        <div className="scroll-progress" />
      ) : (
        <ScrollProgress />
      )}

      {/* Global Ambient Canvas Background */}
      <AmbientBackground />

      <MotionConfig reducedMotion="user">
        <header
          className="site-head"
          onKeyDown={(event) => {
            if (
              mobileMenuOpen &&
              event.key === "Escape" &&
              event.currentTarget.contains(event.target as Node)
            ) {
              setMobileMenuOpen(false);
              menu.current?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setMobileMenuOpen(false);
          }}
        >
          <Link to="/" className="identity">
            <Terminal size={19} />
            Bhagya Dhingra
          </Link>
          <nav aria-label="Main" className="wide-nav">
            {links}
          </nav>
          <div className="nav-tools">
            <NavbarModeToggle className="wide-mode" />
            <Palette />
            <button aria-label={isDark ? "Light mode" : "Dark mode"} onClick={toggleTheme}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="menu-trigger"
              aria-expanded={mobileMenuOpen}
              aria-label="Navigation menu"
              ref={menu}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
          {mobileMenuOpen && (
            <nav aria-label="Mobile" className="mobile-nav page-entry">
              {links}
              <a href="/Bhagya_Resume.pdf" download>
                Download Resume
              </a>
              <NavbarModeToggle />
            </nav>
          )}
        </header>
        <main className="main-content relative flex-grow">
          <div key={location.pathname} className="page-entry">
            <Outlet />
          </div>
        </main>
        <footer className="bottom-bar wrap relative z-10">
          <span>&copy; {new Date().getFullYear()} Bhagya Dhingra</span>
          <LocalTime />
          <Socials />
          <button
            onClick={() => {
              window.scrollTo({ top: 0 });
              document.querySelector<HTMLElement>(".identity")?.focus({ preventScroll: true });
            }}
          >
            Back to top <ArrowUp size={16} />
          </button>
        </footer>
      </MotionConfig>
    </div>
  );
}
