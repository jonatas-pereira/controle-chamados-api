<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

# Como executar o projeto

## Pré-requisitos

* Node.js 18 ou superior
* npm

## Clonando o repositório

```bash
git clone <url-do-repositorio>
cd <nome-do-projeto>
```

## Instalando as dependências

```bash
npm install
```

## Executando a aplicação

```bash
npm run start:dev
```

A API será iniciada em:

```text
http://localhost:3000
```

## Banco de dados

O projeto utiliza SQLite, portanto não é necessária a instalação ou configuração de um banco de dados externo.

Ao iniciar a aplicação, o arquivo do banco será criado automaticamente na raiz do projeto (caso não exista).

## Funcionalidades disponíveis

* Cadastro de chamados
* Listagem de chamados
* Edição de chamados
* Exclusão de chamados
* Filtros por atendente, prioridade e estado
* Busca por título

## Tecnologias utilizadas

* NestJS
* TypeORM
* SQLite
* TypeScript
* Class Validator

## Escolha das Tecnologias

### NestJS

O NestJS foi escolhido por fornecer uma estrutura organizada para o desenvolvimento de APIs, utilizando conceitos como módulos, serviços e controladores. Isso facilita a manutenção e a escalabilidade da aplicação.

### TypeScript

O TypeScript foi utilizado para adicionar tipagem estática ao JavaScript, reduzindo erros durante o desenvolvimento e melhorando a legibilidade e a manutenção do código.

### TypeORM

O TypeORM foi escolhido por facilitar a comunicação com o banco de dados através de entidades e repositórios, reduzindo a necessidade de escrever consultas SQL manualmente.

### SQLite

O SQLite foi utilizado por ser um banco de dados leve e que não exige instalação ou configuração de servidor. Essa escolha torna o projeto mais simples de executar e avaliar, sendo ideal para testes práticos.

### Vue.js

O Vue.js foi escolhido para o desenvolvimento da interface por possuir uma curva de aprendizado simples, boa organização dos componentes e ótima integração com APIs REST.

### Tailwind CSS

O Tailwind CSS foi utilizado para agilizar a construção da interface, permitindo criar layouts e componentes de forma rápida e consistente através de classes utilitárias.

Foram utilizadas também bibliotecas para validação de dados, como o Zod, para toastnotification, para chamadas a api entre outras.

