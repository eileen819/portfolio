import useMounted from "@/hooks/useMounted";
import useSectionScroll from "@/hooks/useSectionScroll";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface IMobileMenu {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: IMobileMenu) {
  const mounted = useMounted();
  const { handleHome, handleSectionNav } = useSectionScroll();

  if (!mounted) return null;

  const handleMove = (section?: string) => {
    if (!section) {
      handleHome();
    } else {
      handleSectionNav(section);
    }
    onClose();
  };

  const navButtonClass =
    "w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-zinc-700 transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          onClick={onClose}
          className="fixed inset-0 z-30 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          <motion.aside
            onClick={(e) => e.stopPropagation()}
            className="
              absolute inset-y-0 right-0 flex w-72 flex-col
              border-l border-zinc-200 bg-white/95
              px-4 py-4 shadow-xl backdrop-blur-md
              dark:border-zinc-800 dark:bg-zinc-950/95
            "
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Menu
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="모바일 메뉴 닫기"
                className="
                  flex h-9 w-9 items-center justify-center rounded-full
                  border border-zinc-200 bg-white text-zinc-700
                  transition-colors duration-200 hover:bg-zinc-100
                  dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800
                "
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleMove()}
                className={navButtonClass}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleMove("about")}
                className={navButtonClass}
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleMove("skills")}
                className={navButtonClass}
              >
                Skills
              </button>
              <button
                type="button"
                onClick={() => handleMove("projects")}
                className={navButtonClass}
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => handleMove("contact")}
                className={navButtonClass}
              >
                Contact
              </button>
            </nav>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
