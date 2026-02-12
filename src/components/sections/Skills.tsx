import { motion } from "framer-motion";
import SpotlightCard from "../ui/SpotlightCard";
import GradientText from "../animations/GradientText";
import LogoLoop from "../animations/LogoLoop";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs,
  SiMongodb, SiDocker, SiAmazon, SiFirebase, SiGooglecloud,
  SiPython, SiGit, SiPostgresql, SiKubernetes, SiGraphql
} from "react-icons/si";

const skillCategories = [
  {
    title: "Intelligence",
    skills: ["NLP", "AI Agents", "Model Fine-Tuning", "Conversational AI", "Vertex AI", "Cloud Vision"],
  },
  {
    title: "Engineering",
    skills: ["React.js", "Node.js", "Express.js", "Python", "JavaScript", "C/C++", "HTML/CSS"],
  },
  {
    title: "Systems",
    skills: ["MongoDB", "MySQL", "GCP", "Firebase", "Git/GitHub", "REST APIs", "Postman"],
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 relative bg-black">
      <div className="container relative z-10 px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border border-white/5 rounded-[2rem] overflow-hidden bg-black/40 backdrop-blur-xl"
        >
          <div className="p-10 md:p-20 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20 max-w-2xl mx-auto"
            >
              <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// weapons of choice</span>
              <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
                <GradientText
                  colors={["#545454", "#adadad", "#ffffff"]}
                  animationSpeed={3}
                  showBorder={false}
                  className="inline-block"
                >
                  Technical
                </GradientText>
                <span className="text-white/40">Capabilities</span>
              </h2>
              <div className="h-1 w-12 bg-white/20 mx-auto" />
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10 w-full max-w-6xl mb-20">
              {skillCategories.map((category, idx) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full">
                    <div className="p-8">
                      <h3 className="text-sm font-mono font-bold text-white mb-8 tracking-[0.4em] uppercase">
                        {category.title}
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {category.skills.map((skill) => (
                          <motion.div
                            key={skill}
                            whileHover={{ scale: 1.05 }}
                            className="px-4 py-2 rounded-lg border border-white/5 bg-white/5 font-mono text-xs text-white/60 hover:text-white hover:border-white/20 transition-all duration-300"
                          >
                            {skill}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

            <div className="w-full max-w-6xl">
              <div className="mb-8 text-center">
                <span className="text-white/40 font-mono text-xs uppercase tracking-[0.3em]">// technologies</span>
              </div>
              <LogoLoop
                logos={[
                  { node: <SiReact className="text-white" />, title: "React", href: "https://react.dev" },
                  { node: <SiNextdotjs className="text-white" />, title: "Next.js", href: "https://nextjs.org" },
                  { node: <SiTypescript className="text-white" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
                  { node: <SiTailwindcss className="text-white" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
                  { node: <SiNodedotjs className="text-white" />, title: "Node.js", href: "https://nodejs.org" },
                  { node: <SiMongodb className="text-white" />, title: "MongoDB", href: "https://www.mongodb.com" },
                  { node: <SiDocker className="text-white" />, title: "Docker", href: "https://www.docker.com" },
                  { node: <SiAmazon className="text-white" />, title: "AWS", href: "https://aws.amazon.com" },
                  { node: <SiFirebase className="text-white" />, title: "Firebase", href: "https://firebase.google.com" },
                  { node: <SiGooglecloud className="text-white" />, title: "Google Cloud", href: "https://cloud.google.com" },
                  { node: <SiPython className="text-white" />, title: "Python", href: "https://www.python.org" },
                  { node: <SiGit className="text-white" />, title: "Git", href: "https://git-scm.com" },
                  { node: <SiPostgresql className="text-white" />, title: "PostgreSQL", href: "https://www.postgresql.org" },
                  { node: <SiKubernetes className="text-white" />, title: "Kubernetes", href: "https://kubernetes.io" },
                  { node: <SiGraphql className="text-white" />, title: "GraphQL", href: "https://graphql.org" },
                ]}
                speed={100}
                direction="left"
                logoHeight={40}
                gap={60}
                pauseOnHover={true}
                hoverSpeed={0}
                scaleOnHover={true}
                fadeOut={true}
                fadeOutColor="#000000"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
