import { useState } from "react";

export default function Formulario({ adicionarTarefa }) {
  const [texto, setTexto] = useState("");

  function enviar(e) {
    e.preventDefault();
    const tarefa = texto.trim();
    if (!tarefa) return;
    adicionarTarefa(tarefa);
    setTexto("");
  }

  return (
    <form onSubmit={enviar}>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Qual tarefa você precisa fazer?" aria-label="Nova tarefa" />
      <button type="submit">Adicionar tarefa</button>
    </form>
  );
}