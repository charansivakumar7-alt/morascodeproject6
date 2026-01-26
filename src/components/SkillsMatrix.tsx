import React, { useState } from "react";
import { motion, useInView } from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import { Code2, Palette, Cake, Origami } from "lucide-react";

// Import software logos
import reactLogo from "figma:asset/4f2a5ec7ddeb27c8b0447555b5c561760cb8377f.png";
import htmlLogo from "figma:asset/2500e583e07d8a90a6b1adfcefa7d8074d14d4de.png";
import rLogo from "figma:asset/fc4f5fbe420276d82df4133c4ff9f96f8b5eaf3d.png";
import vscodeLogo from "figma:asset/e40256518a4681de02b42b311bba3b7b38f5a767.png";
import photoshopLogo from "figma:asset/d6761aca630d117e593daeb2448f3ba3585e08ca.png";
import figmaLogo from "figma:asset/22499ca671cb110699d14abc5bd608f2fef69dce.png";
import javaLogo from "figma:asset/f678fe5300e6edfff005702c389ec3e1a7ab49f9.png";
import githubLogo from "figma:asset/0903c68467e9c8bd2a3bab7c91fdd6c1d218efd2.png";
import pythonLogo from "figma:asset/ef4f7fbd80a98bc31a610ed90e3caff728d691e2.png";

interface Skill {
  name: string;
  icon?: React.ReactNode;
  logo?: string;
  level: number;
  color: string;
}

interface LiquidObject {
  id: string;
  hobby: string;
  icon: React.ReactNode;
  emoji: string;
}

interface SkillProgressProps {
  skill: Skill;
  index: number;
  isInView: boolean;
}

