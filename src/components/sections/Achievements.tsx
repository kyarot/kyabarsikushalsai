import { motion } from "framer-motion";
import { Trophy, Award, Star } from "lucide-react";
import GradientText from "../animations/GradientText";
import ScrollStack from "../animations/ScrollStack";
import DotGrid from "../effects/DotGrid";

const achievements = [
  {
    title: "Hackathon Winner",
    event: "T4GC Hackathon 2025",
    description: "Secured 1st place for building an AI-driven outbound platform that utilizes agentic workflows and state-based transitions.",
    date: "2025",
    icon: Trophy,
    tags: ["Agentic AI", "Python", "Problem Solving"]
  },
  {
    title: "Ideathon Runner Up",
    event: "Bhasha Bandhu (Microsoft) 2025",
    description: "Developed a multilingual solution recognized for its impact on linguistic accessibility in education.",
    date: "2025",
    icon: Award,
    tags: ["NLP", "Accessibility", "Innovation"]
  },
  {
    title: "3rd Place",
    event: "GDG Hackathon 2024",
    description: "Competed against top engineering teams to build and pitch a scalable full-stack application within 24 hours.",
    date: "2024",
    icon: Star,
    tags: ["Full Stack", "Rapid Prototyping", "Pitching"]
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="relative bg-black min-h-screen">
      <DotGrid className="absolute inset-0 z-0 pointer-events-none bg-black/80" />
      <div className="container relative z-10 px-4 md:px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// recognitions</span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
            <GradientText
              colors={["#545454", "#adadad", "#ffffff"]}
              animationSpeed={3}
              showBorder={false}
              className="inline-block"
            >
              Awards
            </GradientText>
            <span className="text-white/40">& Honors</span>
          </h2>
          <div className="h-1 w-12 bg-white/20 mx-auto" />
        </motion.div>

        <div className="relative pb-40">
          <ScrollStack
            itemStackDistance={40}
            stackPosition={160}
            itemScale={0.05}
            blurAmount={4}
          >
            {achievements.map((item, idx) => (
              <div key={idx} className="flex flex-col md:flex-row h-full gap-8">
                <div className="md:w-1/3 flex flex-col justify-between border-r border-white/10 pr-6">
                  <div>
                    <div className="p-4 rounded-xl bg-white/5 text-white/40 w-fit mb-6">
                      <item.icon className="w-8 h-8" />
                    </div>
                    <span className="text-white/30 font-mono text-xs uppercase tracking-widest block mb-2">{item.date}</span>
                    <h3 className="text-2xl font-bold font-mono text-white uppercase tracking-tight leading-none">{item.title}</h3>
                  </div>
                  <div className="mt-8 md:mt-0">
                    <span className="text-white/50 text-sm font-light">{item.event}</span>
                  </div>
                </div>

                <div className="md:w-2/3 flex flex-col justify-center">
                  <p className="text-white/80 text-lg md:text-xl font-light leading-relaxed mb-8">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {item.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-white/50 uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section >
  );
};

export default Achievements;
