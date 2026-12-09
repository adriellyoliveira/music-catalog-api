# Music Catalog API

API REST para gerenciamento de um catálogo musical, desenvolvida com Node.js e MySQL. O projeto permite cadastrar e consultar artistas e álbuns, além de gerenciar usuários e autenticação.

## Sobre o projeto

O Music Catalog é uma API desenvolvida como projeto final da disciplina, com o objetivo de aplicar os conceitos de desenvolvimento de servidores HTTP, integração com banco de dados relacional, operações CRUD, autenticação e organização de código em camadas.

O tema foi escolhido por permitir representar informações de artistas, álbuns e músicas em um catálogo musical, utilizando relacionamentos entre diferentes entidades.

A aplicação utiliza o módulo HTTP nativo do Node.js, sem frameworks de servidor, e o MySQL para armazenamento dos dados.

## Tecnologias utilizadas

- Node.js
- JavaScript (ES Modules)
- MySQL
- mysql2
- dotenv
- bcrypt
- Thunder Client

## Como executar o projeto

### Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Node.js
- MySQL Server
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/adriellyoliveira/music-catalog-api.git
cd music-catalog-api
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar o banco de dados

No MySQL Workbench ou em outro cliente MySQL, execute os arquivos na seguinte ordem:

1. `database/schema.sql` — cria o banco de dados e suas tabelas.
2. `database/seed.sql` — insere os dados iniciais para testes.

