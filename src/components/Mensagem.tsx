export default function Mensagem({ tipo, children }: { tipo: "erro" | "info"; children: React.ReactNode }) {
  return (
    <p className={`msg msg-${tipo}`} role={tipo === "erro" ? "alert" : "status"}>
      {children}
    </p>
  );
}
