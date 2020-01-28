- - -


## Novidades 27/01/2020



- Submodule da Build para unificar o build de todos os projetos;
- submodule da Wiki para registro das orientações de cadastro em arquivos Markdown;
- controle de dependências via npm no arquivo `dependencies.js` no root do projeto;
- atualização do ambiente para rodar com a versão `12.13.1` do Node.



- - -


## Conteúdos

1. [Preparando o ambiente](#preparando-o-ambiente-rocket)
1. [Documentação](#documenta%C3%A7%C3%A3o)
1. [Estrutura do projeto](#estrutura-do-projeto)


- - -


## Preparando o ambiente :rocket:


### Adicionando o submodule[*](https://git-scm.com/book/en/v2/Git-Tools-Submodules) da Build ao projeto


```bash
npm run build
```

### Adicionando o submodule[*](https://git-scm.com/book/en/v2/Git-Tools-Submodules) da Wiki[*](https://docs.gitlab.com/ee/user/project/wiki/) ao projeto

Na Wiki do projeto é onde serão registradas as orientações de cadastro da respectiva loja.
**Primeiramente é necessário ir até o projeto no GitLab, ir em > Wiki > Crie sua primeira página e criar uma página, pode ser da `home.md`.**

```bash
npm run wiki
```

#### Para atualizar o submodule da Build ou da Wiki

```bash
npm run update
```


### Instalando as dependências

```bash
npm start
```

### Rodando a Build dos arquivos para começar o desenvolvimento

```bash
npm run dev
```


- - -



## Controle de dependências via npm



- instalar a dependência passando a flag `-D`, por exemplo:

```bash
npm i swiper -D
```

- **IMPORTANTE**: as dependências devem ser instaladas na raiz de cada projeto, jamais dentro da pasta do submodule da Build;
- no arquivo `dependencies.js` que está na raiz do projeto adicionar os arquivos que devem ser importados da dependência para o projeto, exemplo:

```
const basePath = '../node_modules';

module.exports = {
  modules: [
    {'swiper': {
      'files': [
        `${basePath}/swiper/js/swiper.min.js`
      ]
    }}
  ]
}

```

- por default, já estão nas dependências da estrutura_padrão: `jquery ^3.4.1`, `swiper 5.0.2` e `vanilla-lazyload" ^12.4.0`;
- também é possível adicionar uma função para cada módulo caso este possua particularidades (pasta de destino diferente, por exemplo);
- para passar uma função ao módulo é necessário criar uma função denominada **init** fora da matriz de **files** passando o `gulp` como parâmetro;
- abaixo um exemplo usando o Slick:

```

const path = require('path');
const basePath = '../node_modules';
const current_project = path.basename(__dirname);
const output_folder = `../../Dropbox/vnda_stg_${ current_project }`;

module.exports = {
  modules: [
    {'slick-carousel': {
      'files': [
        `${basePath}/slick-carousel/slick/ajax-loader.gif`,
        `${basePath}/slick-carousel/slick/slick.css`,
        `${basePath}/slick-carousel/slick/slick.min.js`,
        `${basePath}/slick-carousel/slick/fonts/slick.eot`,
        `${basePath}/slick-carousel/slick/fonts/slick.ttf`,
        `${basePath}/slick-carousel/slick/fonts/slick.woff`
      ],
      'init': function (gulp) {
        console.log('function module slick-carousel');
        
        return gulp.src(`${basePath}/slick-carousel/slick/fonts/slick.svg`, )
          .pipe(gulp.dest(`${ output_folder }/public/fonts/slick`))
      }
    }}
  ]
}

```


- - -


## Observações



- No script `npm run dev` usamos o plugin **concurrently** para rodar o Gulp e o Sass paralelamente;
- caso os arquivos parem de atualizar durante o desenvolvimento recomenda-se pausar o watcher e iniciar novamente;
- a Build é um repositório a parte que pode ser acessado [aqui](https://gitlab.com/vnda/setup/build) e possui suas próprias dependências.



- - -


## Documentação

[Primeiros passos na criação de um setup](https://docs.vnda.com.br/docs/setup/primeiros-passos/)

[Templates padrão](https://docs.vnda.com.br/docs/setup/templates/templates/)

[Noções básicas do Liquid](https://docs.vnda.com.br/docs/liquid/nocoes-basicas/)


- - -


## Estrutura do projeto

Cada setup possui um repositório no grupo `@vnda/setup`, baseados na `estrutura_padrao`.

A estrutura de _partials_ de arquivos SASS e Liquid varia de setup para setup, dependendo das necessidades do projeto. Arquivos padrão em todos os projetos estão demarcados abaixo:

```
.
├── assets                    # Folhas de estilo, scripts e recursos
    ├── fonts
    ├── images
    ├── javascripts
        └── store.js          # Script com as funções principais (`store` e `template_store`)
        └── variants.js       # Script de comportamento de variantes na página de produto.
    ├── sass
        ├── base              # Estilos base, variáveis e mixins (partials)
        ├── common            # Estilos comuns em todas as páginas (partials)
        ├── components        # Components, como formulários, carrosseis e o bloco de produto (partials).
        ├── pages             # Estilos específicos de páginas
            ├── account.scss
            ├── home_above.scss
            ├── home.css
            ├── login.scss
            ├── product_above.scss
            ├── product.scss
            ├── tag.scss
            └── search.scss
        ├── assets_above.scss # Estilos externos (antes da dobra)
        ├── assets.scss       # Estilos externos (depois da dobra)
        ├── main.scss         # Estilos comuns da loja (antes da dobra)
        └── style.scss        # Estilos comuns da loja (depois da dobra)
    └── stylesheets           # CSSes compilados (não alteramos eles diretamente)
├── liquids                   # As estruturas HTML das páginas
    ├── partials
        ├── common
            ├── header.liquid
            └── footer.liquid
        ├── product
            ├── images        # Estrutura da galeria de imagens dos produtos.
                └── ...
            ├── infos         # Informações básicas e formulário de compra
                └── ...
            ├── variants      # Estrutura das opções de atributos de produto.
                ├── _attributes.liquid
                ├── _variants.liquid
            └── _form_notify.liquid
    ├── account.liquid        # Minha Conta
    ├── cart_popup.liquid     # Conteúdo da popup do carrinho
    ├── home.liquid           # Capa
    ├── layout.liquid         # Estrutura básica (<head>, chamada de scripts, etc.)
    ├── login.liquid          # Login/Criar conta
    ├── page.liquid           # Páginas personalizadas do admin.
    ├── search.liquid         # Resultados de pesquisa (lista de produtos)
    └── tag.liquid            # Tag (lista de produtos)
├── @build                    # Submodule da Build utilizada em todos os projetos
├── @wiki                     # Submodule da Wiki do respectivo projeto com as orientações de cadastro
├── dependencies.js           # Controle de dependências do projeto em questão
└── package.json

```

- - -
