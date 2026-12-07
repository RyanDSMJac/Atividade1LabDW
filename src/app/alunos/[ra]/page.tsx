"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { disciplinas } from "@/data/disciplinas";

export default function AlunoDetalhe() {
  const { ra } = useParams<{ ra: string }>();
  const { alunos, matriculas, pronto } = useApp();
  if (!pronto) return <p>Carregando…</p>;

  const aluno = alunos.find((a) => String(a.ra) === ra);
  if (!aluno) {
    return (
      <section>
        <h1>Aluno não encontrado</h1>
        <p>Não existe aluno com o RA {ra}.</p>
        <Link href="/alunos" className="botao">Voltar à listagem</Link>
      </section>
    );
  }
  const cursos = matriculas
    .filter((m) => m.student_ra === aluno.ra)
    .map((m) => disciplinas.find((d) => d.id === m.course_id))
    .filter((d) => d !== undefined);

  return (
    <section>
      <h1>{aluno.name}</h1>
      <dl className="dados">
        <dt>RA</dt><dd>{aluno.ra}</dd>
        <dt>Nome completo</dt><dd>{aluno.name}</dd>
        <dt>Disciplinas matriculadas</dt><dd>{cursos.length}</dd>
      </dl>
      {cursos.length > 0 && (
        <ul className="simples">{cursos.map((d) => <li key={d.id}>{d.name}</li>)}</ul>
      )}
      <Link href="/alunos" className="link-voltar">Voltar à listagem</Link>
    </section>
  );
}
