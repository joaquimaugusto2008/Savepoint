import type { Metadata } from "next";
import { Chakra_Petch, Figtree } from "next/font/google";
import Header from "@/components/Header";
import ScrollFx from "@/components/ScrollFx";
import "./globals.css";

const titulo = Chakra_Petch({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-title" });
const texto = Figtree({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  title: { default: "Save Point: tudo sobre o seu próximo jogo", template: "%s | Save Point" },
  description:
    "Onde comprar, história, personagens, requisitos e guias de platina. Descubra se o jogo roda no seu PC.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        <ScrollFx />
        <Header />
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <span>
              <b>Save Point</b> · versão 0.1
            </span>
            <span>
              Dados e imagens de jogos:{" "}
              <a href="https://rawg.io" target="_blank" rel="noopener noreferrer">RAWG</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
