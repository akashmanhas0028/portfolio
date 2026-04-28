import { useRevealOnScroll } from "../hooks/useAnimations";

export const Hero = () => {
  useRevealOnScroll();

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-end pb-24 pt-32 section-padding relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: `linear-gradient(var(--tw-border-color) 1px, transparent 1px), linear-gradient(90deg, var(--tw-border-color) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 0%, black 30%, transparent 100%)",
        }}
      />

      <div className="container-max relative z-10">
        <div className="section-label mb-6 stagger-container">
          <span>Full Stack Developer · Available for Work</span>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tight leading-none mb-8 stagger-container">
          <span className="block bg-gradient-to-r from-text via-accent to-text bg-clip-text text-transparent animate-pulse">
            Akash
          </span>
          <br />
          <em className="font-serif italic font-normal text-accent not-italic drop-shadow-lg">
            Manhas
          </em>
        </h1>

        <p className="font-mono text-base md:text-lg text-muted max-w-2xl mb-8 leading-relaxed stagger-container">
          I build fast, scalable, and beautifully crafted web applications —
          from pixel-perfect UIs to robust backends. MERN · Next.js ·
          TypeScript.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-12 stagger-container">
          <a href="#projects" className="btn-primary text-center">
            View Projects
          </a>
          <a href="#contact" className="btn-ghost text-center">
            Get in Touch
          </a>
        </div>

        <div className="font-mono text-xs uppercase tracking-widest text-muted flex items-center gap-3 stagger-container">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Available for remote · Based in India
        </div>
      </div>
    </section>
  );
};
