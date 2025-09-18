// Classe User para representar um usuário do sistema
class User {
  constructor(name, email) {
    if (!name || !email) {
      throw new Error("Nome e email são obrigatórios")
    }
    this.name = name
    this.email = email
  }
}

// Sistema de gerenciamento de usuários
class UserManager {
  constructor() {
    this.users = []
  }

  addUser(name, email) {
    const user = new User(name, email)
    this.users.push(user)
    return user
  }

  getUsers() {
    return this.users
  }

  findByEmail(email) {
    return this.users.find((user) => user.email === email)
  }
}

module.exports = { User, UserManager }
