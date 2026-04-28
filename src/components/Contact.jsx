import { useRevealOnScroll } from "../hooks/useAnimations";
import { useState } from "react";

export const Contact = () => {
  useRevealOnScroll();
  const [formStatus, setFormStatus] = useState("Send Message");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("Message Sent ✓");
    setTimeout(() => {
      setFormStatus("Send Message");
    }, 3000);
  };

  return (
    <section id="contact" className="section-padding bg-bg2">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Side */}
          <div className="reveal">
            <div className="section-label">Contact</div>
            <h2 className="text-5xl md:text-6xl font-black uppercase leading-tight tracking-tight mb-8">
              Let's
              <br />
              <em className="font-serif italic font-normal text-accent">
                build
              </em>
              <br />
              together.
            </h2>

            <div className="space-y-6 mt-8">
              <div className="flex items-start gap-4 font-mono text-sm text-muted hover:text-accent transition-colors">
                <span className="text-accent mt-1">@</span>
                <a
                  href="mailto:akashmanhas038@gmail.com"
                  className="hover:underline"
                >
                  akashmanhas038@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-4 font-mono text-sm text-muted hover:text-accent transition-colors">
                <span className="text-accent mt-1">↗</span>
                <a
                  href="https://www.linkedin.com/in/akash-manhas-09b67922b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn: akash_manhas
                </a>
              </div>

              <div className="flex items-start gap-4 font-mono text-sm text-muted hover:text-accent transition-colors">
                <span className="text-accent mt-1">⌥</span>
                <a
                  href="https://github.com/akashmanhas0028"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GitHub: akash_manhas
                </a>
              </div>

              <div className="flex items-center gap-4 font-mono text-sm text-muted">
                <span className="text-accent">◎</span>
                <span>Responds within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="reveal">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-bg3 border border-border text-text font-mono text-sm outline-none transition-colors focus:border-accent"
                  required
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-bg3 border border-border text-text font-mono text-sm outline-none transition-colors focus:border-accent"
                  required
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">
                  Project Brief
                </label>
                <textarea
                  placeholder="Tell me about your project…"
                  rows="6"
                  className="w-full px-4 py-3 bg-bg3 border border-border text-text font-mono text-sm outline-none transition-colors focus:border-accent resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-accent text-black font-mono text-sm uppercase tracking-widest font-bold transition-all duration-200 hover:bg-accent2 hover:shadow-lg"
              >
                {formStatus} →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