O banco de dados utilizado pela aplicação é chamado `music_catalog`.

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Preencha as informações de acordo com a configuração do seu MySQL:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=music_catalog
PORT=3000
```

As credenciais são carregadas por meio do `dotenv`, evitando que informações de acesso ao banco fiquem diretamente no código-fonte.

### 5. Iniciar o servidor

```bash
node src/server.js
```

Por padrão, a API estará disponível em:

```text
http://localhost:3000
```

## Banco de dados

O banco de dados `music_catalog` possui cinco tabelas:

- `artists`: informações dos artistas.
- `albums`: informações dos álbuns.
- `songs`: informações das músicas.
- `users`: dados dos usuários cadastrados.
- `sessions`: sessões de autenticação.

### Modelo Entidade-Relacionamento (MER)

![Modelo Entidade-Relacionamento](docs/mer.png)

### Diagrama Entidade-Relacionamento (DER)

![Diagrama Entidade-Relacionamento](docs/der.png)

### Relacionamentos

O banco de dados possui os seguintes relacionamentos:

- **Artists e Albums (1\:N):** um artista pode possuir vários álbuns, enquanto cada álbum pertence a um único artista.
- **Albums e Songs (1\:N):** um álbum pode possuir várias músicas, enquanto cada música pertence a um único álbum.
- **Users e Sessions (1\:N):** um usuário pode possuir várias sessões de autenticação, enquanto cada sessão está associada a um único usuário.

A listagem de álbuns utiliza `INNER JOIN` para relacionar as informações dos álbuns aos respectivos artistas.

## Arquitetura do projeto

A aplicação foi organizada em camadas, separando as responsabilidades de cada parte do código.

- **Routes:** identifica os caminhos e métodos HTTP e direciona as requisições.
- **Controllers:** recebe as requisições, valida os dados, aciona os models e prepara as respostas HTTP.
- **Models:** concentra as consultas SQL e a comunicação com o banco de dados.
- **Config:** contém a configuração da conexão com o MySQL.
- **Utils:** reúne funções auxiliares utilizadas pela aplicação.

Essa organização facilita a manutenção do código, evita a concentração de responsabilidades em um único arquivo e torna o desenvolvimento mais organizado.

A comunicação com o banco utiliza `mysql2/promise`, pool de conexões e prepared statements, evitando a inserção direta de valores recebidos do cliente nas consultas SQL.

## Endpoints

A API utiliza o formato JSON para receber e retornar informações.

### Artistas — Artists

| Método | Rota                             | Descrição                        | Status                  |
| ------ | -------------------------------- | -------------------------------- | ----------------------- |
| GET    | `/artists`                       | Lista os artistas cadastrados.   | 200                     |
| GET    | `/artists?country=South%20Korea` | Filtra artistas por país.        | 200                     |
| GET    | `/artists/:id`                   | Busca um artista pelo ID.        | 200, 404                |
| POST   | `/artists`                       | Cadastra um novo artista.        | 201, 400, 401, 403      |
| PUT    | `/artists/:id`                   | Atualiza os dados de um artista. | 200, 400, 401, 403, 404 |
| DELETE | `/artists/:id`                   | Exclui um artista.               | 200, 401, 403, 404      |

### Álbuns — Albums

| Método | Rota          | Descrição                                                  | Status                  |
| ------ | ------------- | ---------------------------------------------------------- | ----------------------- |
| GET    | `/albums`     | Lista os álbuns com informações dos artistas relacionados. | 200                     |
| GET    | `/albums/:id` | Busca um álbum pelo ID.                                    | 200, 404                |
| POST   | `/albums`     | Cadastra um novo álbum.                                    | 201, 400, 401, 403, 404 |
| PUT    | `/albums/:id` | Atualiza os dados de um álbum.                             | 200, 400, 401, 403, 404 |
| DELETE | `/albums/:id` | Exclui um álbum.                                           | 200, 401, 403, 404      |

### Autenticação — Authentication

| Método | Rota             | Descrição                                  | Status        |
| ------ | ---------------- | ------------------------------------------ | ------------- |
| POST   | `/auth/register` | Cadastra um novo usuário.                  | 201, 400, 409 |
| POST   | `/auth/login`    | Realiza o login e gera um token de sessão. | 200, 400, 401 |
| POST   | `/auth/logout`   | Encerra a sessão autenticada.              | 200, 401      |

### Exemplos de requisições

**Cadastrar um artista**

```http
POST /artists
Content-Type: application/json
```

```json
{
  "name": "Dreamcatcher",
  "country": "South Korea",
  "debutYear": 2017
}
```

**Cadastrar um álbum**

```http
POST /albums
Content-Type: application/json
```

```json
{
  "title": "Dystopia: The Tree of Language",
  "releaseDate": "2020-02-18",
  "albumType": "album",
  "artistId": 1
}
```

**Resposta de exemplo — 201 Created**

```json
{
  "id": 1,
  "name": "Dreamcatcher",
  "country": "South Korea",
  "debutYear": 2017
}
```

Os exemplos ilustram o formato das requisições e respostas da API.

## Autenticação e autorização

A API possui cadastro, login e logout de usuários.

As senhas são armazenadas utilizando hash com `bcrypt`, evitando o armazenamento de senhas em texto puro.

Após o login, a aplicação gera um token de sessão. O token é utilizado para autenticar as requisições às rotas protegidas.

As operações de criação, atualização e exclusão de artistas e álbuns exigem autenticação e permissão de administrador.

Os usuários cadastrados recebem inicialmente a função `user`. Para testar as operações administrativas, é necessário promover um usuário a `admin` diretamente no banco de dados:

```sql
UPDATE users
SET role = 'admin'
WHERE email = 'email-do-usuario@example.com';
```

Para retornar o usuário à função padrão:

```sql
UPDATE users
SET role = 'user'
WHERE email = 'email-do-usuario@example.com';
```

## Tratamento de erros e códigos HTTP

A API utiliza códigos de status HTTP para indicar o resultado de cada requisição. As mensagens de erro retornadas no JSON estão em inglês, seguindo o padrão de nomenclatura adotado no código e nas rotas.

As respostas de erro utilizam um formato padronizado:

```json
{
  "error": "Error message"
}
```

### Principais códigos utilizados

| Código | Nome                  | Quando é utilizado                                                             |
| ------ | --------------------- | ------------------------------------------------------------------------------ |
| 200    | OK                    | A requisição foi realizada com sucesso.                                        |
| 201    | Created               | Um novo registro foi criado.                                                   |
| 400    | Bad Request           | Os dados enviados são inválidos ou estão incompletos.                          |
| 401    | Unauthorized          | A requisição exige autenticação, mas não foi apresentado um token válido.      |
| 403    | Forbidden             | O usuário está autenticado, mas não possui permissão para realizar a operação. |
| 404    | Not Found             | O recurso solicitado não foi encontrado.                                       |
| 405    | Method Not Allowed    | O método HTTP utilizado não é permitido para aquela rota.                      |
| 409    | Conflict              | O cadastro não pode ser realizado porque o e-mail já está registrado.          |
| 500    | Internal Server Error | Ocorreu um erro inesperado durante o processamento da requisição.              |

### Exemplos de mensagens de erro

**400 — Bad Request**

Retornado quando os dados enviados não atendem às validações da API ou quando o JSON recebido está malformado.

```json
{
  "error": "Invalid request data"
}
```

**401 — Unauthorized**

Retornado quando uma rota protegida é acessada sem autenticação válida.

```json
{
  "error": "Authentication token is required"
}
```

**403 — Forbidden**

Retornado quando um usuário autenticado tenta executar uma operação que exige permissão de administrador.

```json
{
  "error": "Administrator permission required"
}
```

**404 — Not Found**

Retornado quando o registro solicitado não existe ou quando a rota não é encontrada.

```json
{
  "error": "Artist not found"
}
```

**405 — Method Not Allowed**

Retornado quando é utilizado um método HTTP não permitido para determinada rota. A resposta também informa os métodos permitidos por meio do cabeçalho `Allow`.

```json
{
  "error": "Method not allowed"
}
```

**500 — Internal Server Error**

Retornado quando ocorre uma falha inesperada no servidor, como um problema na comunicação com o banco de dados.

```json
{
  "error": "Internal server error"
}
```

Essas respostas ajudam a identificar se o problema está relacionado aos dados enviados, à autenticação, à permissão, à rota solicitada ou ao próprio servidor.

## Collection

A collection utilizada para testar a API foi desenvolvida no Thunder Client e exportada para o repositório.

O arquivo está localizado em:

`docs/collection/music-catalog-api.json`

Para utilizá-la:

1. Importe o arquivo JSON no Thunder Client.
2. Configure o ambiente `MusicCatalog`, utilizando a variável `baseUrl` com o endereço `http://localhost:3000`.
3. Execute as requisições disponíveis nas pastas Artists, Albums e Authentication.
4. Para testar as rotas protegidas, realize o cadastro e o login de um usuário e utilize o token retornado nas requisições.
5. Para testar operações administrativas, utilize um usuário com a função `admin`.

