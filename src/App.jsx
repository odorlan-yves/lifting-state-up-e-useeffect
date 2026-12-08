import { useEffect, useState } from "react";
import CampoCompartilhado from "./components/CampoCompartilhado.jsx";
import ResumoCompartilhado from "./components/ResumoCompartilhado.jsx";
import Formulario from "./components/Formulario.jsx";
import Lista from "./components/Lista.jsx";
import TempoAberto from "./components/TempoAberto.jsx";

export default function App() {
  const [textoCompartilhado, setTextoCompartilhado] = useState("");
  const [tarefas, setTarefas] = useState([]);

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;
  const concluidas = tarefas.length - pendentes;

  useEffect(() => {
    document.title = `${pendentes} tarefas pendentes`;
  }, [pendentes]);

  function adicionarTarefa(texto) {
    setTarefas((listaAtual) => [
      ...listaAtual,
      { id: Date.now(), texto, concluida: false }
    ]);
  }

  function alternarTarefa(id) {
    setTarefas((listaAtual) => listaAtual.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ));
  }

  function removerTarefa(id) {
    setTarefas((listaAtual) => listaAtual.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <main className="container">
      <header>
        <h1>Gerenciador de tarefas</h1>
        <p className="subtitle">Organize suas atividades e acompanhe seu progresso.</p>
      </header>

      <section className="panel">
        <h2>Parte 1 – Lifting State Up</h2>
        <p className="muted">O estado fica no componente pai (App) e é compartilhado com dois componentes irmãos por meio de props.</p>
        <div className="shared-grid">
          <CampoCompartilhado valor={textoCompartilhado} aoAlterar={setTextoCompartilhado} />
          <ResumoCompartilhado valor={textoCompartilhado} />
        </div>
      </section>

      <section className="panel">
        <h2>Parte 2 – Miniprojeto: tarefas</h2>
        <Formulario adicionarTarefa={adicionarTarefa} />
      </section>

      <section className="panel">
        <h2>Minhas tarefas</h2>
        <div className="stats" style={{ marginBottom: 16 }}>
          <div className="stat">{pendentes} pendentes</div>
          <div className="stat">{concluidas} concluídas</div>
          <div className="stat">{tarefas.length} no total</div>
        </div>
        <Lista tarefas={tarefas} alternarTarefa={alternarTarefa} removerTarefa={removerTarefa} />
      </section>

      <section className="panel">
        <h2>Parte 3 – Tempo de página aberta</h2>
        <p className="muted">O cronômetro usa setInterval e limpa o intervalo quando o componente é desmontado.</p>
        <TempoAberto />
      </section>
    </main>
  );
}