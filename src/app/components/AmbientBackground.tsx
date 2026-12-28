import { useTheme } from "../context/ThemeContext";

export function AmbientBackground() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        backgroundImage: isDark
          ? `radial-gradient(ellipse 620px 580px at 18% 25%, #7c3aed20, transparent),
             radial-gradient(ellipse 600px 560px at 88% 70%, #06b6d419, transparent),
             radial-gradient(ellipse 520px 400px at 50% 95%, #ec489911, transparent)`
          : `radial-gradient(ellipse 620px 580px at 18% 25%, #a78bfa29, transparent),
             radial-gradient(ellipse 600px 560px at 88% 70%, #38bdf823, transparent),
             radial-gradient(ellipse 520px 400px at 50% 95%, #f472b619, transparent)`,
      }}
    >
      {/* Luxury Radial Noise & Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.16] dark:opacity-[0.16] transition-opacity duration-500"
        style={{
          backgroundImage: isDark
            ? `
              linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
            `
            : `
              linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)
            `,
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)",
        }}
      />

      {/* Top subtle vignette & sheen */}
      <div
        className={`absolute top-0 inset-x-0 h-44 pointer-events-none transition-colors duration-500 ${
          isDark
            ? "bg-gradient-to-b from-[#03040B] via-[#03040B]/70 to-transparent"
            : "bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC]/70 to-transparent"
        }`}
      />
      <div
        className={`absolute bottom-0 inset-x-0 h-44 pointer-events-none transition-colors duration-500 ${
          isDark
            ? "bg-gradient-to-t from-[#03040B] via-[#03040B]/70 to-transparent"
            : "bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/70 to-transparent"
        }`}
      />
    </div>
  );
}
