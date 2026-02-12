import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import GradientText from "../animations/GradientText";
import ProfileCard from "../animations/ProfileCard";

const About = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-32 relative bg-black overflow-hidden">
      <div className="container relative z-10 px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// dossier</span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
            <GradientText
              colors={["#545454", "#adadad", "#ffffff"]}
              animationSpeed={3}
              showBorder={false}
              className="inline-block"
            >
              Bridging Logic
            </GradientText>
            <span className="text-white/40">& Creativity</span>
          </h2>
          <div className="h-1 w-12 bg-white/20 mx-auto" />
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
                <p>
                  I'm <span className="text-white font-medium">K Kushal Sai</span>, a quick learner and collaborative
                  developer eager to solve complex problems. Skilled in <span className="text-white">Python</span>,
                  <span className="text-white">JavaScript</span>, and <span className="text-white">AI systems</span>.
                </p>
                <p>
                  My expertise spans across <span className="text-white">agentic outbound platforms</span>,
                  <span className="text-white">multilingual learning portals</span>, and
                  <span className="text-white">unified management systems</span>. I thrive on translating
                  abstract ideas into robust, scalable code.
                </p>
              </div>

              <div className="mt-12 flex flex-wrap gap-6">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-white font-mono">15+</span>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Projects Delivered</span>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-white font-mono">3+</span>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Hackathons Won</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <ProfileCard
                avatarUrl="/profile.jpg"
                name="K Kushal Sai"
                title="AI Systems & Full-Stack Engineer"
                handle="kyabarsikushalsai"
                status="Available for Work"
                contactText="Let's Talk"
                onContactClick={scrollToContact}
                enableTilt={false}
                behindGlowColor="rgba(255, 255, 255, 0.2)"
                showUserInfo={true}
              />
            </motion.div>

            <div className="lg:hidden flex justify-center w-full col-span-1 lg:col-span-2 mt-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl border border-dashed border-white/10 flex items-center justify-center gap-4 text-white/30 font-mono text-xs uppercase tracking-widest"
              >
                <Terminal className="w-4 h-4" />
                SYSTEM_CORE_OPERATIONAL
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
