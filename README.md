# Sistema de Gerenciamento de Usuários com Suíte de Testes Completa

Este projeto acadêmico implementa um sistema básico de gerenciamento de usuários em JavaScript e demonstra uma estratégia de testes robusta em três níveis: **Unidade**, **Integração** e **Sistema**.

## 📖 Descrição do Projeto

O objetivo principal deste trabalho é ilustrar a aplicação prática de diferentes tipos de testes automatizados em um software. O sistema consiste em duas classes principais, `User` e `UserManager`, que permitem operações básicas de usuários em memória. Cada camada de interação do sistema é validada por uma abordagem de teste específica, garantindo a qualidade e a confiabilidade do código.

## ✨ Funcionalidades

  - **Gerenciamento de Usuários**: Adicionar, encontrar e listar usuários.
  - **Validação de Dados**: Garante que os dados do usuário (como nome e e-mail) estejam em um formato válido.
  - **Suíte de Testes Completa**:
      - **Testes de Unidade**: Validam a lógica interna da classe `User` de forma isolada.
      - **Testes de Integração**: Asseguram que as classes `User` e `UserManager` funcionem corretamente em conjunto.
      - **Testes de Sistema**: Verificam a comunicação com sistemas externos reais (Google e GitHub) para validar a conectividade.

## 🛠️ Tecnologias Utilizadas

  - **Linguagem**: JavaScript (ES6+)
  - **Ambiente de Execução**: Node.js
  - **Framework de Testes**: Jest
  - **Módulos Nativos**: `https` (para o teste de sistema)

## 🚀 Como Começar

Siga as instruções abaixo para configurar e executar o projeto em sua máquina local.

### Pré-requisitos

  - [Node.js](https://nodejs.org/) (versão 14 ou superior)
  - [Visual Studio Code](https://code.visualstudio.com/) (ou outro editor de sua preferência)

### Instalação

1.  Clone o repositório para sua máquina local (ou baixe o arquivo ZIP).
2.  Abra o diretório do projeto no Visual Studio Code.
3.  Abra o terminal integrado (`Ctrl + '`).
4.  Instale as dependências do projeto com o seguinte comando:

    npm install


## 🧪 Executando os Testes

O projeto está configurado para executar os testes de forma simples e organizada.

### Opção 1: Executar pelo Terminal

Você pode rodar a suíte de testes completa ou cada nível de forma independente:

# Rodar todos os testes (unidade, integração e sistema)
npm test

# Rodar apenas os testes de unidade
npm run test:unit

# Rodar apenas os testes de integração
npm run test:integration

# Rodar apenas o teste de sistema
npm run test:system
```

### Opção 2: Executar pela Interface do VS Code

1.  Instale a extensão [Jest](https://marketplace.visualstudio.com/items?itemName=Orta.vscode-jest) da Microsoft.
2.  Abra a aba "Testing" na barra lateral esquerda.
3.  Clique no ícone de "play" para executar todos os testes ou execute suítes específicas.

Os resultados serão exibidos diretamente na interface, indicando sucesso (✅) ou falha (❌).

## 📂 Estrutura de Arquivos

A estrutura do projeto foi organizada para separar claramente o código-fonte dos testes:

```
/
├── src/
│   └── user-system.js         # Código principal da aplicação
├── tests/
│   ├── unit/
│   │   └── user-unit.test.js      # Testes da classe User
│   ├── integration/
│   │   └── user-integration.test.js # Testes de User + UserManager
│   └── system/
│       └── external-system.test.js  # Teste de conectividade externa
├── package.json               # Dependências e scripts do projeto
└── README.md                  # Este arquivo
```

## ✍️ Autor

Pedro Henrique Skowronski