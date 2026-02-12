import { motion } from "framer-motion";
import MagicBento from "../animations/MagicBento";
import GradientText from "../animations/GradientText";

const servicesData = [
    {
        color: '#0a0a0a',
        title: 'Agentic AI Systems',
        description: 'Designing decision-driven outbound systems and state-based AI decision loops for complex task automation and explainable reasoning.',
        label: 'Intelligence'
    },
    {
        color: '#0a0a0a',
        title: 'Full Stack Platforms',
        description: 'Building interactive learning portals and unified management systems using React, Node, and MongoDB for seamless user experiences.',
        label: 'Engineering'
    },
    {
        color: '#0a0a0a',
        title: 'Multilingual AI',
        description: 'Integrating Bhashini API, Vertex AI, and TTS/OCR for inclusive, accessible, and high-performance digital digital solutions.',
        label: 'Accessibility'
    },
    {
        color: '#0a0a0a',
        title: 'Cloud Architecture',
        description: 'Architecting scalable systems on GCP and Firebase with layered, non-redundant database designs and high availability.',
        label: 'Infrastructure'
    },
    {
        color: '#0a0a0a',
        title: 'Conversational UX',
        description: 'Crafting intuitive, context-aware message generation and AI-guided conversational flows for immersive engagement.',
        label: 'Interaction'
    },
    {
        color: '#0a0a0a',
        title: 'Performance & Optimization',
        description: 'Implementing AI caching and efficient reasoning loops to reduce latency and enhance reliability in real-time applications.',
        label: 'Performance'
    },
    {
        color: '#0a0a0a',
        title: 'Model Fine-Tuning',
        description: 'Customizing Large Language Models for domain-specific tasks, ensuring high precision and context-accurate outputs.',
        label: 'Specialization'
    },
    {
        color: '#0a0a0a',
        title: 'System Integration',
        description: 'Connecting diverse REST APIs and third-party services into unified, robust, and maintainable software ecosystems.',
        label: 'Connectivity'
    }
];

const Services = () => {
    return (
        <section id="services" className="py-32 relative bg-black">
            <div className="container relative z-10 px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 max-w-2xl mx-auto"
                >
                    <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// core expertise</span>
                    <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
                        <GradientText
                            colors={["#545454", "#adadad", "#ffffff"]}
                            animationSpeed={3}
                            showBorder={false}
                            className="inline-block"
                        >
                            Core
                        </GradientText>
                        <span className="text-white/40">Competencies</span>
                    </h2>
                    <div className="h-1 w-12 bg-white/20 mx-auto" />
                </motion.div>

                <div className="flex justify-center w-full">
                    <MagicBento
                        cards={servicesData}
                        textAutoHide={false}
                        enableStars={true}
                        enableSpotlight={true}
                        enableBorderGlow={true}
                        enableTilt={false} // Disabled tilt effect
                        enableMagnetism={true}
                        clickEffect={true}
                        spotlightRadius={200} // Reduced radius
                        particleCount={8} // Reduced particle density
                        glowColor="150, 150, 150" // Lowered brightness from 255
                    />
                </div>
            </div>
        </section>
    );
};

export default Services;