export const SkillsMatrix: React.FC = () => {
  const { isQuietMode } = useQuietMode();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const headingRef = React.useRef(null);
  const isHeadingInView = useInView(headingRef, {
    once: true,
    amount: 0.8,
  });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredHobby, setHoveredHobby] = useState<
    string | null
  >(null);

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

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (isQuietMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / 20,
      y: (e.clientY - rect.top - rect.height / 2) / 20,
    });
  };

  const softwareSkills: Skill[] = [
    {
      name: "Figma",
      logo: figmaLogo,
      level: 95,
      color: "var(--cool-blue)",
    },
    {
      name: "React",
      logo: reactLogo,
      level: 90,
      color: "var(--cool-blue)",
    },
    {
      name: "HTML/CSS",
      logo: htmlLogo,
      level: 92,
      color: "var(--cool-blue)",
    },
    {
      name: "VS Code",
      logo: vscodeLogo,
      level: 88,
      color: "var(--cool-blue)",
    },
    {
      name: "Photoshop",
      logo: photoshopLogo,
      level: 85,
      color: "var(--cool-blue)",
    },
    {
      name: "Python",
      logo: pythonLogo,
      level: 80,
      color: "var(--cool-blue)",
    },
    {
      name: "Java",
      logo: javaLogo,
      level: 75,
      color: "var(--cool-blue)",
    },
    {
      name: "GitHub",
      logo: githubLogo,
      level: 87,
      color: "var(--cool-blue)",
    },
  ];

  const liquidObjects: LiquidObject[] = [
    {
      id: "origami",
      hobby: "Origami",
      icon: <Origami className="w-6 h-6" />,
      emoji: "🦢",
    },
    {
      id: "painting",
      hobby: "Painting",
      icon: <Palette className="w-6 h-6" />,
      emoji: "🎨",
    },
    {
      id: "baking",
      hobby: "Baking",
      icon: <Cake className="w-6 h-6" />,
      emoji: "🧁",
    },
  ];

  return (
    <section
      ref={ref}
      id="skills"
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
            Skills Matrix
          </h2>
          <p
            className="text-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            Where technology meets craft
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Software & Dev */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 flex items-center gap-3">
              <Code2
                className="w-6 h-6"
                style={{ color: "var(--cool-blue)" }}
              />
              TECH SKILLS
            </h3>
            <div className="space-y-4">
              {softwareSkills.map((skill, index) => (
                <SkillProgressBar
                  key={skill.name}
                  skill={skill}
                  index={index}
                  isInView={isInView}
                />
              ))}
            </div>
          </motion.div>

          {/* Right: Creative Hobbies with Liquid Chrome 3D */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 flex items-center gap-3">
              <Palette
                className="w-6 h-6"
                style={{ color: "var(--mocha-light)" }}
              />
              Creative Hobbies
            </h3>
            <div className="space-y-10">
              {liquidObjects.map((obj, index) => (
                <motion.div
                  key={obj.id}
                  className="glass rounded-3xl p-10 relative overflow-hidden gpu-accelerate"
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : {}
                  }
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                  onMouseEnter={() => setHoveredHobby(obj.id)}
                  onMouseLeave={() => setHoveredHobby(null)}
                  onMouseMove={handleMouseMove}
                  whileHover={
                    !isQuietMode
                      ? {
                          y: -10,
                          scale: 1.03,
                          boxShadow:
                            "0 25px 60px rgba(164, 120, 100, 0.45)",
                        }
                      : {}
                  }
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: 1200,
                  }}
                >
                  {/* Animated Gradient Orb (IMAGE REPLACEMENT) */}
                  <motion.div
                    className="absolute top-1/2 right-10 -translate-y-1/2 
                   w-32 h-32 rounded-full blur-sm"
                    animate={
                      hoveredHobby === obj.id && !isQuietMode
                        ? {
                            rotateX: mousePos.y,
                            rotateY: mousePos.x,
                            scale: 1.2,
                          }
                        : {
                            rotateX: 0,
                            rotateY: 0,
                            scale: 1,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 120,
                      damping: 14,
                    }}
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, var(--cool-blue), var(--electric-cyan), var(--mocha-mousse))",
                      transform: "translateZ(70px)",
                    }}
                  />

                  {/* Floating Emoji */}
                  <motion.div
                    className="absolute top-1/2 right-10 -translate-y-1/2 
                   w-32 h-32 flex items-center justify-center 
                   text-6xl"
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {obj.emoji}
                  </motion.div>

                  {/* Shine Overlay */}
                  <motion.div
                    className="absolute inset-0 opacity-20"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      background:
                        "linear-gradient(120deg, transparent, rgba(255,255,255,0.4), transparent)",
                    }}
                  />

                  {/* Content */}
                  <div className="flex items-center gap-6 relative z-10">
                    <motion.div
                      className="glass rounded-xl p-4 text-2xl"
                      style={{ color: "var(--mocha-light)" }}
                      animate={
                        hoveredHobby === obj.id && !isQuietMode
                          ? {
                              rotate: [0, -8, 8, 0],
                              scale: [1, 1.1, 1],
                            }
                          : {}
                      }
                      transition={{ duration: 0.6 }}
                    >
                      {obj.icon}
                    </motion.div>

                    <div>
                      <motion.h4
                        className="text-2xl font-semibold"
                        animate={
                          hoveredHobby === obj.id &&
                          !isQuietMode
                            ? { letterSpacing: "0.15em" }
                            : {}
                        }
                        transition={{ duration: 0.4 }}
                      >
                        {obj.hobby}
                      </motion.h4>

                      <motion.p
                        className="text-sm mt-1"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                        animate={
                          hoveredHobby === obj.id &&
                          !isQuietMode
                            ? { opacity: [0.6, 1, 0.6] }
                            : {}
                        }
                        transition={{ duration: 1 }}
                      >
                        Creative energy meets digital expression
                      </motion.p>
                    </div>
                  </div>

                  {/* Glow Ring */}
                  <motion.div
                    className="absolute -inset-1 rounded-3xl -z-10 blur-xl"
                    animate={{
                      opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    style={{
                      background:
                        "linear-gradient(135deg, var(--cool-blue), var(--electric-cyan))",
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SkillProgressBar: React.FC<SkillProgressProps> = ({
  skill,
  index,
  isInView,
}) => {
  const { isQuietMode } = useQuietMode();
  const progressRef = React.useRef(null);
  const isProgressInView = useInView(progressRef, {
    once: true,
  });

  return (
    <motion.div
      ref={progressRef}
      className="space-y-2"
      initial={{ opacity: 0, x: -100 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.3 + index * 0.08,
        ease: [0.25, 0.4, 0.25, 1],
      }}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <motion.div
            className="glass rounded-lg p-2"
            style={{ color: skill.color }}
            whileHover={
              !isQuietMode ? { scale: 1.1, rotate: 5 } : {}
            }
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
          >
            {skill.icon || (
              <img
                src={skill.logo}
                alt={skill.name}
                className="w-5 h-5"
              />
            )}
          </motion.div>
          <span className="text-sm font-medium">
            {skill.name}
          </span>
        </div>
        <motion.span
          className="text-sm font-semibold"
          style={{ color: skill.color }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={
            isProgressInView ? { opacity: 1, scale: 1 } : {}
          }
          transition={{
            delay: 0.5 + index * 0.08,
            type: "spring",
            stiffness: 200,
          }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="h-2 bg-black/30 rounded-full overflow-hidden relative">
        <motion.div
          className="h-full rounded-full relative"
          style={{ background: skill.color }}
          initial={{ width: 0, x: -10 }}
          animate={
            isProgressInView
              ? { width: `${skill.level}%`, x: 0 }
              : {}
          }
          transition={{
            width: {
              duration: isQuietMode ? 0 : 1.2,
              delay: 0.2 + index * 0.08,
              ease: [0.34, 1.56, 0.64, 1],
            },
            x: {
              duration: isQuietMode ? 0 : 0.8,
              delay: 0.2 + index * 0.08,
              ease: "easeOut",
            },
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 opacity-40"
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
              delay: 1 + index * 0.08,
            }}
          />

          {/* Pulse effect on fill */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "rgba(255, 255, 255, 0.2)",
            }}
            initial={{ opacity: 0 }}
            animate={
              isProgressInView
                ? {
                    opacity: [0, 0.5, 0],
                  }
                : {}
            }
            transition={{
              duration: 0.8,
              delay: 0.6 + index * 0.08,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};