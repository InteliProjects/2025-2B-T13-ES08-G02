// ============================================
// TESTES: ROTAS DA API
// ============================================

const request = require("supertest");
const express = require("express");
const logRoutes = require("../../../../../src/miro-log-simulator/backend/src/routes/logRoutes");

const app = express();
app.use(express.json());
app.use("/api", logRoutes);

describe("Rotas da API", () => {
  describe("GET /api/health", () => {
    test("deve retornar status ok", async () => {
      const response = await request(app).get("/api/health").expect(200);

      expect(response.body).toHaveProperty("status", "ok");
      expect(response.body).toHaveProperty("service", "Miro Log Simulator");
      expect(response.body).toHaveProperty("timestamp");
    });
  });

  describe("POST /api/generate-log", () => {
    test("deve gerar log de criação", async () => {
      const response = await request(app)
        .post("/api/generate-log")
        .send({ eventType: "created" })
        .expect(200);

      expect(response.body).toHaveProperty("success", true);
      expect(response.body).toHaveProperty("log");
      expect(response.body.log).toHaveProperty("event", "item_created");
      expect(response.body.log).toHaveProperty("item");
    });

    test("deve gerar log de atualização", async () => {
      const response = await request(app)
        .post("/api/generate-log")
        .send({ eventType: "updated" })
        .expect(200);

      expect(response.body).toHaveProperty("success", true);
      expect(response.body.log).toHaveProperty("event", "item_updated");
    });

    test("deve gerar log de movimento", async () => {
      const response = await request(app)
        .post("/api/generate-log")
        .send({ eventType: "moved" })
        .expect(200);

      expect(response.body).toHaveProperty("success", true);
      expect(response.body.log).toHaveProperty("event", "item_moved");
    });

    test("deve gerar log de deleção", async () => {
      const response = await request(app)
        .post("/api/generate-log")
        .send({ eventType: "deleted" })
        .expect(200);

      expect(response.body).toHaveProperty("success", true);
      expect(response.body.log).toHaveProperty("event", "item_deleted");
    });

    test("deve retornar erro para tipo de evento inválido", async () => {
      const response = await request(app)
        .post("/api/generate-log")
        .send({ eventType: "invalid" })
        .expect(400);

      expect(response.body).toHaveProperty("error", "Tipo de evento inválido");
    });

    test("deve retornar erro quando eventType não é fornecido", async () => {
      const response = await request(app)
        .post("/api/generate-log")
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty("error", "Tipo de evento inválido");
    });
  });

  describe("POST /api/send-log", () => {
    test("deve retornar erro quando webhookUrl não é fornecido", async () => {
      const response = await request(app)
        .post("/api/send-log")
        .send({ eventType: "created" })
        .expect(400);

      expect(response.body).toHaveProperty(
        "error",
        "URL do webhook é obrigatória"
      );
    });

    test("deve retornar erro para tipo de evento inválido", async () => {
      const response = await request(app)
        .post("/api/send-log")
        .send({
          eventType: "invalid",
          webhookUrl: "https://example.com/webhook",
        })
        .expect(400);

      expect(response.body).toHaveProperty("error", "Tipo de evento inválido");
    });
  });

  describe("POST /api/send-batch", () => {
    test("deve retornar erro quando webhookUrl não é fornecido", async () => {
      const response = await request(app)
        .post("/api/send-batch")
        .send({ logs: [] })
        .expect(400);

      expect(response.body).toHaveProperty(
        "error",
        "URL do webhook é obrigatória"
      );
    });

    test("deve retornar erro quando logs não é um array", async () => {
      const response = await request(app)
        .post("/api/send-batch")
        .send({
          logs: "not-an-array",
          webhookUrl: "https://example.com/webhook",
        })
        .expect(400);

      expect(response.body).toHaveProperty("error", "Lista de logs inválida");
    });

    test("deve retornar erro quando logs está vazio", async () => {
      const response = await request(app)
        .post("/api/send-batch")
        .send({
          logs: [],
          webhookUrl: "https://example.com/webhook",
        })
        .expect(400);

      expect(response.body).toHaveProperty("error", "Lista de logs inválida");
    });
  });

  describe("POST /api/simulate-workflow", () => {
    test("deve retornar erro quando webhookUrl não é fornecido", async () => {
      const response = await request(app)
        .post("/api/simulate-workflow")
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty(
        "error",
        "URL do webhook é obrigatória"
      );
    });
  });
});
