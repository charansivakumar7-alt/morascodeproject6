import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import {
  Briefcase,
  Calendar,
  MapPin,
  Award,
  Code2,
  Zap,
  Target,
} from "lucide-react";

export const ExperienceSection: React.FC = () => {
  const { isQuietMode } = useQuietMode();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const headingRef = useRef(null);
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

  return (
    <section
      ref={ref}
      id="experience"
      className="min-h-screen py-32 px-6 gpu-accelerate"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={isHeadingInView ? "visible" : "hidden"}
          variants={textRevealVariants}
          className="mb-16 text-center"
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-6 glass px-6 py-3 rounded-full"
            whileHover={!isQuietMode ? { scale: 1.05 } : {}}
          >
            <Briefcase
              className="w-6 h-6"
              style={{ color: "var(--cool-blue)" }}
            />
            <span
              className="text-sm font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Professional Journey
            </span>
          </motion.div>

          <motion.h2
            className="mb-6"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              background:
                "linear-gradient(135deg, var(--mocha-light), var(--cool-blue))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              backgroundSize: "200% 200%",
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{
              opacity: 1,
              y: 0,
              backgroundPosition: [
                "0% 50%",
                "100% 50%",
                "0% 50%",
              ],
            }}
            transition={{
              opacity: { duration: 0.8 },
              y: { duration: 0.8, ease: "easeOut" },
              backgroundPosition: {
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            Experience
          </motion.h2>

          <motion.p
            className="text-xl"
            style={{ color: "var(--text-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeadingInView ? { opacity: 1, y: 0 } : {}
            }
            transition={{ delay: 0.3 }}
          >
            Building expertise through hands-on professional
            work
          </motion.p>
        </motion.div>

        {/* Main Experience Card */}
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div
            className="glass rounded-3xl overflow-hidden gpu-accelerate"
            whileHover={
              !isQuietMode
                ? {
                    y: -8,
                    boxShadow:
                      "0 30px 60px rgba(74, 158, 255, 0.3)",
                  }
                : {}
            }
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
            }}
          >
            {/* Header Section with Gradient */}
            <div
              className="p-8 md:p-12 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(74, 158, 255, 0.1), rgba(164, 120, 100, 0.1))",
              }}
            >
              {/* Animated background orbs */}
              <motion.div
                className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
                style={{ background: "var(--cool-blue)" }}
                animate={
                  !isQuietMode
                    ? {
                        scale: [1, 1.3, 1],
                        x: [0, 20, 0],
                        y: [0, -20, 0],
                      }
                    : {}
                }
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <div className="relative z-10">
                <motion.div
                  className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 }}
                >
                  <Briefcase
                    className="w-4 h-4"
                    style={{ color: "var(--mocha-light)" }}
                  />
                  <span
                    className="text-xs font-semibold uppercase tracking-wide"
                    style={{ color: "var(--mocha-light)" }}
                  >
                    Internship
                  </span>
                </motion.div>

                <motion.h3
                  className="text-3xl md:text-4xl font-bold mb-4"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--text-primary), var(--cool-blue))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 }}
                >
                  Frontend design architect intern
                </motion.h3>

                <motion.p
                  className="text-xl md:text-2xl font-semibold mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 }}
                >
                  Morascode
                </motion.p>

                <motion.div
                  className="flex flex-wrap gap-4 text-sm md:text-base"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.9 }}
                >
                  <span
                    className="flex items-center gap-2 glass px-4 py-2 rounded-full"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <MapPin className="w-4 h-4" />
                    Hybrid
                  </span>
                  <span
                    className="flex items-center gap-2 glass px-4 py-2 rounded-full"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <Calendar className="w-4 h-4" />
                    2025 - 2026 (45 days)
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 md:p-12 space-y-8">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
              >
                <p
                  className="text-lg leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Selected for the "Core Architecture Team" to
                  define the visual design systems for three
                  major products: Style Smart Interiors (Luxury
                  Decor), Moras Tute (EdTech), and MorasDashPro
                  (SaaS Dashboard).
                </p>
              </motion.div>

              {/* Key Achievements */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.1 }}
              >
                <h4 className="text-lg font-bold mb-6 flex items-center gap-3">
                  <Award
                    className="w-5 h-5"
                    style={{ color: "var(--cool-blue)" }}
                  />
                  Key Responsibilities
                </h4>

                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      icon: <Code2 className="w-5 h-5" />,
                      text: "Developed more React components",
                      color: "var(--cool-blue)",
                    },
                    {
                      icon: <Zap className="w-5 h-5" />,
                      text: "Improved application performance by 35%",
                      color: "var(--electric-cyan)",
                    },
                    {
                      icon: <Target className="w-5 h-5" />,
                      text: "Collaborated with design team on 5 UI/UX projects",
                      color: "var(--mocha-mousse)",
                    },
                    {
                      icon: <Award className="w-5 h-5" />,
                      text: "Completed comprehensive web development training",
                      color: "var(--mocha-light)",
                    },
                  ].map((achievement, i) => (
                    <motion.div
                      key={i}
                      className="glass rounded-2xl p-4 flex items-start gap-3 gpu-accelerate"
                      initial={{ opacity: 0, x: -20 }}
                      animate={
                        isInView ? { opacity: 1, x: 0 } : {}
                      }
                      transition={{ delay: 1.2 + i * 0.1 }}
                      whileHover={
                        !isQuietMode
                          ? {
                              x: 4,
                              boxShadow:
                                "0 10px 30px rgba(74, 158, 255, 0.15)",
                            }
                          : {}
                      }
                    >
                      <motion.div
                        className="glass rounded-lg p-2 flex-shrink-0"
                        style={{ color: achievement.color }}
                        whileHover={
                          !isQuietMode
                            ? { rotate: 360, scale: 1.1 }
                            : {}
                        }
                        transition={{ duration: 0.5 }}
                      >
                        {achievement.icon}
                      </motion.div>
                      <p
                        className="text-sm mt-1"
                        style={{
                          color: "var(--text-secondary)",
                        }}
                      >
                        {achievement.text}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Skills Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.5 }}
              >
                <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "JavaScript",
                    "TypeScript",
                    "Tailwind CSS",
                    "Git",
                    "REST APIs",
                    "Responsive Design",
                    "Agile/Scrum",
                  ].map((skill, i) => (
                    <motion.span
                      key={skill}
                      className="glass px-4 py-2 rounded-full text-sm font-medium"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={
                        isInView ? { opacity: 1, scale: 1 } : {}
                      }
                      transition={{ delay: 1.6 + i * 0.05 }}
                      whileHover={
                        !isQuietMode
                          ? {
                              scale: 1.1,
                              y: -4,
                              boxShadow:
                                "0 8px 20px rgba(74, 158, 255, 0.2)",
                            }
                          : {}
                      }
                      style={{ color: "var(--cool-blue)" }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats/Impact Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { value: "2", label: "Month", icon: <Calendar /> },
            {
              value: "8+",
              label: "Components",
              icon: <Code2 />,
            },
            {
              value: "6+",
              label: "Projects",
              icon: <Target />,
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-6 text-center gpu-accelerate"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.5,
                delay: 1.9 + i * 0.1,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              whileHover={
                !isQuietMode
                  ? {
                      y: -8,
                      boxShadow:
                        "0 20px 40px rgba(74, 158, 255, 0.2)",
                    }
                  : {}
              }
            >
              <motion.div
                className="inline-flex mb-3"
                style={{ color: "var(--cool-blue)" }}
                whileHover={!isQuietMode ? { rotate: 360 } : {}}
                transition={{ duration: 0.6 }}
              >
                {stat.icon}
              </motion.div>
              <h4
                className="text-3x1 md:text-4x1 font-bold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {stat.value}
              </h4>
              <p
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};