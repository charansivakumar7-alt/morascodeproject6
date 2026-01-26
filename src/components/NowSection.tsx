import React, { useState } from "react";
import { motion, useInView } from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import {
  Brain,
  Code,
  Zap,
  GraduationCap,
  Sparkles,
  Box,
  Cpu,
} from "lucide-react";

interface BentoCard {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  content: React.ReactNode;
  className: string;
}

interface SkillProgressData {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}

export const NowSection: React.FC = () => {
  const { isQuietMode } = useQuietMode();
  const [hoveredCard, setHoveredCard] = useState<string | null>(
    null,
  );
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const headingRef = React.useRef(null);
  const isHeadingInView = useInView(headingRef, {
    once: true,
    amount: 0.8,
  });

  // Text reveal variants
  const textRevealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  const learningSkills: SkillProgressData[] = [
    {
      label: "Motion Design",
      value: 75,
      color: "var(--cool-blue)",
      icon: <Sparkles className="w-4 h-4" />,
    },
    {
      label: "3D Design (Spline)",
      value: 60,
      color: "var(--electric-cyan)",
      icon: <Box className="w-4 h-4" />,
    },
    {
      label: "AI Integration",
      value: 80,
      color: "var(--acid-green)",
      icon: <Cpu className="w-4 h-4" />,
    },
  ];

  const cards: BentoCard[] = [
    {
      id: "learning",
      title: "Current Learning",
      subtitle: "Expanding my skillset",
      icon: <Brain className="w-6 h-6" />,
      content: (
        <div className="space-y-4 mt-4">
          {learningSkills.map((skill) => (
            <SkillProgress
              key={skill.label}
              label={skill.label}
              value={skill.value}
              color={skill.color}
              icon={skill.icon}
            />
          ))}
        </div>
      ),
      className: "md:col-span-2 md:row-span-2",
    },
    {
      id: "field",
      title: "Interested Field",
      subtitle: "Where I thrive",
      icon: <Zap className="w-6 h-6" />,
      content: (
        <div className="mt-4 space-y-2">
          <div className="glass px-4 py-2 rounded-lg inline-block">
            <span className="text-sm">AI-Integrated UX</span>
          </div>
          <div className="glass px-4 py-2 rounded-lg inline-block ml-2">
            <span className="text-sm">Spatial Design</span>
          </div>
          <div className="glass px-4 py-2 rounded-lg inline-block">
            <span className="text-sm">Accessibility</span>
          </div>
        </div>
      ),
      className: "md:col-span-1 md:row-span-1",
    },
    {
      id: "status",
      title: "Live Pulse",
      subtitle: "Current status",
      icon: <GraduationCap className="w-6 h-6" />,
      content: (
        <div className="mt-4 flex items-center gap-3">
          <motion.div
            className="w-3 h-3 rounded-full"
            style={{ background: "var(--acid-green)" }}
            animate={
              !isQuietMode
                ? { scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }
                : {}
            }
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span
            className="text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Second Year Student | Open to Opportunities
          </span>
        </div>
      ),
      className: "md:col-span-1 md:row-span-1",
    },
    {
      id: "philosophy",
      title: "Design Philosophy",
      subtitle: "My approach",
      icon: <Code className="w-6 h-6" />,
      content: (
        <p
          className="mt-4 text-sm leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          I believe great design emerges from the "messy middle"
          — where hand-drawn sketches meet high-fidelity
          prototypes. Every pixel has purpose, every interaction
          tells a story.
        </p>
      ),
      className: "md:col-span-2 md:row-span-1",
    },
  ];

  return (
    <section
      ref={ref}
      id="about"
      className="min-h-screen py-32 px-6 gpu-accelerate"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={isHeadingInView ? "visible" : "hidden"}
          variants={textRevealVariants}
          className="mb-12"
        >
          <h2
            className="mb-4"
            style={{
              background:
                "linear-gradient(135deg, var(--mocha-light), var(--cool-blue))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            NOW
          </h2>
          <p
            className="text-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            What I'm focused To improve myself
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className={`glass rounded-3xl p-6 cursor-pointer gpu-accelerate ${card.className}`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              onMouseEnter={() =>
                !isQuietMode && setHoveredCard(card.id)
              }
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={
                !isQuietMode
                  ? {
                      y: -8,
                      scale: 1.02,
                      boxShadow:
                        "0 20px 60px rgba(164, 120, 100, 0.25)",
                    }
                  : {}
              }
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  className="glass rounded-xl p-3"
                  style={{ color: "var(--cool-blue)" }}
                  animate={
                    hoveredCard === card.id && !isQuietMode
                      ? {
                          rotate: [0, -10, 10, 0],
                          scale: [1, 1.1, 1],
                        }
                      : {}
                  }
                  transition={{ duration: 0.5 }}
                >
                  {card.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl mb-1 text-[24px]">
                    {card.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {card.subtitle}
                  </p>
                </div>
              </div>
              {card.content}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillProgressProps {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}

const SkillProgress: React.FC<SkillProgressProps> = ({
  label,
  value,
  color,
  icon,
}) => {
  const { isQuietMode } = useQuietMode();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <motion.div
            style={{ color }}
            animate={!isQuietMode ? { rotate: [0, 360] } : {}}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {icon}
          </motion.div>
          <span className="text-sm font-medium">{label}</span>
        </div>
        <span
          className="text-sm font-semibold"
          style={{ color }}
        >
          {value}%
        </span>
      </div>
      <div className="h-2 bg-black/30 rounded-full overflow-hidden relative">
        <motion.div
          className="h-full rounded-full relative"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : {}}
          transition={{
            duration: isQuietMode ? 0 : 1,
            delay: 0.2,
            ease: "easeOut",
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "linear-gradient(90deg, transparent, white, transparent)",
            }}
            animate={
              !isQuietMode ? { x: ["-100%", "200%"] } : {}
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              delay: 1,
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};