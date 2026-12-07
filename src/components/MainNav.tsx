"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const itens = [
  { href: "/", rotulo: "Início", area: "inicio" },
  { href: "/alunos", rotulo: "Alunos", area: "alunos" },
  { href: "/disciplinas", rotulo: "Disciplinas", area: "disciplinas" },
  { href: "/matriculas", rotulo: "Matrículas", area: "matriculas" },
];

export default function MainNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navegação principal" className="main-nav">
      {itens.map((i) => {
        const ativo = i.href === "/" ? pathname === "/" : pathname === i.href || pathname.startsWith(i.href + "/");
        return (
          <Link key={i.href} href={i.href} data-area={i.area} aria-current={ativo ? "page" : undefined} className={ativo ? "ativo" : ""}>
            {i.rotulo}
          </Link>
        );
      })}
    </nav>
  );
}
