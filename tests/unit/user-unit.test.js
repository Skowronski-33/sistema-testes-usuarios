// Teste de Unidade - Classe User
const { User } = require("../../src/user-system.js")

describe("Classe User - Testes de Unidade", () => {
  
  describe("Criação de usuário válido", () => {
    test("deve criar usuário com nome e email válidos", () => {
      const user = new User("João Silva", "joao.silva@email.com")
      
      expect(user.name).toBe("João Silva")
      expect(user.email).toBe("joao.silva@email.com")
      expect(user).toBeInstanceOf(User)
    })

    test("deve aceitar nomes com caracteres especiais", () => {
      const user = new User("José da Silva", "jose@email.com")
      
      expect(user.name).toBe("José da Silva")
      expect(user.email).toBe("jose@email.com")
    })

    test("deve aceitar emails com diferentes domínios", () => {
      const user = new User("Maria", "maria@gmail.com")
      
      expect(user.name).toBe("Maria")
      expect(user.email).toBe("maria@gmail.com")
    })
  })

  describe("Validação de campos obrigatórios", () => {
    test("deve lançar erro quando nome estiver vazio", () => {
      expect(() => {
        new User("", "usuario@email.com")
      }).toThrow("Nome e email são obrigatórios")
    })

    test("deve lançar erro quando email estiver vazio", () => {
      expect(() => {
        new User("Pedro", "")
      }).toThrow("Nome e email são obrigatórios")
    })

    test("deve lançar erro quando nome for null", () => {
      expect(() => {
        new User(null, "usuario@email.com")
      }).toThrow("Nome e email são obrigatórios")
    })

    test("deve lançar erro quando email for null", () => {
      expect(() => {
        new User("Ana", null)
      }).toThrow("Nome e email são obrigatórios")
    })

    test("deve lançar erro quando nome for undefined", () => {
      expect(() => {
        new User(undefined, "usuario@email.com")
      }).toThrow("Nome e email são obrigatórios")
    })

    test("deve lançar erro quando email for undefined", () => {
      expect(() => {
        new User("Carlos", undefined)
      }).toThrow("Nome e email são obrigatórios")
    })

    test("deve lançar erro quando ambos os campos estiverem vazios", () => {
      expect(() => {
        new User("", "")
      }).toThrow("Nome e email são obrigatórios")
    })
  })  
})