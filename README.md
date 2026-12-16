# NEXBYTE

> Tecnologia que conecta você ao futuro.

Loja virtual de tecnologia e informática, com foco em periféricos e acessórios para computadores. É um projeto de aprendizado e portfólio, voltado ao desenvolvimento backend em Java e a uma experiência Full Stack completa.

> **Status:** em desenvolvimento. O backend está na Fase 3 (preparação) e o frontend está na fundação.
> O pagamento é **simulado**: nenhuma cobrança real é realizada.

## Sumário

- [Visão geral](#visão-geral)
- [Funcionalidades da primeira versão](#funcionalidades-da-primeira-versão)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Regras de negócio principais](#regras-de-negócio-principais)
- [Como executar](#como-executar)
- [Identidade visual](#identidade-visual)
- [Documentação](#documentação)
- [Roadmap](#roadmap)
- [Convenções de Git](#convenções-de-git)

## Visão geral

A aplicação tem dois ambientes:

1. **Loja virtual:** o cliente navega pelo catálogo, usa o carrinho e faz pedidos.
2. **Painel administrativo:** administradores gerenciam produtos, categorias, estoque e pedidos.

O backend é um **monólito modular**: uma única aplicação Spring Boot organizada por módulos de domínio (`auth`, `user`, `address`, `category`, `product`, `inventory`, `cart`, `order`, `payment`).

### Perfis de usuário

| Perfil | Permissões principais |
|---|---|
| Visitante | Navegar pelo catálogo e consultar produtos |
| Cliente | Gerenciar perfil, carrinho, endereços e os próprios pedidos |
| Administrador | Gerenciar produtos, categorias, estoque e pedidos |

A autorização é aplicada **no backend**. Esconder um botão no frontend não substitui a verificação na API.

## Funcionalidades da primeira versão

- Cadastro e login de clientes, com autorização por perfil
- Catálogo com categorias, pesquisa, filtros, ordenação e paginação
- Página de detalhes do produto (por *slug*)
- Carrinho de compras e endereços de entrega
- Criação e histórico de pedidos
- Pagamento simulado (`PENDING`, `APPROVED`, `REJECTED`, `EXPIRED`)
- Painel administrativo: produtos, categorias, estoque (com histórico de movimentações) e pedidos
- Testes automatizados e documentação da API (OpenAPI/Swagger)

**Fora do escopo inicial:** pagamento real, frete em tempo real, marketplace, app mobile, microsserviços, recomendações por IA, programa de fidelidade, emissão fiscal, chat e integração com ERP.

## Tecnologias

**Backend**

- Java 21, Spring Boot, Spring Web, Spring Data JPA (Hibernate)
- Spring Security e JWT
- Bean Validation
- Flyway (migrations) e PostgreSQL
- Maven
- Springdoc OpenAPI (Swagger)
- JUnit 5, Mockito e Testcontainers

**Frontend**

- React, TypeScript e Vite
- Tailwind CSS
- React Router e TanStack Query
- ESLint
- React Hook Form e Zod (planejado)
- Vitest e React Testing Library (planejado)

**Infraestrutura**

- Docker e Docker Compose
- Git e GitHub

## Arquitetura

```text
Navegador ──HTTPS/JSON──▶ Frontend (React) ──REST──▶ Backend (Spring Boot) ──JPA──▶ PostgreSQL
```

Dentro de cada módulo do backend:

- `controller`: endpoints HTTP
- `dto`: dados de entrada e saída da API
- `entity`: entidades persistidas (nunca expostas diretamente)
- `repository`: acesso a dados
- `service`: casos de uso, regras de negócio e transações
- `mapper` e `exception`: conversões e exceções do módulo

As pastas só são criadas quando existe uma necessidade real.

### Princípios

- Regras de negócio são validadas no backend; o frontend não é barreira de segurança.
- Valores monetários usam precisão decimal (`BigDecimal` e `NUMERIC`), nunca `float` ou `double`.
- Estoque e criação de pedidos são protegidos contra concorrência.
- Senhas são armazenadas apenas como hash, e segredos nunca são versionados.
- O schema do banco é versionado com Flyway.

## Estrutura do repositório

```text
.
├── backend/                 # API Spring Boot (monólito modular)
│   ├── src/main/java/com/nextbyte/
│   │   ├── config/
│   │   ├── common/          # exceções, respostas e validações compartilhadas
│   │   ├── auth/  user/  address/  category/  product/
│   │   └── inventory/  cart/  order/  payment/
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── db/migration/    # migrations do Flyway
│   └── pom.xml
├── frontend/                # React + TypeScript + Vite
│   └── src/
│       ├── app/             # rotas e configuração global
│       ├── components/      # componentes compartilhados
│       ├── features/        # código por funcionalidade
│       └── styles/          # CSS global e cores
├── docs/                    # plano, requisitos, regras, arquitetura, API
├── infra/docker/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Regras de negócio principais

- E-mail é único e o cadastro público cria somente clientes.
- Produto inativo não aparece no catálogo e não pode ser comprado; produtos e categorias são desativados, nunca apagados.
- O carrinho não reserva estoque; o estoque é revalidado na criação do pedido.
- O backend recalcula preços e total. O pedido guarda uma cópia dos preços, dos nomes e do endereço da compra.
- `POST /orders` usa `Idempotency-Key` para evitar pedidos duplicados.
- O estoque é baixado ao criar o pedido, por atualização condicional atômica, e devolvido uma única vez no cancelamento.
- Um cliente nunca acessa os dados de outro cliente.

**Fluxo de status do pedido**

```text
AGUARDANDO_PAGAMENTO ─▶ PAGO ─▶ EM_SEPARACAO ─▶ ENVIADO ─▶ ENTREGUE
        │                 │            │
        └─────────────────┴────────────┴──▶ CANCELADO (devolve o estoque)
```

Pagamento rejeitado ou pendente por mais de 30 minutos cancela o pedido e devolve o estoque. A lista completa está em [`docs/requirements/BUSINESS_RULES.md`](docs/requirements/BUSINESS_RULES.md).

## Como executar

### Pré-requisitos

- Git
- Java 21
- Docker e Docker Compose
- Node.js

```bash
git clone https://github.com/SEU_USUARIO/nexbyte-ecommerce.git
cd nexbyte-ecommerce
```

### 1. Banco de dados

```bash
cp .env.example .env        # no PowerShell: Copy-Item .env.example .env
# edite o .env e defina uma senha em DB_PASSWORD
docker compose up -d postgres
docker compose ps           # o container deve ficar "healthy"
```

### 2. Backend

```bash
cd backend
./mvnw compile              # compila o projeto
./mvnw spring-boot:run      # sobe a API (após a configuração do banco, Fase 3)
```

Quando estiver disponível:

- Health check: `http://localhost:8080/actuator/health`
- Documentação da API: `http://localhost:8080/swagger-ui.html`

### 3. Frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

### 4. Testes do backend

```bash
cd backend
./mvnw test
```

### Variáveis de ambiente

Os nomes estão em `.env.example`. **Nunca versione o `.env`.**

| Variável | Uso |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_NAME` | Conexão com o PostgreSQL |
| `DB_USERNAME`, `DB_PASSWORD` | Credenciais do banco |
| `JWT_SECRET` | Segredo de assinatura dos tokens |
| `FRONTEND_URL` | Origem permitida no CORS |
| `VITE_API_BASE_URL` | URL da API no frontend |

## Identidade visual

Estilo *Dark Tech*, com as fontes Sora e Inter.

| Uso | Cor |
|---|---|
| Fundo | `#090D0B` |
| Superfícies | `#151C18` |
| Destaque | `#22C55E` |
| Texto principal | `#F5F7F5` |
| Texto secundário | `#A7B4AA` |

## Documentação

- [Plano de desenvolvimento](docs/PLANO_DE_DESENVOLVIMENTO.md)
- [Requisitos](docs/requirements/REQUIREMENTS.md)
- [Regras de negócio](docs/requirements/BUSINESS_RULES.md)
- Arquitetura, modelo de dados, contratos da API e design system serão adicionados em `docs/` conforme o projeto avançar.

## Roadmap

O desenvolvimento segue **fatias verticais**: cada etapa entrega migration, API, tela e testes.

| Etapa | Conteúdo | Situação |
|---|---|---|
| Planejamento | Requisitos, regras de negócio e estrutura | Concluído |
| Fundação | Spring Boot, PostgreSQL, Flyway, health check e base do frontend | Em andamento |
| Autenticação | Cadastro, login e perfis | Pendente |
| Catálogo | Categorias, produtos e estoque inicial | Pendente |
| Compra | Endereços, carrinho, pedido e pagamento simulado | Pendente |
| Complementos | Painel administrativo completo, dashboard e melhorias | Pendente |

Ideias futuras: favoritos, avaliações, cupons, cálculo de frete, pagamento real, e-mails transacionais, testes end-to-end e observabilidade.

## Convenções de Git

- Branches curtas: `feature/...`, `fix/...` e `docs/...`, partindo da `main`.
- Commits no padrão *Conventional Commits*:

```text
feat(auth): implement user registration
fix(order): prevent checkout without stock
test(inventory): add concurrent stock tests
docs(api): document product endpoints
```

## Autora

Projeto desenvolvido por **Kevin Leão** para estudo e portfólio.
