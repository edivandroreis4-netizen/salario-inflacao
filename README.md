# Salário x Inflação

Aplicação desenvolvida em JavaScript para consultar e comparar os valores do salário mínimo e os índices de inflação IPCA entre os anos de 2010 e 2020.

O projeto funciona diretamente no terminal utilizando Node.js e a biblioteca `readline-sync` para receber a opção escolhida pelo usuário.

## Funcionalidades

A aplicação apresenta três opções:

1. Listar os salários mínimos entre 2010 e 2020.
2. Listar os índices de inflação IPCA entre 2010 e 2020.
3. Comparar o percentual de aumento salarial com o IPCA de cada ano.

## Exemplo do menu

```text
Escolha uma das alternativas:

1 - Listar os salários mínimos de 2010 a 2020
2 - Listar o índice IPCA de 2010 a 2020
3 - Comparar o aumento salarial com o IPCA

Digite o número da sua escolha:
```

## Exemplo de comparação

```text
Ano: .........................2011
Salário mínimo: ..............R$ 545,00
Crescimento salarial: ........6,86%
Inflação IPCA: ...............6,50%
```

## Tecnologias utilizadas

* JavaScript
* Node.js
* readline-sync
* npm
* Visual Studio Code

## Conceitos praticados

Durante o desenvolvimento foram aplicados os seguintes conceitos:

* arrays;
* objetos;
* estruturas condicionais;
* `switch`;
* laços de repetição;
* entrada de dados pelo terminal;
* funções;
* cálculo de percentual;
* formatação de strings;
* `padEnd()`;
* `toFixed()`;
* `replace()`;
* `Intl.NumberFormat`;
* módulos ES com `import`.

## Estrutura do projeto

```text
Salário-nflação/
├── node_modules/
├── package.json
├── package-lock.json
├── salario.js
└── README.md
```

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

* Node.js
* npm

Para verificar se o Node.js está instalado:

```bash
node --version
```

Para verificar o npm:

```bash
npm --version
```

## Como executar o projeto

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta:

```bash
cd Salario-inflacao
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
node salario.js
```

## Dependência utilizada

A aplicação utiliza a biblioteca `readline-sync` para receber informações digitadas no terminal.

Instalação:

```bash
npm install readline-sync
```

## Configuração do package.json

O projeto utiliza módulos ES. Por isso, o arquivo `package.json` contém:

```json
{
  "type": "module",
  "dependencies": {
    "readline-sync": "^1.4.10"
  }
}
```

## Cálculo do crescimento salarial

O crescimento salarial é calculado com a fórmula:

```text
(valor atual - valor anterior) / valor anterior × 100
```

Exemplo:

```text
(545 - 510) / 510 × 100 = 6,86%
```

## Melhorias futuras

* Permitir consultar apenas um ano específico.
* Mostrar se o salário cresceu acima ou abaixo da inflação.
* Criar gráficos com Chart.js.
* Criar uma versão web com HTML, CSS e JavaScript.
* Exportar os resultados para PDF ou Excel.
* Adicionar mais anos à base de dados.

## Objetivo do projeto

Este projeto foi desenvolvido com fins educacionais para praticar fundamentos da linguagem JavaScript, manipulação de arrays, objetos, entrada de dados, cálculos e organização de código.

## Autor

Desenvolvido por **Edivandro Lima**

Estudante de Análise e Desenvolvimento de Sistemas
Desenvolvedor Full Stack em formação
