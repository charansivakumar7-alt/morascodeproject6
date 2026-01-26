import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import {
  GraduationCap,
  BookOpen,
  Code2,
  Brain,
  Award,
  Lightbulb,
} from "lucide-react";
import educationImage from "figma:asset/1b706a3a325b474f30a7744aa1768bf3dc3391bd.png";

interface EducationHighlight {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

export const EducationSection: React.FC = () => {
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

  const highlights: EducationHighlight[] = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI & Data Science Focus",
      description:
        "Specializing in machine learning, data analysis, and AI concepts",
      color: "var(--cool-blue)",
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Modern Technologies",
      description:
        "Learning programming languages and data science technologies",
      color: "var(--electric-cyan)",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Industry-Oriented Training",
      description:
        "Good lab facilities with practical, hands-on experience",
      color: "var(--mocha-mousse)",
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation & Learning",
      description:
        "Department encourages innovation and practical learning",
      color: "var(--mocha-light)",
    },
  ];

  return (
    <section
      ref={ref}
      id="education"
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
            <GraduationCap
              className="w-6 h-6"
              style={{ color: "var(--cool-blue)" }}
            />
            <span
              className="text-sm font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Education Journey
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
            initial={{
              opacity: 0,
              y: 40,
            }}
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
            My Education
          </motion.h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-12 items-start mb-16">
          {/* Left: Bigger Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:col-span-2"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              whileHover={
                !isQuietMode ? { scale: 1.03, y: -8 } : {}
              }
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
            >
              {/* Glow */}
              <div
                className="absolute inset-0 blur-3xl opacity-30 -z-10"
                style={{ background: "var(--cool-blue)" }}
              />

              <img
                src={educationImage}
                alt="KPR Institute of Engineering and Technology"
                className="w-full h-[420px] object-cover rounded-3xl"
                style={{
                  border: "2px solid rgba(255, 255, 255, 0.1)",
                }}
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background:
                    "linear-gradient(135deg, var(--mocha-mousse) 0%, transparent 100%)",
                }}
              />
            </motion.div>
          </motion.div>

          {/* Right: Compact Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 flex flex-col justify-start"
          >
            <div className="glass rounded-2xl space-y-4 p-[30px] px-[49px] py-[30px]">
              <motion.h3
                className="text-2xl font-bold"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                KPRIET
              </motion.h3>

              <motion.p
                className="text-sm"
                style={{ color: "var(--mocha-light)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                Coimbatore, Tamil Nadu
              </motion.p>

              <motion.div
                className="pt-3 space-y-3"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
              >
                <div className="flex items-start gap-3">
                  <BookOpen
                    className="w-5 h-5 mt-1"
                    style={{ color: "var(--cool-blue)" }}
                  />
                  <div>
                    <p className="font-semibold text-sm">
                      B.Tech – AI & Data Science
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      2nd Year Student
                    </p>
                  </div>
                </div>

                <div
                  className="space-y-2 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <p>
                    Learning Artificial engineering and data
                    Science
                  </p>
                  <p>
                    Working with modern programming
                    technologies.
                  </p>
                  I have a strong understanding of business
                  principles and I am currently. learning
                  Artificial Intelligence to develop and grow
                  future business opportunities using
                  technology.
                </div>

                <p
                  className="font-semibold text-sm pt-2"
                  style={{ color: "var(--mocha-light)" }}
                >
                  Aspiring AI Engineer 🚀
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Education Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3
            className="text-2xl font-bold mb-8 text-center"
            style={{ color: "var(--text-primary)" }}
          >
            What Makes This Journey Special
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                className="glass rounded-2xl p-6 space-y-4 gpu-accelerate"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.7 + index * 0.1,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                whileHover={
                  !isQuietMode
                    ? {
                        y: -8,
                        scale: 1.02,
                        boxShadow:
                          "0 20px 40px rgba(74, 158, 255, 0.2)",
                      }
                    : {}
                }
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <motion.div
                  className="glass rounded-xl p-3 inline-flex"
                  style={{ color: highlight.color }}
                  whileHover={
                    !isQuietMode
                      ? { rotate: 5, scale: 1.1 }
                      : {}
                  }
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                >
                  {highlight.icon}
                </motion.div>
                <h4 className="font-bold text-lg">
                  {highlight.title}
                </h4>
                <p
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16"
        >
          <div
            className="glass rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(164, 120, 100, 0.1), rgba(74, 158, 255, 0.1))",
            }}
          >
            {/* Animated background accent */}
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
              style={{ background: "var(--cool-blue)" }}
              animate={
                !isQuietMode
                  ? { scale: [1, 1.2, 1], rotate: [0, 90, 0] }
                  : {}
              }
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-3xl opacity-20"
              style={{ background: "var(--mocha-mousse)" }}
              animate={
                !isQuietMode
                  ? {
                      scale: [1.2, 1, 1.2],
                      rotate: [0, -90, 0],
                    }
                  : {}
              }
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <div className="relative z-10">
              <motion.p
                className="text-2xl md:text-3xl font-bold mb-4"
                style={{
                  background:
                    "linear-gradient(135deg, var(--text-primary), var(--cool-blue))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                "Get Closer to Your Dream"
              </motion.p>
              <p
                className="text-lg"
                style={{ color: "var(--text-secondary)" }}
              >
                My department encourages innovation and
                practical learning, preparing me to build a
                successful career in AI and Data Science.
              </p>
            </div>
          </div>
        </motion.div>
      </div>{" "}
    </section>
  );
};