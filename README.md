# Sistema de Gerenciamento de Usuários com Suíte de Testes

Sistema simples de gerenciamento de usuários que demonstra estratégias de testes automatizados em três níveis: **Unidade**, **Integração** e **Sistema**.

## Descrição

Projeto acadêmico que ilustra a aplicação prática de diferentes tipos de testes automatizados. Implementa duas classes (`User` e `UserManager`) para operações básicas de usuários, com cada nível do sistema validado por uma abordagem de teste específica.

## Funcionalidades

- **Gerenciamento**: Adicionar, buscar e listar usuários
- **Validação**: Campos obrigatórios (nome e email)
- **Testes completos**: Unidade, integração e sistema

## Tipos de Teste

**Testes de Unidade**
- Validam a classe `User` isoladamente
- Verificam validações e tratamento de erros

**Testes de Integração**  
- Testam `User` e `UserManager` trabalhando juntos
- Garantem funcionamento correto entre componentes

**Testes de Sistema**
- Validam conectividade externa (Google e GitHub)
- Simulam integrações com APIs reais

## Tecnologias

- JavaScript (ES6+)
- Node.js
- Jest
- HTTPS (testes de sistema)

## Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/sistema-testes-usuarios.git
   cd sistema-testes-usuarios
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

## Executando os Testes

**Todos os testes:**
```bash
npm test
```

**Por tipo:**
```bash
npm run test:unit        # Apenas testes de unidade
npm run test:integration # Apenas testes de integração  
npm run test:system      # Apenas testes de sistema
```

## Estrutura do Projeto

```
├── src/
│   └── user-system.js           # Classes principais
├── tests/
│   ├── unit/
│   │   └── user-unit.test.js         # Testes da classe User
│   ├── integration/
│   │   └── user-integration.test.js  # Testes integrados
│   └── system/
│       └── external-system.test.js   # Testes externos
├── package.json
└── README.md
```

## Resultados dos Testes

- ✅ 10 testes de unidade
- ✅ 16 testes de integração  
- ✅ 6 testes de sistema
- ✅ 100% cobertura das classes principais

## Autor

Pedro Henrique Skowronski
