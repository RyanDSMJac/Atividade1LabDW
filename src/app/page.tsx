import Link from "next/link";

export default function Home() {
  return (
    <section>
      <h1>Gestão Acadêmica</h1>
      <p className="lead">
        Consulte e cadastre alunos e matrículas, e veja o catálogo de disciplinas do curso. Os cadastros ficam
        salvos neste navegador.
      </p>
      <div className="atalhos">
        <Link href="/alunos" className="atalho a-alunos"><strong>Alunos</strong><span>Consultar e cadastrar alunos</span></Link>
        <Link href="/disciplinas" className="atalho a-disciplinas"><strong>Disciplinas</strong><span>Ver o catálogo do curso</span></Link>
        <Link href="/matriculas" className="atalho a-matriculas"><strong>Matrículas</strong><span>Consultar e registrar matrículas</span></Link>
      </div>
    </section>
  );
}
