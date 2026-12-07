# Save Point

Site de jogos: catálogo por plataforma, página de cada jogo, "Roda no meu PC?" e guias de platina.
Feito com **Next.js 16 + React 19 + TypeScript**. Dados e imagens oficiais vêm da **RAWG** (rawg.io).

---

## 1. Rodar no seu PC (Windows)

1. Instale o **Node.js LTS** em https://nodejs.org (aceite as opções padrão).
2. Abra esta pasta (`Documentos\SavePoint`) no **VS Code**.
3. Abra o terminal do VS Code (menu *Terminal > New Terminal*) e rode:

   ```
   npm install
   npm run dev
   ```

4. Abra http://localhost:3000 no navegador.

Sem configurar nada, o site roda em **modo de exemplo**, com os 18 jogos de `src/data/jogos.ts`.
Quando você salva um arquivo, a página atualiza sozinha.

## 2. Ligar a RAWG (jogos e imagens reais)

A RAWG é gratuita e o cadastro é só com e-mail.

1. Acesse https://rawg.io/apidocs e clique em **Get API Key**.
2. Crie sua conta (ou entre) e preencha o formulário do app (nome: `Save Point`, site: `http://localhost:3000` por enquanto).
3. Copie a **API Key** que aparece no painel.
4. Na pasta do projeto, copie `.env.example` para um arquivo novo chamado **`.env.local`** e preencha:

   ```
   RAWG_API_KEY=sua_chave
   ```

5. Pare o servidor (Ctrl+C) e rode `npm run dev` de novo.

> Nunca envie o `.env.local` para o GitHub. Ele já está no `.gitignore`.

**Regras da RAWG no plano gratuito:** até 20.000 requisições por mês e um link para rawg.io em toda página que usa os dados (já está no rodapé). As respostas ficam em cache por 1 hora, então o consumo é baixo.

Se a RAWG falhar por qualquer motivo, o site volta sozinho para os dados de exemplo e mostra o erro no terminal.

## 3. Como o projeto está organizado

Comparando com um projeto Java:

| Next.js | Equivalente no Java |
|---|---|
| `package.json` | `pom.xml` (dependências e scripts) |
| `npm install` / `npm run dev` | `mvn install` / rodar a aplicação |
| `src/app/**/page.tsx` | Cada pasta é uma rota, como um `@GetMapping` |
| `src/lib/games.ts` | Uma classe *Service* |
| `src/lib/rawg.ts` | Um *client* de API externa |
| `src/lib/types.ts` | Classes de modelo / DTOs |
| `src/data/*.ts` | Dados fixos, como um `data.sql` |

```
src/
  app/
    page.tsx                  -> /                 (início)
    jogos/page.tsx            -> /jogos            (catálogo, ?plataforma=ps5&busca=gta)
    jogos/[slug]/page.tsx     -> /jogos/elden-ring (página do jogo)
    roda/page.tsx             -> /roda             (Roda no meu PC?)
    platina/page.tsx          -> /platina          (lista de guias)
    platina/[slug]/page.tsx   -> /platina/elden-ring
    noticias/page.tsx         -> /noticias
    layout.tsx                -> cabeçalho e rodapé de todas as páginas
    globals.css               -> visual do site
  components/                 -> pedaços reutilizáveis (card, busca, cabeçalho...)
  lib/                        -> RAWG, acesso aos jogos e tipos
  data/
    jogos.ts                  -> textos em português (substituem os da RAWG, que vêm em inglês)
    requisitos.ts             -> requisitos de PC por jogo
    hardware.ts               -> tabela de desempenho de CPUs e GPUs
    platina.ts                -> guias de platina (escritos por você)
```

**Server vs. Client Components:** por padrão, os componentes rodam no servidor e mandam HTML pronto, o que é ótimo para o Google.
Os arquivos que começam com `"use client"` rodam no navegador. É o caso do `Checker.tsx` (o teste de PC) e do `NavLinks.tsx`.

## 4. Como adicionar conteúdo

- **Guia de platina:** adicione uma entrada em `src/data/platina.ts` usando o *slug* do jogo, que é o final do endereço do jogo na RAWG, como `elden-ring` em rawg.io/games/elden-ring. Os 8 guias atuais são rascunhos: revise antes de publicar.
- **Requisitos de PC:** adicione em `src/data/requisitos.ts`. Os nomes de CPU e GPU precisam existir em `src/data/hardware.ts`.
- **Descrição em português:** adicione o jogo em `src/data/jogos.ts` com o mesmo slug da RAWG.

> Confira na RAWG os slugs de `minecraft`, `resident-evil-4` e `grand-theft-auto-vi`. Se forem diferentes, ajuste nos três arquivos de `src/data`.

## 5. Próximas fases

- [x] **Fase 1:** catálogo, página do jogo, Roda no meu PC?, platina e destaque de lançamento
- [ ] **Fase 2:** login e cadastro (Supabase), lista de desejos
- [ ] **Fase 3:** preços e alertas de promoção (IsThereAnyDeal, Steam, Amazon afiliados)
- [ ] **Fase 4:** vídeos do YouTube (e lives da Twitch, que exige telefone na conta) na página do jogo
- [ ] **Fase 5:** notícias
- [ ] **Publicar:** GitHub + Vercel, com domínio próprio
