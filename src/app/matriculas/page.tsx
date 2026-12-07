"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { alunos as _x } from "@/data/alunos";
import { disciplinas } from "@/data/disciplinas";
import Mensagem from "@/components/Mensagem";

export default function MatriculasPage() {
  const { alunos, matriculas } = useApp();
  void _x;
  return (
    <section className="area area-matriculas">
      <div className="cabecalho-pagina">
        <h1>Matrículas</h1>
        <Link href="/matriculas/nova" className="botao">Nova matrícula</Link>
      </div>
      <p className="total">Total de matrículas: <strong>{matriculas.length}</strong></p>
      {matriculas.length === 0 ? (
        <Mensagem tipo="info">Nenhuma matrícula cadastrada. Use “Nova matrícula” para registrar a primeira.</Mensagem>
      ) : (
        <div className="tabela-wrap">
          <table>
            <thead>
              <tr><th>RA</th><th>Aluno</th><th>Disciplina</th></tr>
            </thead>
            <tbody>
              {matriculas.map((m) => (
                <tr key={`${m.student_ra}-${m.course_id}`}>
                  <td>{m.student_ra}</td>
                  <td>{alunos.find((a) => a.ra === m.student_ra)?.name ?? "Aluno não encontrado"}</td>
                  <td>{disciplinas.find((d) => d.id === m.course_id)?.name ?? "Disciplina não encontrada"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
