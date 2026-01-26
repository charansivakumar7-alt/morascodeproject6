import React, { useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import { Moon, Sun } from "lucide-react";

export const Header: React.FC = () => {
  const { isQuietMode, toggleQuietMode } = useQuietMode();
  const [hoveredLetter, setHoveredLetter] = useState<
    number | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const letters = ["C", "H", "A", "R", "A", "N"];

  const navItems = [
    { label: "MY EDUCATION", id: "education" },
    { label: "SKILL MATRIX", id: "skills" },
    { label: "NOW", id: "now" },
    { label: "MY PROJECT", id: "projects" },
    { label: "EXPERIENCE", id: "experience" },
    { label: "GET IN TOUCH", id: "contact" },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 gpu-accelerate"
    >
      <motion.div
        className="glass rounded-2xl px-6 max-w-7xl mx-auto flex items-center justify-between"
        animate={{
          paddingTop: isScrolled ? "12px" : "16px",
          paddingBottom: isScrolled ? "12px" : "16px",
          boxShadow: isScrolled
            ? "0 10px 40px rgba(0, 0, 0, 0.3)"
            : "0 0 0 rgba(0, 0, 0, 0)",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-1 cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              className="text-2xl font-bold"
              style={{
                background:
                  "linear-gradient(135deg, var(--mocha-light), var(--cool-blue))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              onMouseEnter={() =>
                !isQuietMode && setHoveredLetter(index)
              }
              onMouseLeave={() => setHoveredLetter(null)}
              animate={{
                scaleY:
                  hoveredLetter === index && !isQuietMode
                    ? 1.3
                    : 1,
                scaleX:
                  hoveredLetter === index && !isQuietMode
                    ? 0.9
                    : 1,
                y:
                  hoveredLetter === index && !isQuietMode
                    ? -4
                    : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 15,
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className="text-sm relative cursor-pointer bg-transparent border-none"
              style={{ color: "var(--text-secondary)" }}
              whileHover={
                !isQuietMode
                  ? { y: -2, color: "var(--cool-blue)" }
                  : {}
              }
              transition={{ duration: 0.2 }}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        {/* Quiet Mode */}
        <motion.button
          onClick={toggleQuietMode}
          className="glass rounded-full p-3 cursor-pointer hover:border-[var(--cool-blue)] transition-colors"
          whileHover={!isQuietMode ? { scale: 1.05 } : {}}
          whileTap={!isQuietMode ? { scale: 0.95 } : {}}
          aria-label={
            isQuietMode
              ? "Disable Quiet Mode"
              : "Enable Quiet Mode"
          }
        >
          {isQuietMode ? (
            <Sun
              className="w-5 h-5"
              style={{ color: "var(--mocha-light)" }}
            />
          ) : (
            <Moon
              className="w-5 h-5"
              style={{ color: "var(--cool-blue)" }}
            />
          )}
        </motion.button>
      </motion.div>
    </motion.header>
  );
};