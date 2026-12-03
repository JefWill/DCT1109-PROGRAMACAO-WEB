# DCT1109 - PROGRAMAÇÃO WEB

Repositório contendo as receitas práticas desenvolvidas para a disciplina **DCT1109 - Programação Web**.

---

## GitHub Pages

Acesse a página principal com a navegação interativa de todas as receitas diretamente pelo navegador:

### 🔗 **[Portal de Receitas no GitHub Pages](https://jefwill.github.io/DCT1109-PROGRAMACAO-WEB/)**

---

## Estrutura de Diretórios e Receitas

| Receita              | Descrição                                                                                                                        |             Link do Código             |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------: |
| **Página Principal** | Portal com links e interface para todas as receitas                                                                              |       [index.html](./index.html)       |
| **Receita 3**        | Introdução à manipulação da árvore DOM e eventos no navegador                                                                    | [receita 3/](./receita%203/index.html) |
| **Receita 4**        | Estruturação e invocação de funções JavaScript                                                                                   | [Receita 4/](./Receita%204/index.html) |
| **Receita 5**        | Utilização de Arrow Functions, manipulação de arrays (`map`) e JSON                                                              | [Receita 5/](./Receita%205/index.html) |
| **Receita 6**        | Construção de tabelas dinâmicas com parâmetros default para ID, cabeçalhos e propriedades                                        | [Receita 6/](./Receita%206/index.html) |
| **Receita 7**        | Requisições assíncronas com `fetch`, `async/await`, tratamento de erros com `try/catch` e modularização em arquivo `.js` externo | [Receita 7/](./Receita%207/index.html) |
| **Receita 8**        | Requisições assíncronas com `Promise` (`.then`, `.catch`), estado de carregamento e funções modulares                             | [Receita 8/](./Receita%208/index.html) |
| **Receita 9**        | Criação de interface e tabela com React (`React.createElement`)                                                                    | [Receita 9/](./Receita%209/react_example/index.html) |
| **Receita 10**       | Introdução ao JSX e componentes funcionais React; tabela de cachaças exibida ao clicar no botão                             | [Receita 10/](./Receita%2010/react_example/index.html) |
| **Receita 11**       | Componentes React com classes, JSX e propriedades (`props`)                                                   | [Receita 11/](./Receita%2011/react_example/index.html) |


---

## Receitas 13 a 21 com Next.js

As nove receitas fazem parte do mesmo projeto. Pela ordem dos commits, dá para acompanhar os exercícios e as etapas de preparação de cada receita.

### Como rodar

Com Node.js 24, execute na raiz do repositório:

