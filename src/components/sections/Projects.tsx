import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import SpotlightCard from "../ui/SpotlightCard";
import StarBorder from "../animations/StarBorder";
import GradientText from "../animations/GradientText";

const projects = [
  {
    title: "Outcome OS",
    description: "Decision-driven agentic outbound platform using explainable state transitions.",
    fullDescription: "Designed a decision-driven outbound system that models outreach as state-based decision loops. Implemented a layered architecture with Identity, Evaluation, and Agentic layers, converting prospect interactions into structured signals (intent, confidence, intensity, risk).",
    tech: ["Python", "AI Agents", "Architecture", "NLP"],
    github: "https://github.com/kyarot",
    demo: "#",
  },
  {
    title: "EduVerse",
    description: "AI-powered interactive learning platform aligned with NCERT curriculum.",
    fullDescription: "Built an interactive learning platform combining simulations, gamified tasks, and AI-guided explanations. Integrated Vertex AI, Cloud Vision API, translation, and TTS on GCP for exam-oriented guidance.",
    tech: ["Vertex AI", "GCP", "React", "Cloud Vision"],
    github: "https://github.com/kyarot/EdTech",
    demo: "https://ed-techy-x.vercel.app/",
  },
  {
    title: "Y-Ultimate Hub",
    description: "Complete management system for Ultimate Frisbee tournaments and training.",
    fullDescription: "Developed a unified web platform for Ultimate Frisbee, streamlining tournament management (live scoring, leaderboards) and coaching programs. Implemented role-based dashboards and scalable database schemas.",
    tech: ["Node.js", "Express", "MongoDB", "React"],
    github: "https://github.com/kyarot/algorhythm-yultimate-hub",
    demo: "https://algorhythm-yultimate-hub.vercel.app/",
  }
];

const ProjectCard = ({ project, index, onClick }: { project: typeof projects[0]; index: number; onClick: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    onClick={onClick}
    className="h-full cursor-pointer group"
  >
    <StarBorder
      as="div"
      className="h-full"
      color="white"
      speed="5s"
      thickness={1}
    >
      <div className="p-4 flex flex-col h-full text-left">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold font-mono text-white group-hover:text-white/80 transition-colors uppercase tracking-tight">
            {project.title}
          </h3>
          <div className="flex gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="hover:scale-110 transition-transform"
              >
                <Github className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="hover:scale-110 transition-transform"
              >
                <ExternalLink className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
              </a>
            )}
          </div>
        </div>

        <p className="text-white/60 text-sm mb-8 font-light leading-relaxed">
          {project.description}
        </p>

        <div className="mt-auto pt-4 border-t border-white/5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-[10px] uppercase tracking-widest font-mono px-2 py-0.5 rounded border border-white/10 text-white/40 group-hover:text-white/70 group-hover:border-white/20 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </StarBorder>
  </motion.div>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-32 relative">
      <div className="container relative z-10 px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// selected explorations</span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
            <GradientText
              colors={["#545454", "#adadad", "#ffffff"]}
              animationSpeed={3}
              showBorder={false}
              className="inline-block"
            >
              ARCHIVE
            </GradientText>
            <span className="text-white/40">&</span> WORK
          </h2>
          <div className="h-1 w-12 bg-white/20 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

