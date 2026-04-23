"use client";

import { useState } from "react";

type Format = "blog" | "linkedin" | "instagram" | "twitter";

const formats: { id: Format; label: string }[] = [
  { id: "blog", label: "Blog Post" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "instagram", label: "Instagram" },
  { id: "twitter", label: "Twitter/X" },
];

export default function Generator() {
  const [topic, setTopic] = useState("");
  const [format, setFormat] = useState<Format>("blog");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!topic.trim()) {
      setError("Escreva um tópico primeiro.");
      return;
    }
    setError("");
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, format }),
      });
      if (!res.ok) throw new Error("Falha ao gerar conteúdo");
      const data = await res.json();
      setOutput(data.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
  }

  return (
    <section id="gerar" className="scroll-mt-8">
      <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold tracking-tight">
            Gerador de conteúdo
          </h2>
          <span className="text-xs text-slate-500">Mock · sem API key</span>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-slate-300">
              Sobre o que você quer escrever?
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Ex: Como escolher um CRM para pequenas empresas"
              className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--border)] focus:border-indigo-500/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-slate-300">
              Formato
            </label>
            <div className="flex flex-wrap gap-2">
              {formats.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormat(f.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    format === f.id
                      ? "bg-indigo-500 border-indigo-500 text-white"
                      : "bg-[var(--background)] border-[var(--border)] text-slate-300 hover:border-indigo-500/40"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
          >
            {loading ? "Gerando..." : "Gerar conteúdo →"}
          </button>
        </div>

        {output && (
          <div className="mt-8 pt-6 border-t border-[var(--border)]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-300">
                Resultado
              </h3>
              <button
                onClick={handleCopy}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
              >
                Copiar
              </button>
            </div>
            <div className="rounded-lg bg-[var(--background)] border border-[var(--border)] p-5 text-sm leading-relaxed whitespace-pre-wrap text-slate-200">
              {output}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
