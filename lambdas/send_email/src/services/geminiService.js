// src/services/geminiService.js
const { config } = require('../config/env');

/**
 * Monta o prompt para o Gemini.
 * Aqui você pode personalizar o estilo do diagnóstico.
 */
function buildPromptFromLog(logContext) {
  const baseInstruction = `
Você é um assistente especializado em observabilidade e segurança.
Receberá o contexto de um LOG com uma flag de anomalia.

Tarefas:
1. Explique em até 2 parágrafos o que parece estar acontecendo.
2. Liste possíveis causas-raiz (bullet points).
3. Sugira próximas ações objetivas para o time técnico.

Responda em português, de forma clara e objetiva.
  `.trim();

  const contextJson = JSON.stringify(logContext, null, 2);

  return `${baseInstruction}\n\nCONTEXT LOG (JSON):\n${contextJson}`;
}

/**
 * Faz a chamada ao Gemini via REST.
 * Usa o endpoint oficial: /models/{model}:generateContent
 */
async function analyzeLogWithGemini(logContext) {
  const apiKey = config.geminiApiKey;
  const model = config.geminiModel;

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY não configurada.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const prompt = buildPromptFromLog(logContext);

  const body = {
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ]
  };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'x-goog-api-key': apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const text = await response.text();
    console.error('Erro da API Gemini:', text);
    throw new Error(`Falha na chamada ao Gemini: HTTP ${response.status}`);
  }

  const data = await response.json();

  // Extrai o texto do primeiro candidato
  const textParts =
    data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') ||
    '';

  return textParts || 'Nenhuma resposta textual recebida do Gemini.';
}

module.exports = { analyzeLogWithGemini };
