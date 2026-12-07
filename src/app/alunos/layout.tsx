import AlunosSidebar from "@/components/AlunosSidebar";

export default function AlunosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="area area-alunos alunos-grid">
      <AlunosSidebar />
      <div className="alunos-corpo">{children}</div>
    </div>
  );
}
