import React, { useState } from "react";
import { motion, useInView } from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import {
  Send,
  Linkedin,
  Github,
  Mail,
  CheckCircle,
  Twitter,
  Youtube,
  Phone,
  MessageCircle,
} from "lucide-react";

export const ContactSection: React.FC = () => {
  const { isQuietMode } = useQuietMode();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const heading = "GET IN TOUCH";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* SOCIAL LINKS */
  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-5 h-5" />,
      url: "#https://www.linkedin.com/in/charan-sivakumar-9265b5379?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      color: "var(--cool-blue)",
    },
    {
      name: "GitHub",
      icon: <Github className="w-5 h-5" />,
      url: "https://github.com/charansivakumar7-alt",
      color: "var(--mocha-light)",
    },
    {
      name: "Email",
      icon: <Mail className="w-5 h-5" />,
      url: "charansivakumar7@gmail.com",
      color: "var(--electric-cyan)",
    },

    {
      name: "Twitter",
      icon: <Twitter className="w-5 h-5" />,
      url: "#",
      color: "var(--mocha-light)",
    },
    {
      name: "YouTube",
      icon: <Youtube className="w-5 h-5" />,
      url: "#",
      color: "var(--electric-cyan)",
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle className="w-5 h-5" />,
      url: "https://wa.me/919629160272",
      color: "#25D366",
    },
    {
      name: "Phone",
      icon: <Phone className="w-5 h-5" />,
      url: "tel:919629160272",
      color: "var(--cool-blue)",
    },
  ];

  return (
    <section
      ref={ref}
      id="contact"
      className="min-h-screen py-32 px-6 relative overflow-hidden"
      style={{ background: "var(--bg-primary)", paddingBottom: "4rem" }}
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 12, repeat: Infinity }}
        style={{
          background:
            "linear-gradient(270deg,#4a9eff,#a47864,#25D366)",
          backgroundSize: "600% 600%",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Animated Heading */}
        <motion.h2
          className="mb-4 text-center text-5xl font-bold"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
        >
          {heading.split("").map((char, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { y: 40, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              className="inline-block"
              style={{
                background:
                  "linear-gradient(135deg, var(--mocha-light), var(--cool-blue))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p
          className="text-center text-xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{ color: "var(--text-secondary)" }}
        >
          I'd Love To Hear From You
        </motion.p>

        {/* FORM */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 md:p-12 max-w-3xl mx-auto"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
              className="text-center py-12"
            >
              <CheckCircle
                className="w-20 h-20 mx-auto mb-4"
                style={{ color: "var(--acid-green)" }}
              />
              <h3 className="text-2xl mb-2">Message Sent!</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                Thanks for reaching out 🚀
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name & Email Side by Side */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label
                    className="block text-sm font-semibold mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full glass rounded-xl px-4 py-3 bg-transparent border border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all outline-none"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label
                    className="block text-sm font-semibold mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full glass rounded-xl px-4 py-3 bg-transparent border border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all outline-none"
                  />
                </motion.div>
              </div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell me about your project or just say hi!"
                  className="w-full glass rounded-xl px-4 py-3 bg-transparent border border-white/10 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all outline-none resize-none"
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 relative overflow-hidden group"
                style={{
                  background:
                    "linear-gradient(135deg, var(--mocha-mousse), var(--cool-blue))",
                  color: "white",
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 10px 40px rgba(74,158,255,.4)",
                }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Send Message <Send className="w-5 h-5" />
                </span>

                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--cool-blue), var(--electric-cyan))",
                    opacity: 0,
                  }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* SOCIAL ICONS FLOAT */}
        <motion.div
          className="mt-12 flex justify-center gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-4"
              style={{ color: link.color }}
              whileHover={{ scale: 1.2, y: -10 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.3,
              }}
            >
              {link.icon}{" "}
            </motion.a>
          ))}
        </motion.div>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-16 text-center text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          <p>© 2026 CHARAN. Designed & Developed by Charan.</p>
          <p className="mt-2"></p>
        </motion.div>
      </div>
    </section>
  );
};