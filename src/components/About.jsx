import { useRevealOnScroll } from "../hooks/useAnimations";
import { aboutTags } from "../utils/constants";

export const About = () => {
  useRevealOnScroll();

  return (
    <section id="about" className="section-padding bg-bg">
      <div className="container-max">
        <div className="section-label">About</div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <div className="reveal">
            <div className="relative">
              <div className="aspect-video md:aspect-auto w-full bg-bg3 border border-border overflow-hidden rounded-lg group hover:shadow-2xl transition-all duration-300">
                <img
                  src="images/image.jpeg"
                  alt="Akash Manhas"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-accent to-transparent opacity-12" />
              </div>

              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-20 h-20 md:w-28 md:h-28 border border-accent bg-bg flex flex-col items-center justify-center font-mono text-xs md:text-sm text-accent text-center leading-tight font-bold">
                2 MONTHS
                <br />
                EXP
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="reveal">
            <div className="section-title mb-6">
              Building the
              <br />
              <em>web of tomorrow</em>
            </div>

            <div className="space-y-4 font-mono text-base text-muted leading-relaxed">
              <p>
                I'm a{" "}
                <strong className="text-text">
                  freelance full stack developer
                </strong>{" "}
                based in India, focused on creating high-performance web
                applications that blend great user experience with rock-solid
                engineering.
              </p>

              <p>
                With 1+ year of hands-on experience, I've shipped products
                across e-commerce, SaaS, and AI — always with an obsession for{" "}
                <strong className="text-text">
                  clean code, fast load times, and thoughtful design
                </strong>
                .
              </p>

              <p>
                I work remotely with clients worldwide. If you have an idea and
                need someone to bring it to life — let's talk.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              {aboutTags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
