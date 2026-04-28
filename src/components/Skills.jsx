import { useRevealOnScroll, useScrollNavbar } from "../hooks/useAnimations";
import { skills } from "../utils/constants";
import { useEffect } from "react";

export const Skills = () => {
  useRevealOnScroll();

  useEffect(() => {
    const skillBars = document.querySelectorAll(".skill-bar-fill");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
              const width = bar.dataset.width;
              bar.style.width = width + "%";
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    document.querySelectorAll(".skills-grid").forEach((grid) => {
      observer.observe(grid);
    });
  }, []);

  return (
    <section id="skills" className="section-padding bg-bg2">
      <div className="container-max">
        <div className="section-label">Stack</div>
        <div className="reveal">
          <h2 className="section-title mb-12">
            Core <em>Technologies</em>
          </h2>
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border border border-border reveal">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="skill-card bg-bg2 hover:bg-bg3 p-6 transition-all duration-300"
            >
              <div className="text-2xl mb-3">{skill.icon}</div>
              <h3 className="font-bold text-lg mb-1">{skill.name}</h3>
              <p className="font-mono text-xs text-muted mb-3 uppercase tracking-wider">
                {skill.level}
              </p>
              <div className="w-full h-0.5 bg-border rounded-full overflow-hidden">
                <div
                  className="skill-bar-fill h-full bg-accent transition-all duration-1000 ease-out"
                  data-width={skill.width}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
