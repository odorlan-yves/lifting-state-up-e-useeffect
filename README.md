# Parte 4 – Reflexão

Quando omitimos o array de dependências do `useEffect`, o efeito é executado após toda renderização do componente. Isso pode causar execuções desnecessárias e, dependendo do código, até loops de renderização. No lifting state up, o estado é movido para o ancestral comum dos componentes que precisam compartilhá-lo. O componente pai controla os dados e os envia para os filhos por meio de props; quando um filho precisa alterar esses dados, recebe uma função do pai e a chama. Assim, os dados fluem para baixo e os eventos fluem para cima, mantendo uma única fonte de verdade.
