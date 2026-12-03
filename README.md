# VassCommerce Web

Painel de produtos do VassCommerce, feito em **React 19 + Vite** para a disciplina
de Laboratório de Programação FullStack (UNIVASSOURAS). O front-end consome uma
API REST em Spring Boot com o catálogo de categorias e produtos.

**Autores:** Ayla Almeida, Matheus Baltar, Pedro Dutra
**Professor:** Tassio Auad

## O que o app faz

- **Vitrine:** lista os produtos em cartões.
- **Filtros:** por categoria (nova requisição à API) e por nome (filtro local,
  sem requisição).
- **Cadastro e edição:** o mesmo formulário serve para criar (POST) e editar (PUT).
  Os erros de validação devolvidos pela API aparecem sob cada campo (400) ou no
  topo do formulário (422).
- **Exclusão:** com confirmação; o cartão some da lista sem nova busca.

## Pré-requisitos

- Node.js LTS 22 ou 24 (já inclui o npm)
- JDK 17 ou superior (apenas para rodar a API)

## Como rodar

### 1. Suba a API

Em um terminal, na pasta onde está o `vasscommerce-api.jar` (fornecido pelo professor):

```bash
java -jar vasscommerce-api.jar
```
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
origem.

## Scripts

| Comando           | O que faz                                                    |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Servidor de desenvolvimento com hot reload (porta 5173)      |
| `npm run lint`    | Verifica o código com ESLint                                 |
| `npm run build`   | Gera a versão de produção na pasta `dist/`                   |
| `npm run preview` | Serve o `dist/` em `http://localhost:4173`                   |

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

O alias `@` leva para `src/`, então os imports ficam como `@/shared/api/http`.

## API consumida

| Método | Endereço              | Uso                                        |
| ------ | --------------------- | ------------------------------------------ |
| GET    | `/api/categorias`     | Preenche os selects de categoria           |
| GET    | `/api/produtos`       | Lista produtos                             |
| GET    | `/api/produtos/{id}`  | Carrega um produto para edição             |
| POST   | `/api/produtos`       | Cadastra um produto                        |
| PUT    | `/api/produtos/{id}`  | Substitui um produto (todos os campos)     |
| DELETE | `/api/produtos/{id}`  | Exclui um produto (resposta 204, sem corpo)|

## Tecnologias

React 19, Vite, ESLint (com `eslint-plugin-react-hooks` e
`eslint-plugin-react-refresh`).
