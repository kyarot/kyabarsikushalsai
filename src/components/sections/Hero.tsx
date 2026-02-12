import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, FileText, Mail } from "lucide-react";
import BlurText from "../animations/BlurText";
import DotGrid from "../effects/DotGrid";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black py-20">
      <DotGrid />
      <div className="container relative z-10 px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-white/10 rounded-full text-xs font-mono text-white/60 bg-white/5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            AVAILABLE FOR NEW PROJECTS
          </motion.div>

          <div className="mb-10">
            <BlurText
              text="K KUSHAL SAI"
              delay={80}
              animateBy="letters"
              direction="top"
              className="text-5xl md:text-8xl font-bold font-mono text-white tracking-tighter"
            />
          </div>


          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-16 font-light leading-relaxed"
          >
            Motivated <span className="text-white">Computer Science student</span> with hands-on experience in
            <span className="text-white"> AI chatbots</span>, <span className="text-white">agentic systems</span>, and
            <span className="text-white"> multilingual platforms</span>. Focused on solving real-world problems through technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={scrollToProjects}
                className="bg-white text-black hover:bg-white/90 rounded-full px-10 h-14 text-base font-medium transition-all shadow-lg hover:shadow-white/10"
              >
                Selected Work
              </Button>
            </motion.div>

            <div className="flex gap-6">
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-white/60 hover:text-white flex items-center gap-2 font-mono text-sm transition-colors"
              >
                <FileText className="w-4 h-4" />
                Resume
              </motion.a>
              <motion.button
                onClick={scrollToContact}
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-white/60 hover:text-white flex items-center gap-2 font-mono text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/20"
          >
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

