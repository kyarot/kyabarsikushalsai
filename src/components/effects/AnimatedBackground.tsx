import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseOpacity: number;
      opacity: number;
      twinkleSpeed: number;
      phase: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      // Increased particle count for "sparkly" effect
      const particleCount = Math.floor(window.innerWidth / 10);

      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() < 0.8 ? Math.random() * 1 + 0.5 : Math.random() * 2 + 1; // Varied sizes
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size: size,
          baseOpacity: Math.random() * 0.5 + 0.2,
          opacity: 0,
          twinkleSpeed: Math.random() * 0.05 + 0.01,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.phase += particle.twinkleSpeed;

        // Twinkle effect
        particle.opacity = particle.baseOpacity + Math.sin(particle.phase) * 0.3;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        // Using distinct sparkly color - white/pinkish
        ctx.fillStyle = `hsla(180, 100%, 70%, ${Math.max(0, particle.opacity)})`;
        ctx.fill();

        // Extra "shine" for larger particles
        if (particle.size > 1.5) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = "hsla(180, 100%, 60%, 0.8)";
        } else {
          ctx.shadowBlur = 0;
        }
      });

      // Connect particles heavily for that "constellation" network look
      ctx.shadowBlur = 0; // Reset for lines
      particles.forEach((p1, i) => {
        // Optimization: Check fewer pairs or use a spatial grid if too slow, but fine for < 200 particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 10000) { // distance < 100
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (1 - Math.sqrt(distSq) / 100) * 0.15;
            ctx.strokeStyle = `hsla(180, 80%, 60%, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    createParticles();
    animate();

    window.addEventListener("resize", () => {
      resize();
      createParticles();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/0 via-slate-900/80 to-slate-950/90">
      {/* Deep Space Gradient Base */}
      <div className="absolute inset-0 bg-background/80" />

      {/* Canvas for sparkly particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10"
      />

      {/* Enhanced Floating Aurora/Glow Orbs */}
      <motion.div
        animate={{
          x: [0, 100, 50, 0],
          y: [0, 50, 100, 0],
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-20 -left-20 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[130px] mix-blend-screen"
      />
    </div>
  );
};

export default AnimatedBackground;