A collection contém exemplos de requisições bem-sucedidas e cenários de erro para auxiliar nos testes.

## Referências

GAME DEV COM JUAN. **Domine os Métodos HTTP: GET, POST, PUT, PATCH e DELETE [Guia Completo]**. YouTube, 13 abr. 2024. Disponível em: [https://www.youtube.com/watch?v=287AhcajfyU](https://www.youtube.com/watch?v=287AhcajfyU). Acesso em: 7 dez. 2026.

HASHTAG PROGRAMAÇÃO. **Status de Códigos HTTP - Explicação Completa**. YouTube, 12 set. 2023. Disponível em: [https://www.youtube.com/watch?v=FmtYCZFuIn4](https://www.youtube.com/watch?v=FmtYCZFuIn4). Acesso em: 7 dez. 2026.

NODE.JS. **HTTP**. Node.js Documentation. Disponível em: [https://nodejs.org/api/http.html](https://nodejs.org/api/http.html). Acesso em: 8 dez. 2026.

CORREA, Lucas. **Aula 02 — Servidor HTTP e o Ciclo Request/Response**. Material didático da disciplina. Notion, 2026. Disponível em: https://wiry-gray-611.notion.site/Aula-02-Servidor-HTTP-e-o-Ciclo-Request-Response-96088e2f5f8e82a2a9b98181a83a7982. Acesso em: 8 dez. 2026.

CORREA, Lucas. **Aula 06 — Corpo da Requisição: Formulário e JSON**. Material didático da disciplina. Notion, 2026. Disponível em: https://wiry-gray-611.notion.site/Aula-06-Corpo-da-Requisi-o-Formul-rio-e-JSON-40488e2f5f8e81b3a389fad8c1fcbce1. Acesso em: 8 dez. 2026.

CORREA, Lucas. **Aula 07 — Modelagem: MER, DER e SQL**. Material didático da disciplina. Notion, 2026. Disponível em: https://wiry-gray-611.notion.site/Aula-07-Modelagem-MER-DER-e-SQL-40488e2f5f8e8140a7dbca9ad7eff33d. Acesso em: 8 dez. 2026.

CORREA, Lucas. **Aula 08 — Conectando Node e MySQL**. Material didático da disciplina. Notion, 2026. Disponível em: https://wiry-gray-611.notion.site/Aula-08-Conectando-Node-e-MySQL-40288e2f5f8e80b3953ed278feb6ea5b. Acesso em: 8 dez. 2026.

CORREA, Lucas. **Aula 09 — Variáveis de Ambiente com dotenv**. Material didático da disciplina. Notion, 2026. Disponível em: https://wiry-gray-611.notion.site/Aula-09-Vari-veis-de-Ambiente-com-dotenv-40488e2f5f8e813093a8d6e5d8930899. Acesso em: 8 dez. 2026.

CORREA, Lucas. **Aula 20 — Testando a API: Collections no Postman e Thunder Client**. Material didático da disciplina. Notion, 2026. Disponível em: https://wiry-gray-611.notion.site/Aula-20-Testando-a-API-Collections-no-Postman-e-Thunder-Client-40488e2f5f8e81f4bde5caa6d34b8179. Acesso em: 8 dez. 2026.

## Declaração de uso de IA

OPENAI. **ChatGPT (GPT-6)**. Ferramenta de inteligência artificial generativa.

Data de uso: dezembro de 2026.

Finalidade: apoio ao desenvolvimento do projeto, esclarecimento de dúvidas sobre Node.js, HTTP, MySQL, autenticação, tratamento de erros, organização da arquitetura, melhoramento e formatação final da documentação.

Arquivos impactados: arquivos de implementação da API e documentação em `docs/` e `README.md`.
