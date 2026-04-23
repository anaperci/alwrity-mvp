export default function Hero() {
  return (
    <section className="text-center max-w-3xl mx-auto mb-20">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-300 mb-6">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
        Inspirado no ALwrity · Open Source
      </div>
      <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6 leading-[1.05]">
        Crie conteúdo com{" "}
        <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
          IA
        </span>
        <br />
        em segundos.
      </h1>
      <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
        Gerador de conteúdo MVP para blog, LinkedIn e redes sociais. Descreva
        seu tópico, escolha o formato e receba um rascunho pronto pra editar.
      </p>
    </section>
  );
}
