import Hero from "@/components/hero";
import Generator from "@/components/generator";
import Features from "@/components/features";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:py-16">
        <nav className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500" />
            <span className="text-lg font-semibold tracking-tight">
              Alwrity
            </span>
            <span className="ml-1 text-xs font-medium text-indigo-300/80 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
              MVP
            </span>
          </div>
          <a
            href="#gerar"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Começar →
          </a>
        </nav>
        <Hero />
        <Features />
        <Generator />
        <Footer />
      </div>
    </main>
  );
}
