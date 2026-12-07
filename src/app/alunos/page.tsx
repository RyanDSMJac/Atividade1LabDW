"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function AlunosPage() {
  const { alunos } = useApp();
  return (
    <section>
      <h1>Alunos</h1>
      <p className="total">Total de alunos: <strong>{alunos.length}</strong></p>
      <ul className="lista">
        {alunos.map((a) => (
          <li key={a.ra}>
            <Link href={`/alunos/${a.ra}`}>
              <span>{a.name}</span>
              <span className="ra">RA {a.ra}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
