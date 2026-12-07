"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AlunosSidebar() {
  const pathname = usePathname();
  const itens = [
    { href: "/alunos", rotulo: "Lista de alunos", ativo: pathname === "/alunos" || (pathname.startsWith("/alunos/") && pathname !== "/alunos/novo") },
    { href: "/alunos/novo", rotulo: "Cadastrar aluno", ativo: pathname === "/alunos/novo" },
  ];
  return (
    <aside className="sidebar" aria-label="Menu de alunos">
      <h2>Alunos</h2>
      {itens.map((i) => (
        <Link key={i.href} href={i.href} className={i.ativo ? "ativo" : ""} aria-current={i.ativo ? "page" : undefined}>
          {i.rotulo}
        </Link>
      ))}
    </aside>
  );
}
