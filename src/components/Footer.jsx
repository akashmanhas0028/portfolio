export const Footer = () => {
  return (
    <footer className="border-t border-border px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="font-mono text-xs text-muted text-center md:text-left">
        © 2025 Akash Manhas — Built with ♥ and too much coffee.
      </div>

      <div className="flex gap-6 md:gap-8 font-mono text-xs text-muted">
        <a
          href="https://github.com/akashmanhas0028"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors uppercase tracking-widest"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/akash-manhas-09b67922b/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors uppercase tracking-widest"
        >
          LinkedIn
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors uppercase tracking-widest"
        >
          Twitter
        </a>
        <a
          href="https://dev.to"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors uppercase tracking-widest"
        >
          Dev.to
        </a>
      </div>
    </footer>
  );
};
