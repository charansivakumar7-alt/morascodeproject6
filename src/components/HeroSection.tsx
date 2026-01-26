import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import { ArrowRight } from "lucide-react";
import heroImage from "figma:asset/188ecd65b0189a8f99687b70826fadb5f0f2ec8f.png";

export const HeroSection: React.FC = () => {
  const { isQuietMode } = useQuietMode();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });
  const [isHoveringImage, setIsHoveringImage] = useState(false);

  const isInView = useInView(headingRef, {
    once: true,
    amount: 0.5,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "50%"],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 0.8, 0],
  );

  // Handle mouse move for 3D tilt effect
  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (!imageRef.current || isQuietMode) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 15;
    const y = (e.clientY - rect.top - rect.height / 2) / 15;
    setMousePosition({ x, y });
  };

  // Text reveal animation variants
  const textRevealVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: custom * 0.1,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  };

  // Letter reveal animation for "web developer"
  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: custom * 0.05,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  };

  const title = "web developer";
  const letters = title.split("");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-32 pb-20 relative overflow-hidden gpu-accelerate"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ y: isQuietMode ? 0 : y }}
      >
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "var(--mocha-mousse)" }}
          animate={
            !isQuietMode
              ? {
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2],
                }
              : {}
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "var(--cool-blue)" }}
          animate={
            !isQuietMode
              ? {
                  scale: [1.2, 1, 1.2],
                  opacity: [0.3, 0.2, 0.3],
                }
              : {}
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <motion.div
        className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10"
        style={{ opacity: isQuietMode ? 1 : opacity }}
      >
        {/* Left: 3D Floating Image */}
        <motion.div
          className="relative"
          initial={{ x: -100, opacity: 0, scale: 0.8 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{
            duration: 1.2,
            delay: 0.2,
            ease: [0.25, 0.4, 0.25, 1],
          }}
        >
          <motion.div
            ref={imageRef}
            className="relative cursor-pointer"
            animate={
              !isQuietMode && !isHoveringImage
                ? {
                    y: [0, -20, 0],
                  }
                : {}
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHoveringImage(true)}
            onMouseLeave={() => {
              setIsHoveringImage(false);
              setMousePosition({ x: 0, y: 0 });
            }}
            whileHover={!isQuietMode ? { scale: 1.05 } : {}}
            style={{
              transformStyle: "preserve-3d",
              perspective: 1000,
              rotateY: isHoveringImage ? mousePosition.x : 0,
              rotateX: isHoveringImage ? -mousePosition.y : 0,
            }}
          >
            {/* Glowing backdrop */}
            <motion.div
              className="absolute inset-0 blur-3xl opacity-50 rounded-3xl"
              style={{
                background:
                  "linear-gradient(135deg, var(--mocha-mousse), var(--cool-blue))",
                transform: "translateZ(-50px)",
              }}
              animate={
                !isQuietMode
                  ? {
                      scale: isHoveringImage ? 1.2 : 1,
                      opacity: isHoveringImage ? 0.7 : 0.5,
                    }
                  : {}
              }
              transition={{ duration: 0.3 }}
            />
            <motion.img
              src={heroImage}
              alt="CHAran - Web Developer"
              className="relative rounded-3xl shadow-2xl w-full aspect-square object-cover"
              style={{
                transform: "translateZ(0)",
                border: "2px solid rgba(255, 255, 255, 0.1)",
              }}
              animate={
                !isQuietMode && isHoveringImage
                  ? {
                      boxShadow:
                        "0 30px 60px rgba(164, 120, 100, 0.4), 0 0 40px rgba(74, 158, 255, 0.3)",
                    }
                  : {}
              }
            />
          </motion.div>
        </motion.div>

        {/* Right: Bold Headline */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-6"
        >
          <div ref={headingRef}>
            {/* Letter-by-letter animation for "I'm a dev developer" */}
            <motion.h1
              className="fluid-heading"
              style={{
                fontSize: "clamp(2rem, 7vw, 4rem)",
                display: "flex",
                flexWrap: "wrap",
                perspective: 1000,
              }}
            >
              {letters.map((char, index) => (
                <motion.span
                  key={index}
                  style={{
                    display: "inline-block",
                    background:
                      "linear-gradient(135deg, var(--text-primary), var(--cool-blue), var(--electric-cyan))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    backgroundSize: "200% 200%",
                    whiteSpace:
                      char === " " ? "normal" : "nowrap",
                  }}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  variants={letterVariants}
                  custom={index}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.h1>

            {/* Animated glowing underline */}
            <motion.div
              className="h-1 rounded-full mt-4"
              style={{
                background:
                  "linear-gradient(90deg, var(--mocha-mousse), var(--cool-blue), var(--electric-cyan))",
                backgroundSize: "200% 200%",
              }}
              initial={{ width: 0, opacity: 0 }}
              animate={
                isInView
                  ? {
                      width: "100%",
                      opacity: 1,
                    }
                  : {}
              }
              transition={{
                width: {
                  duration: 1.2,
                  delay: 0.8,
                  ease: [0.25, 0.4, 0.25, 1],
                },
                opacity: { duration: 0.5, delay: 0.8 },
              }}
            >
              <motion.div
                className="h-full w-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, var(--mocha-mousse), var(--cool-blue), var(--electric-cyan))",
                  backgroundSize: "200% 200%",
                  filter: "blur(4px)",
                }}
                animate={
                  !isQuietMode
                    ? {
                        backgroundPosition: [
                          "0% 50%",
                          "100% 50%",
                          "0% 50%",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </motion.div>
          </div>

          <motion.p
            className="text-xl"
            style={{ color: "var(--text-secondary)" }}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={textRevealVariants}
            custom={1}
          >
            A Passionate web developer skilled in creating
            responsive and user-friendly websites{" "}
            <span
              className="font-semibold"
              style={{ color: "var(--cool-blue)" }}
            ></span>
            , designing AI-integrated UX solutions.
          </motion.p>

          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={textRevealVariants}
            custom={2}
            className="flex gap-4"
          >
            <RippleButton
              text="View Work"
              icon={<ArrowRight className="w-5 h-5" />}
              primary
              isQuietMode={isQuietMode}
            />

            <RippleButton
              text="Get in Touch"
              primary={false}
              isQuietMode={isQuietMode}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Ripple Button Component with hover glow
const RippleButton: React.FC<{
  text: string;
  icon?: React.ReactNode;
  primary: boolean;
  isQuietMode: boolean;
}> = ({ text, icon, primary, isQuietMode }) => {
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([]);

  const addRipple = (
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (isQuietMode) return;

    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);

    setTimeout(() => {
      setRipples((prev) =>
        prev.filter((ripple) => ripple.id !== id),
      );
    }, 600);
  };

  return (
    <motion.button
      className="px-8 py-4 rounded-full font-semibold flex items-center gap-2 shadow-lg gpu-accelerate relative overflow-hidden"
      style={
        primary
          ? {
              background:
                "linear-gradient(135deg, var(--mocha-mousse), var(--cool-blue))",
              color: "white",
            }
          : {
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }
      }
      whileHover={
        !isQuietMode
          ? {
              scale: 1.05,
              boxShadow: primary
                ? "0 20px 40px rgba(164, 120, 100, 0.4), 0 0 30px rgba(74, 158, 255, 0.3)"
                : "0 10px 30px rgba(164, 120, 100, 0.2), 0 0 20px rgba(74, 158, 255, 0.2)",
            }
          : {}
      }
      whileTap={!isQuietMode ? { scale: 0.95 } : {}}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      onClick={addRipple}
    >
      <span className="relative z-10 flex items-center gap-2">
        {text} {icon}
      </span>

      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="absolute rounded-full bg-white/30"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 0,
            height: 0,
          }}
          initial={{ width: 0, height: 0, opacity: 1 }}
          animate={{ width: 300, height: 300, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}

      {/* Hover glow gradient overlay */}
      <motion.div
        className="absolute inset-0 opacity-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(74, 158, 255, 0.1))",
          borderRadius: "inherit",
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
};