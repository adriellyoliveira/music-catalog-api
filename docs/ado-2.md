# ADO 2 — Modelagem e Banco de Dados

## 1. Tema do projeto

O projeto consiste no desenvolvimento de uma API REST para um catálogo musical, permitindo armazenar e consultar informações sobre artistas, álbuns e músicas.

O tema foi escolhido por permitir trabalhar com diferentes entidades relacionadas, representando uma estrutura comum em catálogos musicais. Além disso, possibilita aplicar os conceitos de modelagem de dados, relacionamentos entre tabelas e consultas SQL.

## 2. Modelo Entidade-Relacionamento (MER)

O Modelo Entidade-Relacionamento foi desenvolvido para representar conceitualmente os dados que compõem o catálogo musical e suas relações.

O modelo possui cinco entidades:

- **Artists:** armazena informações dos artistas, como nome, país e ano de estreia.
- **Albums:** registra os álbuns, incluindo título, data de lançamento e tipo.
- **Songs:** armazena as músicas, com título, duração em segundos e número da faixa.
- **Users:** contém os dados dos usuários cadastrados, como nome, e-mail, senha criptografada e função.
- **Sessions:** registra as sessões de autenticação dos usuários, armazenando o hash do token, a data de expiração e a data de criação.

Os relacionamentos definidos foram:

- Um artista pode lançar vários álbuns, enquanto cada álbum pertence a um único artista (1:N).
- Um álbum pode conter várias músicas, enquanto cada música pertence a um único álbum (1:N).
- Um usuário pode possuir várias sessões, enquanto cada sessão está associada a um único usuário (1:N).

A representação conceitual está disponível abaixo.

![Modelo Entidade-Relacionamento](mer.png)

## 3. Modelo Entidade-Relacionamento físico (DER)

Após a definição do modelo conceitual, foi elaborado o Diagrama Entidade-Relacionamento (DER), representando a estrutura física do banco de dados.

O banco utiliza cinco tabelas: `artists`, `albums`, `songs`, `users` e `sessions`.

As tabelas possuem chaves primárias para identificação dos registros e chaves estrangeiras para estabelecer os relacionamentos:

- `albums.artist_id` referencia `artists.id`.
- `songs.album_id` referencia `albums.id`.
- `sessions.user_id` referencia `users.id`.

Também foram definidas restrições de integridade, como campos obrigatórios, e-mails únicos e combinações únicas de artista e título do álbum, além de álbum e número da faixa.

As relações entre as tabelas utilizam `ON DELETE CASCADE`, permitindo que os registros dependentes sejam removidos quando o registro relacionado é excluído.

O DER foi gerado no MySQL Workbench e está apresentado abaixo.

![Diagrama Entidade-Relacionamento](der.png)

## 4. Scripts SQL

A estrutura do banco foi implementada no arquivo `database/schema.sql`, responsável por criar o banco de dados `music_catalog` e suas cinco tabelas.

O script define os tipos de dados, chaves primárias, chaves estrangeiras e restrições de integridade necessárias para manter os relacionamentos entre os registros.

O arquivo `database/seed.sql` insere dados iniciais para testes, incluindo artistas, álbuns e músicas associadas aos respectivos álbuns.

Esses registros permitem realizar consultas e testar as funcionalidades da API com dados previamente cadastrados.

## 5. Conexão com o MySQL

A conexão entre a aplicação Node.js e o MySQL foi implementada utilizando a biblioteca `mysql2/promise`.

As configurações de acesso ao banco são definidas por variáveis de ambiente, carregadas com a biblioteca `dotenv`. Dessa forma, informações como host, porta, usuário, senha e nome do banco não precisam ficar diretamente escritas no código-fonte.

A conexão utiliza um pool de conexões, configurado no arquivo `src/config/db.js`, permitindo que a aplicação reutilize conexões com o banco de dados.

## 6. Consulta com JOIN

Para consultar os dados relacionados entre artistas e álbuns, foi utilizada a operação `INNER JOIN`.

A listagem de álbuns implementada na aplicação relaciona as tabelas `albums` e `artists` por meio da chave estrangeira `artist_id`, permitindo retornar informações do álbum junto ao nome do artista correspondente.

Essa consulta facilita a visualização dos dados relacionados sem a necessidade de realizar consultas separadas para cada tabela.

Além disso, o banco possui a relação entre músicas, álbuns e artistas, permitindo consultas que relacionam essas informações.

## 7. Escopo da API

Embora o banco de dados possua cinco tabelas, nem todas possuem operações CRUD implementadas na API.

O desenvolvimento priorizou as entidades `artists` e `albums`, que possuem operações de criação, consulta, atualização e exclusão. A entidade `songs` foi incluída na modelagem e no banco de dados para complementar a estrutura do catálogo musical e representar o relacionamento entre álbuns e músicas, mas não possui CRUD próprio na API.

Essa definição de escopo considera os requisitos do projeto, que solicitam o CRUD da entidade principal e a implementação de relacionamentos entre tabelas, sem exigir operações CRUD para todas as entidades modeladas.

## 8. Considerações finais

A etapa de modelagem e implementação do banco de dados estabeleceu a estrutura necessária para o desenvolvimento da API Music Catalog.

Com a definição das entidades, relacionamentos, scripts SQL, dados iniciais e conexão com o MySQL, foi possível preparar a base para a implementação das operações de consulta e manipulação dos dados nas etapas seguintes do projeto.