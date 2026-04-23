import { NextRequest } from "next/server";

type Format = "blog" | "linkedin" | "instagram" | "twitter";

const templates: Record<Format, (topic: string) => string> = {
  blog: (t) => `# ${t}

## Introdução

Quando falamos em "${t}", a maioria das pessoas pensa em soluções complexas. Mas a verdade é que começar é muito mais simples do que parece — e é exatamente sobre isso que vamos conversar aqui.

## Por que isso importa

Existem três razões principais:

1. **Contexto de mercado** — o cenário mudou rápido nos últimos anos.
2. **Custo de oportunidade** — cada dia sem agir é um dia sem resultado.
3. **Vantagem competitiva** — quem entende primeiro, sai na frente.

## Como aplicar na prática

Comece pequeno. Escolha um caso concreto, teste, meça e itere. Documente o que funcionou e o que não funcionou.

## Conclusão

"${t}" não precisa ser um bicho de sete cabeças. Com foco e consistência, os resultados aparecem. Bora começar?`,

  linkedin: (t) => `Todo mundo fala sobre ${t.toLowerCase()}.

Mas quase ninguém faz direito.

Nos últimos meses eu testei diferentes abordagens e aprendi 3 coisas:

→ Começar pequeno vale mais que planejar grande
→ Consistência bate perfeição toda vez
→ Dado sem contexto é só número

Se você tá começando agora com ${t.toLowerCase()}, meu conselho é: escolhe um experimento pequeno pra essa semana e mede o resultado.

O que você tá testando hoje? 👇

#produtividade #carreira #aprendizado`,

  instagram: (t) => `✨ ${t}

Quer saber o segredo? Salva esse post 📌

→ Passo 1: entenda o contexto
→ Passo 2: teste no pequeno
→ Passo 3: escale o que funciona

Comenta aqui se faz sentido pra você 💬

.
.
.
#${t.toLowerCase().replace(/\s+/g, "")} #dica #conteudo #marketingdigital #empreendedorismo`,

  twitter: (t) => `${t} em 3 bullets:

• começar pequeno > planejar grande
• consistência > perfeição
• dado sem contexto = zero

thread abaixo 🧵`,
};

export async function POST(request: NextRequest) {
  try {
    const { topic, format } = (await request.json()) as {
      topic?: string;
      format?: Format;
    };

    if (!topic || !format || !templates[format]) {
      return Response.json(
        { error: "topic e format são obrigatórios" },
        { status: 400 }
      );
    }

    await new Promise((r) => setTimeout(r, 600));

    return Response.json({ content: templates[format](topic.trim()) });
  } catch {
    return Response.json({ error: "Erro ao processar" }, { status: 500 });
  }
}
