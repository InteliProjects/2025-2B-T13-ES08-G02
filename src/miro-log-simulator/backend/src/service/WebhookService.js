// ============================================
// SERVICE: ENVIAR PARA WEBHOOK
// ============================================
const axios = require('axios');
class WebhookService {
  
  static async sendToWebhook(webhookUrl, payload, retries = 3) {
    console.log('📤 Enviando log para webhook:', webhookUrl);
    console.log('📦 Payload:', JSON.stringify(payload, null, 2));

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const response = await axios.post(webhookUrl, payload, {
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'MiroSimulator/1.0',
            'X-Miro-Signature': this.generateSignature(payload)
          },
          timeout: 10000
        });

        console.log(`✅ Webhook enviado com sucesso (tentativa ${attempt})`);
        return {
          success: true,
          status: response.status,
          data: response.data,
          attempt
        };

      } catch (error) {
        console.error(`❌ Erro no envio (tentativa ${attempt}/${retries}):`, error.message);

        if (attempt === retries) {
          return {
            success: false,
            error: error.message,
            status: error.response?.status || 500,
            attempt
          };
        }

        // Aguardar antes de tentar novamente
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  static generateSignature(payload) {
    // Simulação de assinatura (no Miro real seria HMAC SHA256)
    const timestamp = Date.now();
    const data = JSON.stringify(payload);
    return `t=${timestamp},v1=simulated_signature_${data.length}`;
  }
}

module.exports = WebhookService;
