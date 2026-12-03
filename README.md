# VassCommerce Web

Painel de produtos do VassCommerce, feito em **React 19 + Vite** para a disciplina
de Laboratório de Programação FullStack (UNIVASSOURAS). O front-end consome uma
API REST em Spring Boot com o catálogo de categorias e produtos.

**Autores:** Ayla Almeida, Matheus Baltar, Pedro Dutra

## O que o app faz

- **Vitrine:** lista os produtos em cartões, com preço riscado e selo "Promoção"
  quando há desconto e aviso "Esgotado" quando o estoque acaba.
- **Filtros:** por categoria (nova requisição à API) e por nome (filtro local,
  sem requisição).
- **Cadastro e edição:** o mesmo formulário serve para criar (POST) e editar (PUT).
  Os erros de validação devolvidos pela API aparecem sob cada campo (400) ou no
  topo do formulário (422).
- **Exclusão:** com confirmação; o cartão some da lista sem nova busca.
- **Estados de tela:** carregando, erro (ex.: API fora do ar) e lista vazia.

## Pré-requisitos

- Node.js LTS 22 ou 24 (já inclui o npm)
- JDK 17 ou superior (apenas para rodar a API)

## Como rodar

### 1. Suba a API

Em um terminal, na pasta onde está o `vasscommerce-api.jar` (fornecido pelo professor):

```bash
java -jar vasscommerce-api.jar
```

Espere aparecer `Started VassCommerceApiApplication`. A API fica em
`http://localhost:8080` (Swagger em `http://localhost:8080/swagger-ui.html`).
Deixe esse terminal aberto. Os dados ficam em memória e voltam ao exemplo
(5 categorias e 10 produtos) a cada reinício.

### 2. Suba o front-end

Em **outro** terminal, na pasta do projeto:

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

O Vite repassa tudo que começa com `/api` para `http://localhost:8080`
(configurado em `vite.config.js`), então o navegador enxerga front e API na mesma
origem e não há problema de CORS.

## Scripts

| Comando           | O que faz                                                    |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Servidor de desenvolvimento com hot reload (porta 5173)      |
| `npm run lint`    | Verifica o código com ESLint                                 |
| `npm run build`   | Gera a versão de produção na pasta `dist/`                   |
| `npm run preview` | Serve o `dist/` em `http://localhost:4173` (também usa o proxy da API) |

## Estrutura de pastas

O projeto segue o padrão *feature-first*: o que é específico de produtos fica em
`features/catalogo`, e o que qualquer feature pode usar fica em `shared`.

```
src/
  App.jsx                    controla a tela atual (vitrine ou formulário) e o aviso
  main.jsx
  index.css                  variáveis de cor e estilos globais
  shared/
    api/http.js              única função que chama fetch (request) e a classe ApiError
    components/              Aviso, Cabecalho, Campo
    utils/formatarMoeda.js   brl()
  features/
    catalogo/
      index.js               o que a feature exporta (as páginas)
      services/              chamadas HTTP: produtosService, categoriasService
      hooks/                 useProdutos, useProduto, useCategorias
      components/            FiltroProdutos, ListaProdutos, ProdutoCard, ProdutoForm
      pages/                 CatalogoPage, ProdutoFormPage
      utils/                 produtoFormulario.js (conversão formulário <-> DTO)
```

O alias `@` aponta para `src/`, então os imports ficam como `@/shared/api/http`.

## API consumida

| Método | Endereço              | Uso                                        |
| ------ | --------------------- | ------------------------------------------ |
| GET    | `/api/categorias`     | Preenche os selects de categoria           |
| GET    | `/api/produtos`       | Lista produtos (aceita `?categoriaId=2`)   |
| GET    | `/api/produtos/{id}`  | Carrega um produto para edição             |
| POST   | `/api/produtos`       | Cadastra um produto                        |
| PUT    | `/api/produtos/{id}`  | Substitui um produto (todos os campos)     |
| DELETE | `/api/produtos/{id}`  | Exclui um produto (resposta 204, sem corpo) |

Erros chegam sempre no formato `{ status, error, fields?, path, timestamp }`. O
campo `fields` só existe nos erros de validação (400) e traz uma mensagem por campo.

## Decisões de projeto

- **Uma função para toda requisição:** `request()` em `shared/api/http.js` monta
  os cabeçalhos, trata o 204, lê o erro padronizado da API e lança um `ApiError`
  com `status` e `campos`. As telas só usam `try/catch`.
- **Cancelamento de requisições:** os hooks usam `AbortController`, então uma
  resposta atrasada nunca sobrescreve uma mais nova ao trocar de filtro.
- **`carregando` derivado:** em `useProdutos`, a resposta é guardada junto com o
  filtro que a gerou; se não for o filtro atual, ainda está carregando.
- **Validação mínima no navegador:** o front confere só os campos obrigatórios.
  As demais regras ficam com a API, e o front exibe a resposta dela.
- **Navegação por estado:** sem biblioteca de rotas, o `App` troca de tela por
  estado e renderização condicional.

## Tecnologias

React 19, Vite, ESLint (com `eslint-plugin-react-hooks` e
`eslint-plugin-react-refresh`) e CSS Modules no cartão de produto.