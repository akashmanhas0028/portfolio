import { useRevealOnScroll } from "../hooks/useAnimations";
import { experience } from "../utils/constants";

export const Experience = () => {
  useRevealOnScroll();

  return (
    <section id="experience" className="section-padding bg-bg">
      <div className="container-max">
        <div className="section-label">Experience</div>
        <div className="reveal mb-12">
          <h2 className="section-title">
            Work <em>History</em>
          </h2>
        </div>

        <div className="space-y-0">
          {experience.map((item, index) => (
            <div
              key={item.id}
              className="reveal border-b border-border py-8 px-4 md:px-0 last:border-b-0"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
                {/* Meta Info */}
                <div className="md:col-span-1">
                  <p className="font-mono text-xs text-muted mb-2 uppercase tracking-widest">
                    {item.period}
                  </p>
                  <p className="font-mono text-xs font-bold text-accent uppercase tracking-widest">
                    {item.type}
                  </p>
                </div>

                {/* Body Info */}
                <div className="md:col-span-3">
                  <h3 className="text-xl md:text-2xl font-bold mb-1">
                    {item.role}
                  </h3>
                  <p className="font-mono text-sm text-muted mb-3">
                    {item.company}
                  </p>
                  <p className="font-mono text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
