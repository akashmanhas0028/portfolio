export const Marquee = () => {
  const items = [
    { icon: "✦", text: "React.js" },
    { icon: "✦", text: "Node.js" },
    { icon: "✦", text: "MongoDB" },
    { icon: "✦", text: "Express.js" },
    { icon: "✦", text: "Tailwind CSS" },
    { icon: "✦", text: "AWS" },
    { icon: "✦", text: "Git" },
  ];

  return (
    <div className="border-y border-border overflow-hidden bg-bg2 py-3">
      <div className="animate-marquee flex gap-12 w-max">
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="font-mono text-sm text-muted uppercase tracking-widest whitespace-nowrap flex items-center gap-3"
          >
            <span className="text-accent">{item.icon}</span>
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
};
