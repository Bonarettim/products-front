# 🛍️ Products Frontend

Interface web desenvolvida em **React + Vite** para gerenciamento de produtos e categorias.

---

## 🚀 Tecnologias utilizadas

* React
* Vite
* Axios
* JavaScript (ES6+)
* CSS (inline styles)

---

## 📦 Funcionalidades

* Listagem de produtos
* Paginação
* Busca por nome
* CRUD completo de produtos
* CRUD completo de categorias
* Modal para criação e edição
* Integração com API em .NET

---

## ⚙️ Pré-requisitos

Antes de rodar o projeto, você precisa ter instalado:

* [Node.js](https://nodejs.org/) (versão 18+ recomendada)
* npm ou yarn
* Git

---

## 🔧 Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/Bonarettim/products-front.git
cd products-front
```

---

### 2. Instalar dependências

```bash
npm install
```

ou

```bash
yarn
```

---

### 3. Rodar o projeto

```bash
npm run dev
```

---

## 🌐 Acessando a aplicação

Após rodar, acesse:

```bash
http://localhost:5173
```

---

## 🔌 Configuração da API

O projeto consome uma API backend em .NET.

Verifique o arquivo:

```
src/services/ProductsApi.js
```

E configure a baseURL:

```js
baseURL: "http://localhost:5095/api"
```

---

## 📌 Estrutura do projeto

```
src/
├── Components/
│   ├── Category/
│   │   ├── CategoryCard.jsx
│   │   └── CategoryModal.jsx
│   │
│   └── Product/
│       ├── ProductCard.jsx
│       └── ProductModal.jsx
│
├── pages/
│   ├── Products.jsx
│   └── Categories.jsx
│
├── services/
│   └── ProductsApi.jsx
│
├── assets/
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🧠 Funcionalidades importantes

### 🔍 Busca

Permite buscar produtos e categorias por nome.

### 📄 Paginação

Controla a quantidade de itens por página.

### 🧩 Modais

* Criar produto
* Editar produto
* Criar categoria
* Editar categoria

---

## ⚠️ Observações

* A API backend deve estar rodando para o frontend funcionar corretamente
* Certifique-se de que o CORS está configurado no backend

---

## ▶️ Melhorias futuras

* UI com Material UI ou Bootstrap
* Feedback visual de erro (em vez de alert)
* Loading states mais elaborados
* Deploy (Vercel)

---

## 👨‍💻 Autor

Matheus Bonaretti
