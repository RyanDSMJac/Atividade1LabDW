import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1>Endereço não encontrado</h1>
      <p>A página que você procura não existe.</p>
      <Link href="/" className="botao">Voltar ao início</Link>
    </section>
  );
}
