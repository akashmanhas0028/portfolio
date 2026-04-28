import { useRevealOnScroll } from "../hooks/useAnimations";
import { projects } from "../utils/constants";

export const Projects = () => {
  useRevealOnScroll();

  return (
    <section id="projects" className="section-padding bg-bg">
      <div className="container-max">
        <div className="section-label">Projects</div>
        <div className="reveal mb-12">
          <h2 className="section-title">
            Selected <em>Work</em>
          </h2>
        </div>

        <div className="space-y-0">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="reveal project-row border-b border-border last:border-b-0 cursor-pointer transition-all duration-200 hover:bg-bg3/50 group"
              onClick={() => window.open(project.link, "_blank")}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-6 px-4">
                {/* Project Number */}
                <div className="font-mono text-xs md:text-sm text-muted md:col-span-1">
                  {project.number}
                </div>

                {/* Project Info */}
                <div className="md:col-span-9">
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                    {project.subtitle && (
                      <span className="text-accent ml-2">
                        {project.subtitle}
                      </span>
                    )}
                  </h3>

                  <p className="font-mono text-sm md:text-base text-muted mb-4 leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-xs px-3 py-1 bg-bg3 text-muted rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Link */}
                <div className="md:col-span-2 flex items-start">
                  <a
                    href={project.link}
                    className="font-mono text-sm text-muted hover:text-accent transition-colors flex items-center gap-1 group/link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live Demo
                    <span className="group-hover/link:translate-x-1 transition-transform">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
