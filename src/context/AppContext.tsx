"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { alunos as alunosIniciais, type Aluno } from "@/data/alunos";
import { matriculas as matriculasIniciais, type Matricula } from "@/data/matriculas";
import { disciplinas } from "@/data/disciplinas";

const STORAGE_KEY = "gestao-academica:v1";

type Resultado = { ok: true } | { ok: false; erro: string };

type AppContextType = {
  alunos: Aluno[];
  matriculas: Matricula[];
  pronto: boolean;
  cadastrarAluno: (ra: string, nome: string) => Resultado;
  cadastrarMatricula: (ra: string, cursoId: string) => Resultado;
};

const AppContext = createContext<AppContextType | null>(null);

function salvar(alunos: Aluno[], matriculas: Matricula[]): Resultado {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ alunos, matriculas }));
    return { ok: true };
  } catch {
    return { ok: false, erro: "Não foi possível salvar os dados no navegador. O cadastro não foi concluído." };
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [alunos, setAlunos] = useState<Aluno[]>(alunosIniciais);
  const [matriculas, setMatriculas] = useState<Matricula[]>(matriculasIniciais);
  const [pronto, setPronto] = useState(false);

  // no primeiro acesso usa os arquivos de data/ depois usa o que está salvo no navegador
  useEffect(() => {
    try {
      const bruto = localStorage.getItem(STORAGE_KEY);
      if (bruto) {
        const dados = JSON.parse(bruto);
        if (Array.isArray(dados.alunos) && Array.isArray(dados.matriculas)) {
          setAlunos(dados.alunos);
          setMatriculas(dados.matriculas);
        }
      } else {
        salvar(alunosIniciais, matriculasIniciais);
      }
    } catch {
    }
    setPronto(true);
  }, []);

  const cadastrarAluno = useCallback(
    (raTexto: string, nomeTexto: string): Resultado => {
      const raLimpo = raTexto.trim();
      const nome = nomeTexto.trim().replace(/\s+/g, " ");
      if (!/^\d+$/.test(raLimpo) || Number(raLimpo) <= 0) return { ok: false, erro: "Informe um RA com apenas números." };
      if (nome.length < 3) return { ok: false, erro: "Informe o nome completo do aluno." };
      const ra = Number(raLimpo);
      if (alunos.some((a) => a.ra === ra)) return { ok: false, erro: `O RA ${ra} já está cadastrado.` };
      const novos = [...alunos, { ra, name: nome }];
      const r = salvar(novos, matriculas);
      if (r.ok) setAlunos(novos);
      return r;
    },
    [alunos, matriculas]
  );

  const cadastrarMatricula = useCallback(
    (raTexto: string, cursoTexto: string): Resultado => {
      if (!raTexto) return { ok: false, erro: "Selecione um aluno." };
      if (!cursoTexto) return { ok: false, erro: "Selecione uma disciplina." };
      const ra = Number(raTexto);
      const id = Number(cursoTexto);
      if (!alunos.some((a) => a.ra === ra)) return { ok: false, erro: "Aluno não encontrado." };
      if (!disciplinas.some((d) => d.id === id)) return { ok: false, erro: "Disciplina não encontrada." };
      if (matriculas.some((m) => m.student_ra === ra && m.course_id === id))
        return { ok: false, erro: "Este aluno já está matriculado nesta disciplina." };
      const novas = [...matriculas, { student_ra: ra, course_id: id }];
      const r = salvar(alunos, novas);
      if (r.ok) setMatriculas(novas);
      return r;
    },
    [alunos, matriculas]
  );

  return (
    <AppContext.Provider value={{ alunos, matriculas, pronto, cadastrarAluno, cadastrarMatricula }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp deve ser usado dentro de AppProvider");
  return ctx;
}
