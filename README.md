# NEXBYTE

> Tecnologia que conecta você ao futuro.

E-commerce fictício de tecnologia e informática, com foco em periféricos e acessórios para computadores. Projeto de aprendizado e portfólio, voltado para backend Java e experiência Full Stack.

**Status:** em desenvolvimento (fundação do frontend).

## Funcionalidades planejadas

**Cliente**
- Cadastro e login
- Catálogo com pesquisa e filtros
- Carrinho, endereços e checkout
- Histórico de pedidos
- Pagamento simulado, sem cobrança real

**Administrador**
- Gerenciamento de produtos e categorias
- Controle de estoque
- Gerenciamento de pedidos

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query |
| Backend (planejado) | Java 21, Spring Boot, Spring Security, JWT, Spring Data JPA, Flyway |
| Banco e infraestrutura (planejado) | PostgreSQL, Docker, Docker Compose |

## Arquitetura

Frontend em React consumindo uma API REST. O backend será um monólito modular em Spring Boot, organizado por domínio.

```text
nexbyte-ecommerce/
├── frontend/   # aplicação React
└── backend/    # API Spring Boot
```

## Como executar o frontend

Pré-requisitos: [Node.js](https://nodejs.org/) e Git.

```bash
git clone https://github.com/SEU_USUARIO/nexbyte-ecommerce.git
cd nexbyte-ecommerce/frontend
npm install
npm run dev
```

Acesse http://localhost:5173.

## Identidade visual

Estilo Dark Tech.

| Uso | Cor |
|---|---|
| Fundo | `#090D0B` |
| Superfícies | `#151C18` |
| Destaque | `#22C55E` |
| Texto principal | `#F5F7F5` |
| Texto secundário | `#A7B4AA` |

## Roadmap

- [ ] Fundação do frontend
- [ ] Catálogo e detalhe do produto
- [ ] API e banco de dados
- [ ] Autenticação
- [ ] Carrinho e pedidos
- [ ] Painel administrativo
- [ ] Testes e publicação
