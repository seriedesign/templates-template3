

- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/06-atendimento.png)

# ATENDIMENTO

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Páginas                                                          |
| **Onde será exibido**           | Página de atendimento                                            |
| **Cadastro exemplo em staging** | [Admin](https://template3.vnda.dev/admin/paginas/editar?id=atendimento) / [Página](https://template3.vnda.dev/p/atendimento) |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Titulo**    | :black_circle:      | Titulo da página                                       |
| **Url**       | :black_circle:      | `atendimento`                                          |
| **Descrição** | :no_entry:          |                                                        |
| **Descrição** | :black_circle:      | `.`                                                    |

&nbsp;

## FORMULÁRIO DE CONTATO

Criar formulário no [Admin](https://template3.vnda.dev/admin/config/mensagens-e-avisos/forms) com o assunto `contato`.

&nbsp;

## BANNER PRINCIPAL

***Informações:***

| Dúvida                          | Instrução                                                     |
| ------------------------------- | ------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                       |
| **Onde será exibido**           | Informações de contato                                        |
| **Cadastro exemplo em staging** | [Admin](https://template3.vnda.dev/admin/midias/editar?id=18) |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Imagem**    | :no_entry:          |                                                      |
| **Título**    | :black_circle:      |                                                      |
| **Subtítulo** | :large_blue_circle: | `{{título}} | {{subtítulo}}` ou somente `{{título}}` |
| **Descrição** | :large_blue_circle: | Texto                                                |
| **Externo?**  | :no_entry:          |                                                      |
| **URL**       | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `atendimento-banner`                                 |
| **Cor**       | :no_entry:          |                                                      |

&nbsp;

## TABS

***Informações:***

| Dúvida                          | Instrução                                                     |
| ------------------------------- | ------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                       |
| **Onde será exibido**           | Tabs da página de atendimento                                 |
| **Cadastro exemplo em staging** | [Admin](https://template3.vnda.dev/admin/midias/editar?id=17) |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                     |
| ------------- | ------------------- | ------------------------------ |
| **Imagem**    | :no_entry:          |                                |
| **Título**    | :black_circle:      | Alt da imagem                  |
| **Subtítulo** | :large_blue_circle: | Texto do accordion fechado     |
| **Descrição** | :large_blue_circle: | O conteúdo do accordion aberto |
| **Externo?**  | :no_entry:          |                                |
| **URL**       | :no_entry:          |                                |
| **Posição**   | :black_circle:      | `atendimento-item`             |
| **Cor**       | :no_entry:          |                                |

***
