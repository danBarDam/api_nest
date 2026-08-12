# API de Usuários — NestJS (armazenamento em memória)

API REST desenvolvida com **Node.js** e **NestJS** para gerenciamento de usuários, permitindo cadastrar, listar todos, consultar um específico e excluir usuários. Os dados são armazenados **apenas em memória** (não há banco de dados) — ou seja, os registros são perdidos quando a aplicação é reiniciada.

## Alunos

- Daniel Barboza Damascena

## Tecnologias

- [Node.js](https://nodejs.org/)
- [NestJS](https://nestjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [class-validator](https://github.com/typestack/class-validator) / [class-transformer](https://github.com/typestack/class-transformer) — validação dos dados de entrada
- [Jest](https://jestjs.io/) + [Supertest](https://github.com/ladjs/supertest) — testes unitários e end-to-end

## Funcionalidades

| Verbo    | Rota          | Descrição                          |
| -------- | ------------- | ----------------------------------- |
| `POST`   | `/users`      | Cria um novo usuário (nome e e-mail) |
| `GET`    | `/users`      | Lista todos os usuários             |
| `GET`    | `/users/:id`  | Consulta um único usuário pelo id   |
| `DELETE` | `/users/:id`  | Remove um usuário pelo id           |

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (instalado junto com o Node.js)

## Instalação

```bash
npm install
```

## Executando a aplicação

```bash
# modo desenvolvimento (com hot-reload)
npm run start:dev

# modo padrão
npm run start

# modo produção (requer build antes)
npm run build
npm run start:prod
```

Por padrão a aplicação sobe em `http://localhost:3000`. É possível alterar a porta definindo a variável de ambiente `PORT`.

## Executando os testes

```bash
# testes unitários
npm run test

# testes end-to-end
npm run test:e2e

# cobertura de testes
npm run test:cov
```

## Exemplos de uso (endpoints)

### Criar usuário

```http
POST /users
Content-Type: application/json

{
  "name": "Fulano de Tal",
  "email": "fulano@teste.com"
}
```

**Resposta (201 Created):**

```json
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "name": "Fulano de Tal",
  "email": "fulano@teste.com",
  "createdAt": "2026-08-12T12:00:00.000Z"
}
```

### Listar todos os usuários

```http
GET /users
```

### Consultar um usuário

```http
GET /users/3fa85f64-5717-4562-b3fc-2c963f66afa6
```

### Excluir um usuário

```http
DELETE /users/3fa85f64-5717-4562-b3fc-2c963f66afa6
```

**Resposta:** `204 No Content`

## Estrutura do projeto

```
src/
├── main.ts                       # ponto de entrada da aplicação
├── app.module.ts                 # módulo raiz
└── users/
    ├── dto/
    │   └── create-user.dto.ts    # validação dos dados de entrada
    ├── entities/
    │   └── user.entity.ts        # modelo do usuário
    ├── users.controller.ts       # rotas HTTP
    ├── users.module.ts           # módulo de usuários
    ├── users.service.ts          # regra de negócio + armazenamento em memória
    └── users.service.spec.ts     # testes unitários
test/
└── app.e2e-spec.ts               # testes end-to-end
```

## Observações

- Os dados são mantidos apenas em memória, em um array dentro do `UsersService`. Ao reiniciar a aplicação, todos os usuários cadastrados são perdidos.
- O `id` de cada usuário é gerado automaticamente (UUID) no momento da criação.
