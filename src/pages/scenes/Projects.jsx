import Image from "next/image";
import LineGradient from "../components/LineGradient";
import { motion } from "framer-motion";
import Link from "next/link";

// Animation variants
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const projectVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// Tech badge component
const TechBadge = ({ tech }) => (
  <span className="px-3 py-1 text-xs font-medium bg-yellow/20 text-yellow rounded-full backdrop-blur-sm">
    {tech}
  </span>
);

// Project Card Component
const ProjectCard = ({ title, description, tech, demoLink, githubLink, projectNum, isFeatured = false }) => {
  return (
    <motion.div
      className={`bg-deep-blue rounded-xl overflow-hidden shadow-lg transition-all duration-300 ${
        isFeatured ? "hover:scale-[1.03]" : "hover:scale-[1.01]"
      }`}
      variants={projectVariant}
    >
      <div className="relative h-48">
        <Image
          src={`/assets/projects/project-${projectNum}.jpeg`}
          alt={title}
          fill
          className="object-cover brightness-95 hover:brightness-100 transition duration-500"
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-playfair font-bold text-white">{title}</h3>
        </div>
      </div>
      <div className="p-4">
        <p className="text-grey text-xs mb-3">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((t, i) => <TechBadge key={i} tech={t} />)}
        </div>
        <div className="flex gap-3">
          {demoLink && (
            <Link
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-yellow text-deep-blue font-semibold rounded-full text-xs hover:bg-red hover:text-white transition duration-300"
            >
              Live Demo
            </Link>
          )}
          {githubLink && (
            <Link
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border-2 border-yellow text-yellow font-semibold rounded-full text-xs hover:bg-yellow hover:text-deep-blue transition duration-300"
            >
              View Code
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  // All projects with Mindora as the first one
  const projects = [
    {
      title: "Mindora - AI Clinical Assessment",
      description:
        "AI-powered platform helping psychologists evaluate screening questionnaires (PHQ-9, GAD-7, DASS-21, WHO-5) and generate structured reports with AI-assisted extraction from clinical notes.",
      tech: ["Next.js", "TypeScript", "AI/ML", "Clinical Assessment", "PostgreSQL"],
      demoLink: "https://mindora-scoring.vercel.app/",
      githubLink: null,
      projectNum: 1,
      isFeatured: true,
    },
    // Add more featured projects here
    {
      title: "THEOVERSIZE",
      description: "Full-stack ecommerce platform for oversized t-shirts with Stripe checkout, dynamic cart, and secure payment flow.",
      tech: ["Next.js", "React", "TypeScript", "Stripe", "Sanity CMS"],
      demoLink: "https://theoversize.vercel.app/",
      githubLink: null,
      projectNum: 2,
      isFeatured: false,
    },
    {
      title: "VideoStream Platform – Backend",
      description: "Secure REST API backend with JWT authentication, Cloudinary media storage, and MongoDB for scalable video platform.",
      tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Bcrypt", "Cloudinary", "REST APIs"],
      demoLink: null,
      githubLink: "https://github.com/Om-Khairnar/Backend-Pro",
      projectNum: 6,
      isFeatured: false,
    },
    {
      title: "PitchMe Investor Dashboard",
      description: "Full-stack investor dashboard delivering data visualizations and pitch displays using React, Next.js, and SSR.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SSR"],
      demoLink: null,
      githubLink: null,
      projectNum: 4,
      isFeatured: false,
    },
    {
      title: "MEAN Stack TODO App",
      description: "Full-stack TODO application with CRUD operations and secure JWT authentication.",
      tech: ["Angular", "Node.js", "Express.js", "MongoDB", "JWT"],
      demoLink: null,
      githubLink: "https://github.com/Om-Khairnar/Front-end-of-MEAN-Stack-TODO-App",
      projectNum: 3,
      isFeatured: false,
    },
    {
      title: "Indian Legal RAG Chatbot",
      description: "AI chatbot that answers law questions using Indian statutes with source citations, built with LangChain and Gemini.",
      tech: ["Next.js", "LangChain", "Gemini AI", "RAG"],
      demoLink: null,
      githubLink: "https://github.com/Om-Khairnar/Indian-Legal-Information-Assistant",
      projectNum: 7,
      isFeatured: false,
    },
  ];

  return (
    <section id="projects" className="pt-10 pb-24">
      {/* HEADINGS */}
      <motion.div
        className="md:w-2/5 mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        variants={{
          hidden: { opacity: 0, y: -50 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        <div>
          <p className="font-playfair font-semibold text-4xl">
            <span className="text-red">FEATURED</span> PROJECTS
          </p>
          <div className="flex justify-center mt-5">
            <LineGradient width="w-2/3" />
          </div>
        </div>
        <p className="mt-10 mb-10 text-grey">
          A selection of my latest projects, showcasing full-stack development,
          enterprise architecture, and innovative problem-solving.
        </p>
      </motion.div>

      {/* PROJECTS GRID */}
      <div className="flex justify-center">
        <motion.div
          className="w-11/12"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                {...project}
                projectNum={project.projectNum}
                isFeatured={project.isFeatured}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;