```bash
cd "Receitas 13 a 21"
npm ci
cp .env.example .env.local
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Sem chave, as buscas usam um pequeno catálogo de demonstração (por exemplo, “Lady Bird” ou “Matrix”). Para consultar a OMDb real no servidor, coloque sua [chave da OMDb](https://www.omdbapi.com/apikey.aspx) no campo `OMDB_API_KEY` do arquivo `.env.local` e reinicie o servidor se ele já estiver rodando. Na receita 18, digite uma chave de teste no próprio formulário para observar a requisição feita diretamente à OMDb pelo navegador.

### Roteiro para correção

| Receita | Assunto | Onde testar | Histórico |
| --- | --- | --- | --- |
| 13 | Projeto inicial e rotas | `/`, `/rota1`, `/rota2` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/4071d1753c91f801a059a865c52716b459bb0594) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/d045b4e9d839b9dc3249cd107c48b487d307a7d7) · [3](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/8b8e88bb7c626aaade180d4807b3c174968eb596) · [4](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/53f338d306cf6a96366c7a2740a41d7416020ada) |
| 14 | Componentes e props | `/novarota`, `/novarota/detalhes` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/d56f5a4e19c4fb71fe02ee9b959dc9baa2831868) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/56646e94145cd41337298a94943903155d79bd91) · [3](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/be90e7da3122568ecef24a0bdb8e1f99ff7d9315) |
| 15 | Layouts e navegação | Menu principal e subpágina de detalhes | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/295e10f104b7daffa946f5aac70e644cc0be8c2a) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/2097fb172fd5610d30dfde3f8bc4eed435adf832) |
| 16 | Consulta à OMDb no servidor | `/movies-servidor?titleSearchKey=lady&year=2017&type=movie` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/4b496bdaf2e472fd6a1d843cd39217a787bf6b91) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/164e20edf318786b828fca539e47ede0cc32e61e) · [3](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/56a5c1d2de3384c4851d318e39cfe9aa6c017fd7) |
| 17 | Formulário e resultados na mesma página | `/movies` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/f11d2deec7ec1ac96b9325c4c9c2ad3061e54a66) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/16712a506c404e183177d443c6c2c22421cf59df) |
| 18 | Consulta direta e estado no navegador | `/clientMovies1` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/9120e6aa3a81e44717effe23469892b96f55eec4) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/2c30676a0696f34b476bdaa49d80b1ac4dd78dd1) · [3](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/b29aa1d209f5114a756e226b7a67432a523fa147) · [4](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/9750ccbba2d8f29c4a0693747b33ab99f6436309) · [5](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/828281afafbe1095259bfec7db40169254dbe323) · [6](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/f1932f9812c55b80628cd186d4dd2de9b518763c) |
| 19 | API própria e catálogo SQLite | `/clientMovies2`, `/busca-catalogo` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/f7b1f2968351ffa9a545f883f95646984afae56f) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/0b091808405f89be911c5bfb0a33cabb019e2d2f) |
| 20 | Server Action com filtro de ano | `/clientMovies3` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/488410aabe3f532d6a79c1cdc7d5d0167f7c9cb8) |
| 21 | Detalhes, geração estática e pôster | `/movie/tt4925292` | [1](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/59e6765f958de20855a1a7e868b054323b646d05) · [2](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/ba9ab5193af79c1a5a56015f513479adf2d284ee) · [3](https://github.com/JefWill/DCT1109-PROGRAMACAO-WEB/commit/e49e869fac497e2c392685d9193a8c9cc672ecbd) |

O menu fica no layout principal para aparecer em todas as páginas. Na receita 13, os componentes com export nomeado ficam no arquivo `app/componentes.js`, ao lado de `app/page.js`, conforme as regras de exportação de rotas do App Router.

Para ver a geração estática da receita 21, execute `npm run build`. Com a chave configurada, a amostra vem da OMDb. Com o catálogo de demonstração, o build pré-gera a página de Lady Bird. A saída da compilação lista até três páginas de filmes da busca por “lady”. Use `npm start` para abrir a versão de produção e testar também um ID que não apareceu nessa lista.

---

## Destaques

### Receita 6
- Renderização dinâmica em formato de tabela HTML com estilos CSS personalizados.
- Função `carregarDiv` genérica com valores default para:
  - Elemento destino: `"cervejasDiv"`
  - Cabeçalhos: `["Nome", "Álcool", "Estilo", "Amargor"]`
  - Propriedades do objeto: `["name", "alcohol", "style", "ibu"]`

### Receita 7
- Substituição da API original fora do ar pelas APIs ativas:
  - **Open Brewery DB API**: `https://api.openbrewerydb.org/v1/breweries?per_page=5` (dados de cervejarias).
  - **JSONPlaceholder API**: `https://jsonplaceholder.typicode.com/users` (dados de usuários).
- **Módulo JS externo**: A função de montagem de tabelas genéricas foi extraída para o arquivo `tabela.js` e importada no HTML.
- **Tratamento de Exceções**: Implementação de bloco `try / catch` com simulação dinâmica (50% de probabilidade de erro na URL) para demonstrar a captura de falhas de rede com feedback visual estilizado (`ferroulhes`).

### Receita 8
- Introdução a **Promises** em JavaScript (`fetch`, `.then()`, `.catch()`).
- Estudo do comportamento assíncrono não bloqueante e tratamento de erros.

### Receita 9
- Construção de uma tabela HTML usando React e `React.createElement`.

### Receita 10
- Uso de JSX com Babel e componentes funcionais React.
- Tabela criada a partir de um array de bebidas e renderizada após o clique no botão.

### Receita 11 (React #2)
- Criação de componentes de classe que estendem `React.Component`.
- Uso da propriedade `titulo` para alterar o título exibido por `TabelaBebidas`.

---

## 👤 Autor

- **Jefferson Willame**
- GitHub: [@JefWill](https://github.com/JefWill)
