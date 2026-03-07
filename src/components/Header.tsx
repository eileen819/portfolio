import useMounted from "@/hooks/useMounted";
import useSectionScroll from "@/hooks/useSectionScroll";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function Header({ handleMobile }: { handleMobile: () => void }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();
  const { handleHome, handleSectionNav } = useSectionScroll();

  if (!mounted) return null;

  const currentTheme = theme === "system" ? (resolvedTheme ?? "light") : theme;
  const isDark = currentTheme === "dark";

  const navButtonClass =
    "text-sm font-medium text-zinc-700 transition-colors duration-200 hover:text-zinc-500 dark:text-zinc-300 dark:hover:text-zinc-100";

  return (
    <header
      className="
        sticky top-0 z-20 h-16
        border-b border-zinc-200/80 bg-white/80
        backdrop-blur-md transition-colors duration-300
        dark:border-zinc-800/80 dark:bg-zinc-950/80
      "
    >
      <nav className="mx-auto flex h-full max-w-5xl items-center justify-between px-4">
        <button
          type="button"
          onClick={handleHome}
          className="
            text-lg font-semibold tracking-tight text-zinc-900
            transition-colors duration-200 hover:text-zinc-600
            dark:text-zinc-100 dark:hover:text-zinc-300
          "
        >
          Hyeonju Hwang
        </button>

        <div className="hidden items-center gap-6 md:flex">
          <button onClick={handleHome} className={navButtonClass}>
            Home
          </button>
          <button
            onClick={() => handleSectionNav("about")}
            className={navButtonClass}
          >
            About
          </button>
          <button
            onClick={() => handleSectionNav("skills")}
            className={navButtonClass}
          >
            Skills
          </button>
          <button
            onClick={() => handleSectionNav("projects")}
            className={navButtonClass}
          >
            Projects
          </button>
          <button
            onClick={() => handleSectionNav("contact")}
            className={navButtonClass}
          >
            Contact
          </button>

          <button
            type="button"
            aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="
              flex h-9 w-9 items-center justify-center rounded-full
              border border-zinc-200 bg-white text-zinc-700
              transition-colors duration-200 hover:bg-zinc-100
              dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: -20, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 20, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Moon size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: 20, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -20, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Sun size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="
              flex h-9 w-9 items-center justify-center rounded-full
              border border-zinc-200 bg-white text-zinc-700
              transition-colors duration-200 hover:bg-zinc-100
              dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="mobile-moon"
                  initial={{ opacity: 0, rotate: -20, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 20, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Moon size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="mobile-sun"
                  initial={{ opacity: 0, rotate: 20, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -20, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Sun size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={handleMobile}
            aria-label="모바일 메뉴 열기"
            className="
              flex h-9 w-9 items-center justify-center rounded-full
              border border-zinc-200 bg-white text-zinc-700
              transition-colors duration-200 hover:bg-zinc-100
              dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800
            "
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}
