"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import Mensagem from "@/components/Mensagem";

export default function NovoAluno() {
  const { cadastrarAluno } = useApp();
  const router = useRouter();
  const [ra, setRa] = useState("");
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const r = cadastrarAluno(ra, nome);
    if (r.ok) router.push("/alunos");
    else setErro(r.erro);
  }

  return (
    <section>
      <h1>Cadastrar aluno</h1>
      <form onSubmit={enviar} className="form">
        <label>RA
          <input value={ra} onChange={(e) => setRa(e.target.value)} inputMode="numeric" placeholder="Ex.: 258004" />
        </label>
        <label>Nome completo
          <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Maria Souza Lima" />
        </label>
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
        <div className="acoes">
          <button type="submit" className="botao">Cadastrar aluno</button>
          <Link href="/alunos" className="link-voltar">Voltar</Link>
        </div>
      </form>
    </section>
  );
}
