const features = [
  {
    title: "Blog Post",
    desc: "Artigos completos com intro, seções e CTA final.",
    icon: "✍️",
  },
  {
    title: "LinkedIn",
    desc: "Posts curtos, com hook forte e tom profissional.",
    icon: "💼",
  },
  {
    title: "Instagram",
    desc: "Legendas curtas com emojis e hashtags relevantes.",
    icon: "📸",
  },
  {
    title: "Twitter/X",
    desc: "Threads e posts únicos otimizados para engajamento.",
    icon: "🐦",
  },
];

export default function Features() {
  return (
    <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
      {features.map((f) => (
        <div
          key={f.title}
          className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-indigo-500/30 transition-colors"
        >
          <div className="text-2xl mb-3">{f.icon}</div>
          <div className="font-semibold text-sm mb-1">{f.title}</div>
          <div className="text-xs text-slate-400 leading-relaxed">
            {f.desc}
          </div>
        </div>
      ))}
    </section>
  );
}
