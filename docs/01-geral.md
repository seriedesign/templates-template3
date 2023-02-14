- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/01-geral.png)

# GERAL

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

## POPUP DE NEWSLETTER

**_Observações:_**

Criar formulário no [Admin](https://template3.vnda.dev/admin/config/mensagens-e-avisos/forms) com o assunto `newsletter`. Serve para o popup e a newsletter do rodapé.

&nbsp;

**_Informações:_**

| Dúvida                | Instrução                                              |
| --------------------- | ------------------------------------------------------ |
| **Onde cadastrar**    | Banners                                                |
| **Onde será exibido** | Popup com newsletter que aparece uma vez a cada 7 dias |
| **Cadastro exemplo**  | [Admin](https://template3.vnda.dev/admin/banner/editar?id=33)    |

&nbsp;

**_Orientações sobre os campos:_**

| Campo         | Funcional?          | Orientação                                                 |
| ------------- | ------------------- | ---------------------------------------------------------- |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 550x680 pixels                           |
| **Título**    | :black_circle:      | Controle interno                                           |
| **Subtítulo** | :no_entry:          |                                                            |
| **Descrição** | :large_blue_circle: | Texto da popup                                             |
| **Externo?**  | :no_entry:          |                                                            |
| **URL**       | :no_entry:          |                                                            |
| **Posição**   | :black_circle:      | `newsletter-popup`                                         |
| **Cor**       | :large_blue_circle: | Opcional, se selecionado irá mudar a cor de fundo da popup |

**Obs**: Caso deseje trocar o texto após o envio do formulário, separar os dois textos com `---` o campo descrição. O segundo texto (abaixo da divisão) será exibido somente se o formulário de newsletter for enviado corretamente.

&nbsp;

### HEADER

## BANNER FAIXA TOPO

**_Informações:_**

| Dúvida                | Instrução                                                     |
| --------------------- | ------------------------------------------------------------- |
| **Onde cadastrar**    | Banners                                                       |
| **Onde será exibido** | Banner faixa a cima do header                                 |
| **Cadastro exemplo**  | [Admin](https://template3.vnda.dev/admin/banner/editar?id=56) |

&nbsp;

**_Orientações sobre os campos:_**

| Campo         | Funcional?          | Orientação            |
| ------------- | ------------------- | --------------------- |
| **Imagem**    | :no_entry:          |                       |
| **Título**    | :black_circle:      | Controle interno      |
| **Subtítulo** | :large_blue_circle: | Cor do texto em hex   |
| **Descrição** | :large_blue_circle: | Texto do banner faixa |
| **Externo?**  | :no_entry:          |                       |
| **URL**       | :no_entry:          |                       |
| **Posição**   | :black_circle:      | `geral-faixa-topo`    |
| **Cor**       | :large_blue_circle: | Cor do fundo          |

&nbsp;

## MENU PRINCIPAL

**_Informações:_**

| Dúvida                | Instrução                                           |
| --------------------- | --------------------------------------------------- |
| **Onde cadastrar**    | Menu                                                |
| **Onde será exibido** | Menus principal do site                             |
| **Níveis**            | 3 níveis                                            |
| **Cadastro exemplo**  | [Admin](https://template3.vnda.dev/admin/navegacao) |

&nbsp;

**_Orientações sobre os campos:_**

| Campo         | Funcional?          | Orientação                                                     |
| ------------- | ------------------- | -------------------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                                 |
| **Tooltip**   | :black_circle:      | Cor do texto do menu                                           |
| **Descrição** | :no_entry:          |                                                                |
| **Posição**   | :black_circle:      | `principal`                                                    |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba           |
| **URL**       | :black_circle:      | Link de direcionamento, se for `#` o menu não vai ser clicável |

&nbsp;

### RODAPÉ

## NEWSLETTER

**_Informações:_**

| Dúvida                | Instrução                                                     |
| --------------------- | ------------------------------------------------------------- |
| **Onde cadastrar**    | Banners                                                       |
| **Onde será exibido** | Texto do bloco de newsletter do rodapé                        |
| **Cadastro exemplo**  | [Admin](https://template3.vnda.dev/admin/banner/editar?id=10) |

&nbsp;

**_Orientações sobre os campos:_**

| Campo         | Funcional?          | Orientação           |
| ------------- | ------------------- | -------------------- |
| **Imagem**    | :large_blue_circle: |                      |
| **Título**    | :black_circle:      | Não exibido no front |
| **Subtítulo** | :large_blue_circle: | Título da newsletter |
| **Descrição** | :large_blue_circle: | Breve descrição      |
| **Externo?**  | :no_entry:          |                      |
| **URL**       | :no_entry:          |                      |
| **Posição**   | :black_circle:      | `newsletter-rodape`  |
| **Cor**       | :no_entry:          |                      |

&nbsp;

## LOGO DO RODAPÉ

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Logo da loja                                                     |
| **Cadastro exemplo em staging** | [Admin](https://template3.vnda.com.br/admin/midias/editar?id=11) |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                       |
| ------------- | ------------------- | -------------------------------- |
| **Imagem**    | :large_blue_circle: | Tamanho máximo 200x200           |
| **Título**    | :black_circle:      | Não exibido no front             |
| **Subtítulo** | :no_entry:          |                                  |
| **Descrição** | :no_entry:          |                                  |
| **Externo?**  | :no_entry:          |                                  |
| **URL**       | :no_entry:          |                                  |
| **Posição**   | :black_circle:      | `logo-branco`                    |
| **Cor**       | :no_entry:          |                                  |

&nbsp;

## MENU FOOTER

***Informações:***

| Dúvida                          | Instrução                                              |
| ------------------------------- | ------------------------------------------------------ |
| **Onde cadastrar**              | Menu                                                   |
| **Onde será exibido**           | Menu do rodapé                                         |
| **Níveis**                      | 1 nível                                                |
| **Cadastro exemplo em staging** | [Admin](https://template3.vnda.com.br/admin/navegacao) |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                       |
| **Tooltip**   | :no_entry:          |                                                      |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `footer`                                             |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |

&nbsp;

## REDES SOCIAIS

***Informações:***

| Dúvida                          | Instrução                                              |
| ------------------------------- | ------------------------------------------------------ |
| **Onde cadastrar**              | Menu                                                   |
| **Onde será exibido**           | Links de redes sociais do rodapé                       |
| **Níveis**                      | 1 nível                                                |
| **Cadastro exemplo em staging** | [Admin](https://template3.vnda.com.br/admin/navegacao) |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                       |
| **Tooltip**   | :large_blue_circle: | nome do icone                                        |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `social`                                             |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |

&nbsp;

***Observações***

Foram previstos os seguintes icones: instagram, twitter, facebook e youtube

&nbsp;

## INFORMAÇÕES DE CONTATO

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Informações de contato                                           |
| **Cadastro exemplo em staging** | [Admin](https://template3.vnda.dev/admin/midias/editar?id=12)    |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                    |
| ------------- | ------------------- | --------------------------------------------- |
| **Imagem**    | :no_entry:          |                                               |
| **Título**    | :black_circle:      | Alt da imagem                                 |
| **Subtítulo** | :no_entry:          |                                               |
| **Descrição** | :large_blue_circle: | Texto com informações conforme exemplo abaixo |
| **Externo?**  | :no_entry:          |                                               |
| **URL**       | :no_entry:          |                                               |
| **Posição**   | :black_circle:      | `infos-footer`                                |
| **Cor**       | :no_entry:          |                                               |

&nbsp;

**Observações**

Exemplo de markdown na descrição do banner:

```md
[email@email.com.br](mailto:email@email.com.br)
[(00) 00000-000](tel:000000000000)
CNPJ 00.000.000/0000-00
```

***
