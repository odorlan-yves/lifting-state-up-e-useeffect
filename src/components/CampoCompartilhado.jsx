export default function CampoCompartilhado({ valor, aoAlterar }) {
  return (
    <div>
      <label htmlFor="nome-compartilhado">Digite um texto</label>
      <input id="nome-compartilhado" value={valor} onChange={(e) => aoAlterar(e.target.value)} placeholder="Ex.: estudar React" />
    </div>
  );
}