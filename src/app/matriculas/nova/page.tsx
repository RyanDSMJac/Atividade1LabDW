"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { disciplinas } from "@/data/disciplinas";
import Mensagem from "@/components/Mensagem";

export default function NovaMatricula() {
  const { alunos, cadastrarMatricula } = useApp();
  const router = useRouter();
  const [ra, setRa] = useState("");
  const [curso, setCurso] = useState("");
  const [erro, setErro] = useState("");

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const r = cadastrarMatricula(ra, curso);
    if (r.ok) router.push("/matriculas");
    else setErro(r.erro);
  }

  return (
    <section className="area area-matriculas">
      <h1>Nova matrícula</h1>
      <form onSubmit={enviar} className="form">
        <label>Aluno
          <select value={ra} onChange={(e) => setRa(e.target.value)}>
            <option value="">Selecione um aluno</option>
            {alunos.map((a) => <option key={a.ra} value={a.ra}>{a.ra} – {a.name}</option>)}
          </select>
        </label>
        <label>Disciplina
          <select value={curso} onChange={(e) => setCurso(e.target.value)}>
            <option value="">Selecione uma disciplina</option>
            {disciplinas.map((d) => <option key={d.id} value={d.id}>{d.id} – {d.name}</option>)}
          </select>
        </label>
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
        <div className="acoes">
          <button type="submit" className="botao">Cadastrar matrícula</button>
          <Link href="/matriculas" className="link-voltar">Voltar</Link>
        </div>
      </form>
    </section>
  );
}
