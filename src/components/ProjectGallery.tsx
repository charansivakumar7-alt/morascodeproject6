import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useQuietMode } from "../contexts/QuietModeContext";
import { ExternalLink } from "lucide-react";

// Import project images
import plateOfHopeImg from "figma:asset/652055f3a9b0809adf81687ae5146f7990f44d85.png";
import healthCheckImg from "figma:asset/6de132a047d97155d0ba0791f5b006e2ed2980f9.png";
import mlProjectImg from "figma:asset/645658be7054b876b9b28dc98560680220f52878.png";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  color: string;
  link: string;
}

export const ProjectGallery: React.FC = () => {
  const { isQuietMode } = useQuietMode();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const headingRef = useRef(null);
  const isHeadingInView = useInView(headingRef, {
    once: true,
    amount: 0.8,
  });

  const profileLink = "https://github.com/charansivakumar7-alt";

  const textRevealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const projects: Project[] = [
    {
      id: "1",
      title: "Plate of Hope",
      category: "Social Impact Design",
      description:
        "A community-driven platform connecting volunteers and donors to combat food insecurity.",
      image: plateOfHopeImg,
      tags: ["Social Good", "Community", "Mobile App"],
      color: "var(--mocha-mousse)",
      link: profileLink,
    },
    {
      id: "2",
      title: "HealthCheck AI",
      category: "Healthcare UX",
      description:
        "AI-powered health assistant delivering lab reports and medical consultations.",
      image: healthCheckImg,
      tags: ["Healthcare", "AI Chat", "Patient Care"],
      color: "var(--cool-blue)",
      link: profileLink,
    },
    {
      id: "3",
      title: "Hospital Readmission Predictor",
      category: "ML/AI Research",
      description:
        "Machine learning model predicting hospital readmissions to improve patient care.",
      image: mlProjectImg,
      tags: ["Machine Learning", "Healthcare", "Data Science"],
      color: "var(--electric-cyan)",
      link: profileLink,
    },

    // 🔗 INDIVIDUAL REPOS
    {
      id: "4",
      title: "Edify Morastute LMS",
      category: "Web Development",
      description:
        "Engineered the reusable CSS Grid components that adapt from 4 columns (Desktop) to 1 column (Mobile) for the product archives.",
      image: plateOfHopeImg,
      tags: ["React", "Dashboard", "Analytics"],
      color: "var(--mocha-light)",
      link: "https://github.com/charansivakumar7-alt/morascodeproject1",
    },
    {
      id: "5",
      title: "Style Smart interior",
      category: "Personal Branding",
      description: "we made a homepage for interior company.",
      image: healthCheckImg,
      tags: ["Design", "Animation", "Responsive"],
      color: "var(--cool-blue)",
      link: "https://github.com/charansivakumar7-alt/morascodeproject2",
    },
    {
      id: "6",
      title: "MorasDashpro",
      category: "Mobile Development",
      description: "we worked on the dashboard customization.",
      image: mlProjectImg,
      tags: ["Mobile", "API", "React Native"],
      color: "var(--electric-cyan)",
      link: "https://github.com/charansivakumar7-alt/morascodeproject3",
    },
    {
      id: "7",
      title: "REACT WEB APP",
      category: "Productivity Tool",
      description:
        "Built a browser-based chat interface that connects to a locally hosted Al model. I handled the API handshake between the static HTML page and the local inference server, allowing for offline Al assistance.",
      image: plateOfHopeImg,
      tags: ["Productivity", "Collaboration", "Web App"],
      color: "var(--mocha-mousse)",
      link: "https://github.com/charansivakumar7-alt/morascodeproject4",
    },
    {
      id: "8",
      title: "HTML e - mail template ",
      category: "Health & Wellness",
      description:
        "Designedd and experienced a master HTML email code ",
      image: healthCheckImg,
      tags: ["Health", "Data Viz", "Mobile"],
      color: "var(--cool-blue)",
      link: "https://github.com/charansivakumar7-alt/morascodeproject5",
    },
    {
      id: "9",
      title: "React portfolio",
      category: "Real-time Communication",
      description:
        " Built a live, component-based Single Page Application (SPA) to showcase my work, Implemented",
      image: mlProjectImg,
      tags: ["WebSocket", "Real-time", "Security"],
      color: "var(--electric-cyan)",
      link: "https://github.com/charansivakumar7-alt/morascodeproject6",
    },
  ];

  return (
    <section
      ref={ref}
      id="work"
      className="min-h-screen py-32 px-6"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={isHeadingInView ? "visible" : "hidden"}
          variants={textRevealVariants}
          className="mb-14 text-center"
        >
          <h2 className="text-3xl font-bold gradient-text">
            MY PROJECTS
          </h2>
          <p className="text-sm text-gray-400">
            Real-world applications & practical learning
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  isInView: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  isInView,
}) => {
  const { isQuietMode } = useQuietMode();

  return (
    <motion.div
      className="glass rounded-3xl overflow-hidden group"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      whileHover={!isQuietMode ? { y: -10, scale: 1.02 } : {}}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          whileHover={!isQuietMode ? { scale: 1.1 } : {}}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              className="glass px-6 py-3 rounded-full flex items-center gap-2 font-semibold"
              whileHover={{ scale: 1.1 }}
            >
              View Project <ExternalLink className="w-4 h-4" />
            </motion.button>
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <p className="text-sm text-gray-400">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};