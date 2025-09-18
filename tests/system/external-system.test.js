// Teste de Sistema - Testa interface externa
const https = require("https")

describe("Sistema Externo - Teste de Sistema", () => {

  test("deve acessar Google e receber resposta válida", (done) => {
    const options = {
      hostname: "www.google.com",
      port: 443,
      path: "/",
      method: "GET",
      timeout: 8000
    }

    const req = https.request(options, (res) => {
      expect(res.statusCode).toBe(200)
      expect(res.headers["content-type"]).toContain("text/html")
      done()
    })

    req.on("error", (error) => {
      done(error)
    })

    req.on("timeout", () => {
      req.destroy()
      done(new Error("Timeout"))
    })

    req.end()
  }, 10000)

  test("deve acessar GitHub e receber resposta válida", (done) => {
    const options = {
      hostname: "github.com",
      port: 443,
      path: "/",
      method: "GET",
      timeout: 8000
    }

    const req = https.request(options, (res) => {
      expect(res.statusCode).toBe(200)
      expect(res.headers["content-type"]).toContain("text/html")
      done()
    })

    req.on("error", (error) => {
      done(error)
    })

    req.on("timeout", () => {
      req.destroy()
      done(new Error("Timeout"))
    })

    req.end()
  }, 10000)

})