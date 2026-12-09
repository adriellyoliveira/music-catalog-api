# ADO 3 — Arquitetura e Implementação da API

## 1. Arquitetura em camadas

A API Music Catalog foi desenvolvida utilizando uma arquitetura em camadas, baseada no padrão MVC adaptado para aplicações que não possuem interface visual. Como a aplicação responde diretamente em JSON, não existe uma camada de views.

A organização separa as responsabilidades do código em diferentes partes:

- **Routes:** identificam o caminho e o método HTTP da requisição e direcionam a chamada para o controller correspondente.
- **Controllers:** recebem as requisições, obtêm os dados enviados pelo cliente, realizam as validações necessárias, chamam os models e definem as respostas HTTP.
- **Models:** concentram as operações SQL e são responsáveis pela comunicação com o banco de dados.
- **Validators:** organizam as regras de validação dos dados recebidos pela API.
- **Config:** contém a configuração da conexão com o banco de dados.
- **Utils:** reúne funções auxiliares utilizadas no processamento das requisições e no tratamento de erros.

Essa divisão permite manter cada parte do sistema responsável por uma tarefa específica. Assim, alterações nas consultas SQL, nas regras de validação ou no roteamento podem ser realizadas sem concentrar toda a lógica em um único arquivo.

A arquitetura também facilita a manutenção e a compreensão do projeto, pois torna mais claro o caminho percorrido por uma requisição até chegar ao banco de dados e retornar uma resposta ao cliente.

## 2. Implementação do CRUD

O CRUD foi implementado para as entidades `artists` e `albums`. Nesta etapa, o desenvolvimento contempla as operações de criação, consulta, atualização e exclusão, utilizando os métodos HTTP correspondentes.

As operações disponíveis para artistas são:

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/artists` | Lista os artistas cadastrados. |
| GET | `/artists/:id` | Consulta um artista pelo identificador. |
| POST | `/artists` | Cadastra um novo artista. |
| PUT | `/artists/:id` | Atualiza os dados de um artista. |
| DELETE | `/artists/:id` | Exclui um artista. |

A listagem também permite filtrar os artistas por país utilizando query strings, como em `/artists?country=South%20Korea`.

As operações disponíveis para álbuns são:

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/albums` | Lista os álbuns cadastrados com informações dos artistas relacionados. |
| GET | `/albums/:id` | Consulta um álbum pelo identificador. |
| POST | `/albums` | Cadastra um novo álbum. |
| PUT | `/albums/:id` | Atualiza os dados de um álbum. |
| DELETE | `/albums/:id` | Exclui um álbum. |

As operações seguem os métodos HTTP adequados e utilizam respostas em JSON, com status correspondentes ao resultado de cada requisição.

## 3. Validação dos dados

A validação foi implementada para evitar que informações inválidas ou incompletas sejam armazenadas no banco de dados.

Antes de realizar operações de criação ou atualização, os dados recebidos são verificados conforme as regras definidas para cada entidade.

Quando uma requisição apresenta informações inválidas, incompletas ou em formato incorreto, a API retorna o status `400 Bad Request`, acompanhado de uma mensagem de erro em JSON.

Essa etapa ajuda a manter a integridade dos dados e evita que entradas inadequadas cheguem às consultas SQL.

## 4. Prepared Statements

As consultas SQL utilizam prepared statements por meio de parâmetros representados por `?`.

Essa abordagem é aplicada às operações que recebem valores enviados pelo cliente, como identificadores, filtros e dados de criação ou atualização.

O uso de parâmetros evita a montagem direta de comandos SQL com valores recebidos nas requisições, contribuindo para a prevenção de SQL Injection e tornando as consultas mais seguras.

## 5. Tratamento de erros HTTP

A API possui tratamento para diferentes situações de erro, mantendo um formato padronizado de resposta em JSON.

Os principais status implementados são:

| Status | Descrição |
| --- | --- |
| `400 Bad Request` | Dados inválidos, incompletos ou JSON malformado. |
| `401 Unauthorized` | Requisição realizada sem autenticação válida. |
| `403 Forbidden` | Usuário autenticado, mas sem permissão para executar a operação. |
| `404 Not Found` | Recurso ou rota não encontrado. |
| `405 Method Not Allowed` | Método HTTP não permitido para a rota solicitada. |
| `500 Internal Server Error` | Erro inesperado durante o processamento da requisição. |

As respostas de erro seguem um padrão único, utilizando uma propriedade `error` para apresentar a mensagem correspondente.

Exemplo:

```json
{
  "error": "Artist not found"
}
```

No caso de métodos não permitidos, a resposta também informa os métodos aceitos por meio do cabeçalho HTTP `Allow`.

Erros inesperados, como falhas na comunicação com o banco de dados, são tratados para que a aplicação retorne uma resposta `500` sem encerrar o servidor.

## 6. Considerações finais

A etapa da ADO 3 permitiu organizar a API em camadas e implementar as operações de manipulação dos dados com validações e tratamento de erros.

A separação entre rotas, controllers, models e demais componentes contribui para uma estrutura mais organizada, facilitando a manutenção e a evolução da aplicação.

Com essa organização, a API possui as funcionalidades previstas para o projeto implementadas, incluindo operações CRUD para artistas e álbuns, autenticação de usuários, controle de acesso, validação de dados e tratamento de erros HTTP.