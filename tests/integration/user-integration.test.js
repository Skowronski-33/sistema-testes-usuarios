// Teste de Integração - UserManager e User trabalhando juntos
const { User, UserManager } = require("../../src/user-system.js")

describe("UserManager - Testes de Integração", () => {
  let manager

  beforeEach(() => {
    manager = new UserManager()
  })

  describe("Adição e listagem de usuários", () => {
    test("deve adicionar usuário único e listar corretamente", () => {
      const addedUser = manager.addUser("João Silva", "joao@email.com")

      expect(addedUser).toBeInstanceOf(User)
      expect(addedUser.name).toBe("João Silva")
      expect(addedUser.email).toBe("joao@email.com")

      const users = manager.getUsers()
      expect(users).toHaveLength(1)
      expect(users[0]).toBe(addedUser)
    })

    test("deve adicionar múltiplos usuários e manter ordem", () => {
      manager.addUser("João Silva", "joao@email.com")
      manager.addUser("Maria Santos", "maria@email.com")
      manager.addUser("Pedro Costa", "pedro@email.com")

      const users = manager.getUsers()
      expect(users).toHaveLength(3)
      expect(users[0].name).toBe("João Silva")
      expect(users[1].name).toBe("Maria Santos")
      expect(users[2].name).toBe("Pedro Costa")
      
      // Verificar que todos são instâncias de User
      users.forEach(user => {
        expect(user).toBeInstanceOf(User)
      })
    })

    test("deve retornar array vazio quando não há usuários", () => {
      const users = manager.getUsers()
      
      expect(users).toBeInstanceOf(Array)
      expect(users).toHaveLength(0)
    })

    test("deve manter integridade dos dados após múltiplas operações", () => {
      // Adicionar usuários
      const user1 = manager.addUser("Ana", "ana@email.com")
      const user2 = manager.addUser("Bruno", "bruno@email.com")

      // Verificar se os dados permanecem íntegros
      const users = manager.getUsers()
      expect(users[0].name).toBe(user1.name)
      expect(users[0].email).toBe(user1.email)
      expect(users[1].name).toBe(user2.name)
      expect(users[1].email).toBe(user2.email)
    })
  })

  describe("Busca de usuários por email", () => {
    beforeEach(() => {
      manager.addUser("Carlos Oliveira", "carlos@email.com")
      manager.addUser("Fernanda Lima", "fernanda@gmail.com")
      manager.addUser("Roberto Silva", "roberto@yahoo.com")
    })

    test("deve encontrar usuário existente por email exato", () => {
      const found = manager.findByEmail("carlos@email.com")
      
      expect(found).toBeInstanceOf(User)
      expect(found.name).toBe("Carlos Oliveira")
      expect(found.email).toBe("carlos@email.com")
    })

    test("deve encontrar usuário com email de diferentes domínios", () => {
      const foundGmail = manager.findByEmail("fernanda@gmail.com")
      const foundYahoo = manager.findByEmail("roberto@yahoo.com")
      
      expect(foundGmail.name).toBe("Fernanda Lima")
      expect(foundYahoo.name).toBe("Roberto Silva")
    })

    test("deve retornar undefined para email inexistente", () => {
      const found = manager.findByEmail("inexistente@email.com")
      
      expect(found).toBeUndefined()
    })

    test("deve ser case-sensitive na busca por email", () => {
      const found = manager.findByEmail("CARLOS@EMAIL.COM")
      
      expect(found).toBeUndefined()
    })

    test("deve retornar undefined para email vazio", () => {
      const found = manager.findByEmail("")
      
      expect(found).toBeUndefined()
    })

    test("deve retornar undefined para email null", () => {
      const found = manager.findByEmail(null)
      
      expect(found).toBeUndefined()
    })
  })

  describe("Validação de dados durante operações", () => {
    test("deve propagar erro de validação da classe User", () => {
      expect(() => {
        manager.addUser("", "email@email.com")
      }).toThrow("Nome e email são obrigatórios")

      expect(() => {
        manager.addUser("Nome", "")
      }).toThrow("Nome e email são obrigatórios")
    })

    test("deve manter lista íntegra após erro de validação", () => {
      manager.addUser("Usuário Válido", "valido@email.com")
      
      expect(() => {
        manager.addUser("", "invalido@email.com")
      }).toThrow()

      const users = manager.getUsers()
      expect(users).toHaveLength(1)
      expect(users[0].name).toBe("Usuário Válido")
    })
  })

  describe("Comportamento com emails duplicados", () => {
    test("deve permitir adicionar usuários com emails diferentes", () => {
      manager.addUser("João", "joao@email.com")
      manager.addUser("João", "joao@gmail.com")

      const users = manager.getUsers()
      expect(users).toHaveLength(2)
    })

    test("deve permitir adicionar usuários com mesmo email (sem validação de unicidade)", () => {
      manager.addUser("João", "joao@email.com")
      manager.addUser("Maria", "joao@email.com")

      const users = manager.getUsers()
      expect(users).toHaveLength(2)
      
      // findByEmail deve retornar o primeiro encontrado
      const found = manager.findByEmail("joao@email.com")
      expect(found.name).toBe("João")
    })
  })

  describe("Isolamento entre instâncias", () => {
    test("deve manter dados separados entre diferentes instâncias de UserManager", () => {
      const manager2 = new UserManager()
      
      manager.addUser("Usuário 1", "user1@email.com")
      manager2.addUser("Usuário 2", "user2@email.com")

      expect(manager.getUsers()).toHaveLength(1)
      expect(manager2.getUsers()).toHaveLength(1)
      expect(manager.getUsers()[0].name).toBe("Usuário 1")
      expect(manager2.getUsers()[0].name).toBe("Usuário 2")
    })
  })

  describe("Operações em sequência", () => {
    test("deve executar operações combinadas corretamente", () => {
      // Adicionar usuários
      manager.addUser("Ana", "ana@email.com")
      manager.addUser("Bruno", "bruno@email.com")
      manager.addUser("Carla", "carla@email.com")

      // Verificar lista completa
      expect(manager.getUsers()).toHaveLength(3)

      // Buscar usuários específicos
      const ana = manager.findByEmail("ana@email.com")
      const bruno = manager.findByEmail("bruno@email.com")
      
      expect(ana.name).toBe("Ana")
      expect(bruno.name).toBe("Bruno")

      // Verificar que a busca não afeta a lista
      expect(manager.getUsers()).toHaveLength(3)
    })
  })
})