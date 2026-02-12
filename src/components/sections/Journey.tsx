import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";
import GradientText from "../animations/GradientText";

const events = [
  {
    date: "OCT 2023 - AUG 2027",
    title: "BE in Computer Science",
    location: "Dayananda Sagar College Of Engineering, Bengaluru",
    description: "Actively pursuing Bachelor of Engineering, focusing on AI, Systems, and Full-Stack Development.",
    icon: GraduationCap,
  },
  {
    date: "2025",
    title: "Winner - T4GC Hackathon",
    location: "National Level",
    description: "Achieved 1st place in the Tech for General Good Hackathon building impactful tech solutions.",
    icon: Trophy,
  },
  {
    date: "2025",
    title: "Runner-Up - Bhasha Bandhu Ideathon",
    location: "Powered by Microsoft",
    description: "Recognized for innovative multilingual platform design using advanced NLP techniques.",
    icon: Trophy,
  },
  {
    date: "2024",
    title: "3rd Place - GDG Hackathon",
    location: "Dr. AIT, Bangalore",
    description: "Developed and pitched a solution at the Google Developer Groups hackathon.",
    icon: Trophy,
  },
  {
    date: "AUG 2021 - JAN 2023",
    title: "Pre-University Course",
    location: "National Composite PU College, Hospet",
    description: "Completed PUC with a strong focus on Science and Mathematics.",
    icon: GraduationCap,
  }
];

const Journey = () => {
  return (
    <section id="journey" className="py-32 relative bg-black">
      <div className="container relative z-10 px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// timeline</span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
            <GradientText
              colors={["#545454", "#adadad", "#ffffff"]}
              animationSpeed={3}
              showBorder={false}
              className="inline-block"
            >
              Milestones
            </GradientText>
            <span className="text-white/40">& Path</span>
          </h2>
          <div className="h-1 w-12 bg-white/20 mx-auto" />
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {events.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
              >
                {/* Content */}
                <div className="flex-1 w-full">
                  <div className={`flex flex-col ${idx % 2 === 0 ? 'md:items-start text-left' : 'md:items-end md:text-right text-center'}`}>
                    <span className="text-white/30 font-mono text-xs mb-4 block tracking-widest">{event.date}</span>
                    <h3 className="text-2xl font-bold font-mono text-white mb-4 uppercase tracking-tight">{event.title}</h3>
                    <p className="text-white/60 font-light leading-relaxed max-w-sm">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="z-10 w-12 h-12 rounded-full border border-white/10 bg-black flex items-center justify-center text-white shrink-0">
                  <event.icon className="w-5 h-5 text-white/40" />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
