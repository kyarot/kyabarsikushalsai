import { motion } from "framer-motion";
import Masonry from "../animations/Masonry";
import GradientText from "../animations/GradientText";

const galleryItems = [
    {
        id: "1",
        img: "/1.jpg",
        url: "#",
        width: 4852,
        height: 2897,
    },
    {
        id: "2",
        img: "/2.jpg",
        url: "#",
        width: 5273,
        height: 3512,
    },
    {
        id: "3",
        img: "/3.jpg",
        url: "#",
        width: 1601,
        height: 2964,
    },
    {
        id: "4",
        img: "/4.jpg",
        url: "#",
        width: 6711,
        height: 3500,
    },
    {
        id: "5",
        img: "/5.jpg",
        url: "#",
        width: 1760,
        height: 1097,
    }
];

const Gallery = () => {
    return (
        <section id="gallery" className="pt-32 pb-8 relative bg-black overflow-hidden">
            <div className="container relative z-10 px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 max-w-2xl mx-auto"
                >
                    <span className="text-white/40 font-mono text-xs mb-4 block uppercase tracking-[0.3em]">// visual journey</span>
                    <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-8 tracking-tighter uppercase flex items-center justify-center flex-wrap gap-x-4">
                        <GradientText
                            colors={["#545454", "#adadad", "#ffffff"]}
                            animationSpeed={3}
                            showBorder={false}
                            className="inline-block"
                        >
                            MY
                        </GradientText>
                        <span className="text-white/40">GALLERY</span>
                    </h2>
                    <div className="h-1 w-12 bg-white/20 mx-auto" />
                </motion.div>

                <div className="w-full min-h-[800px]">
                    <Masonry
                        items={galleryItems}
                        ease="power3.out"
                        duration={0.6}
                        stagger={0.05}
                        animateFrom="bottom"
                        scaleOnHover
                        hoverScale={0.95}
                        blurToFocus
                        colorShiftOnHover={false}
                    />
                </div>
            </div>
        </section>
    );
};

export default Gallery;
