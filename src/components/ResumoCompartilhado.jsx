export default function ResumoCompartilhado({ valor }) {
  return (
    <div>
      <strong>Componente irmão (Resumo)</strong>
      <p>{valor ? valor : "O texto digitado aparecerá aqui."}</p>
    </div>
  );
}