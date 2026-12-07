import type { Metadata } from "next";
import Link from "next/link";
import { AppProvider } from "@/context/AppContext";
import MainNav from "@/components/MainNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gestão Acadêmica",
  description: "Consulta e cadastro de alunos e matrículas, e consulta de disciplinas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppProvider>
          <header className="topo">
            <Link href="/" className="marca">Gestão Acadêmica</Link>
            <MainNav />
          </header>
          <main className="conteudo">{children}</main>
          <footer className="rodape">Gestão Acadêmica · dados mantidos neste navegador</footer>
        </AppProvider>
      </body>
    </html>
  );
}
