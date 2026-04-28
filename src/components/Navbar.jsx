import { useScrollNavbar } from "../hooks/useAnimations";

export const Navbar = () => {
  const isScrolled = useScrollNavbar();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-300 ${
        isScrolled
          ? "bg-bg/92 backdrop-blur-2xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="font-mono text-sm uppercase tracking-widest text-accent">
        // akash.dev
      </div>

      <ul className="hidden md:flex gap-10 font-mono text-xs uppercase tracking-widest text-muted">
        <li>
          <a href="#about" className="hover:text-text transition-colors">
            About
          </a>
        </li>
        <li>
          <a href="#skills" className="hover:text-text transition-colors">
            Skills
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-text transition-colors">
            Projects
          </a>
        </li>
        <li>
          <a href="#experience" className="hover:text-text transition-colors">
            Experience
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-text transition-colors">
            Contact
          </a>
        </li>
      </ul>

      <a href="#contact" className="btn-primary hidden md:block">
        Hire Me
      </a>
    </nav>
  );
};
