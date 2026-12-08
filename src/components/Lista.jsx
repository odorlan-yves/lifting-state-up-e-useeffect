export default function Lista({ tarefas, alternarTarefa, removerTarefa }) {
  if (tarefas.length === 0) return <p className="muted">Nenhuma tarefa cadastrada. Adicione a primeira!</p>;

  return (
    <ul className="task-list">
      {tarefas.map((tarefa) => (
        <li className={`task ${tarefa.concluida ? "done" : ""}`} key={tarefa.id}>
          <input type="checkbox" checked={tarefa.concluida} onChange={() => alternarTarefa(tarefa.id)} aria-label={`Concluir ${tarefa.texto}`} />
          <span>{tarefa.texto}</span>
          <button className="remove" onClick={() => removerTarefa(tarefa.id)} aria-label={`Remover ${tarefa.texto}`}>Remover</button>
        </li>
      ))}
    </ul>
  );
}