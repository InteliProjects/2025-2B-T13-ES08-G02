// ============================================
// TESTES: SERVIÇO DE WEBHOOK
// ============================================

const axios = require("axios");
const WebhookService = require("../../../../../src/miro-log-simulator/backend/src/service/WebhookService");

// Mock do axios
jest.mock("axios");

describe("WebhookService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("generateSignature()", () => {
    test("deve gerar uma assinatura no formato correto", () => {
      const payload = { test: "data" };
      const signature = WebhookService.generateSignature(payload);

      expect(signature).toMatch(/^t=\d+,v1=simulated_signature_\d+$/);
      expect(signature).toContain("t=");
      expect(signature).toContain("v1=simulated_signature_");
    });

    test("deve gerar assinaturas diferentes para payloads diferentes", () => {
      const payload1 = { test: "data1" };
      const payload2 = { test: "data2" };

      const sig1 = WebhookService.generateSignature(payload1);
      const sig2 = WebhookService.generateSignature(payload2);

      expect(sig1).not.toBe(sig2);
    });
  });

  describe("sendToWebhook()", () => {
    test("deve enviar com sucesso e retornar resultado positivo", async () => {
      const mockResponse = {
        status: 200,
        data: { received: true },
      };

      axios.post.mockResolvedValue(mockResponse);

      const result = await WebhookService.sendToWebhook(
        "https://example.com/webhook",
        { test: "data" }
      );

      expect(result.success).toBe(true);
      expect(result.status).toBe(200);
      expect(result.attempt).toBe(1);
      expect(axios.post).toHaveBeenCalledTimes(1);
    });

    test("deve retentar em caso de falha", async () => {
      const mockError = new Error("Network Error");
      axios.post.mockRejectedValue(mockError);

      // Mock do setTimeout para não esperar
      jest.useFakeTimers();

      const promise = WebhookService.sendToWebhook(
        "https://example.com/webhook",
        { test: "data" },
        2 // apenas 2 tentativas para teste rápido
      );

      // Avançar os timers
      jest.advanceTimersByTime(2000);

      const result = await promise;

      expect(result.success).toBe(false);
      expect(result.attempt).toBe(2);
      expect(axios.post).toHaveBeenCalledTimes(2);

      jest.useRealTimers();
    });

    test("deve incluir headers corretos na requisição", async () => {
      const mockResponse = { status: 200, data: {} };
      axios.post.mockResolvedValue(mockResponse);

      const payload = { test: "data" };
      await WebhookService.sendToWebhook(
        "https://example.com/webhook",
        payload
      );

      expect(axios.post).toHaveBeenCalledWith(
        "https://example.com/webhook",
        payload,
        expect.objectContaining({
          headers: expect.objectContaining({
            "Content-Type": "application/json",
            "User-Agent": "MiroSimulator/1.0",
            "X-Miro-Signature": expect.any(String),
          }),
          timeout: 10000,
        })
      );
    });
  });
});
