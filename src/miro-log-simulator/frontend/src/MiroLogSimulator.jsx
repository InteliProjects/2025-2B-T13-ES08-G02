import React, { useState } from 'react';
import { Plus, Edit3, Move, Send, Trash2, Copy, Check, Server, Zap } from 'lucide-react';

const MiroLogSimulator = () => {
  const [logs, setLogs] = useState([]);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [backendUrl, setBackendUrl] = useState('http://localhost:3000');
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [lastResponse, setLastResponse] = useState(null);

  // Gerar log via backend
  const generateLog = async (eventType) => {
    try {
      const response = await fetch(`${backendUrl}/api/generate-log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventType })
      });

      const data = await response.json();
      
      if (data.success) {
        setLogs([data.log, ...logs]);
      } else {
        alert('❌ Erro ao gerar log');
      }
    } catch (error) {
      alert(`❌ Erro de conexão com backend: ${error.message}`);
    }
  };

  // Enviar log individual via backend
  const sendLog = async (eventType) => {
    if (!webhookUrl) {
      alert('Por favor, insira a URL do webhook primeiro');
      return;
    }

    setSending(true);
    try {
      const response = await fetch(`${backendUrl}/api/send-log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventType, webhookUrl })
      });

      const data = await response.json();
      setLastResponse(data);

      if (data.success) {
        setLogs([data.log, ...logs]);
        alert('✅ Log enviado com sucesso para o webhook!');
      } else {
        alert(`❌ Erro ao enviar: ${data.error}`);
      }
    } catch (error) {
      alert(`❌ Erro de conexão: ${error.message}`);
    } finally {
      setSending(false);
    }
  };

  // Enviar batch de logs
  const sendBatch = async () => {
    if (!webhookUrl) {
      alert('Por favor, insira a URL do webhook');
      return;
    }

    if (logs.length === 0) {
      alert('Gere pelo menos um log antes de enviar');
      return;
    }

    setSending(true);
    try {
      const response = await fetch(`${backendUrl}/api/send-batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logs, webhookUrl })
      });

      const data = await response.json();
      setLastResponse(data);

      alert(`✅ ${data.successful}/${data.total} logs enviados com sucesso!`);
    } catch (error) {
      alert(`❌ Erro de conexão: ${error.message}`);
    } finally {
      setSending(false);
    }
  };

  // Simular workflow completo
  const simulateWorkflow = async () => {
    if (!webhookUrl) {
      alert('Por favor, insira a URL do webhook');
      return;
    }

    setSending(true);
    try {
      const response = await fetch(`${backendUrl}/api/simulate-workflow`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ webhookUrl })
      });

      const data = await response.json();
      setLastResponse(data);

      alert('✅ Workflow completo simulado: criar → editar → mover');
    } catch (error) {
      alert(`❌ Erro de conexão: ${error.message}`);
    } finally {
      setSending(false);
    }
  };

  const copyLog = (log) => {
    navigator.clipboard.writeText(JSON.stringify(log, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                🎨 Simulador de Logs do Miro
              </h1>
              <p className="text-gray-600 mt-1">
                Sistema completo: Frontend → Backend → Webhook
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Total de logs</div>
              <div className="text-3xl font-bold text-indigo-600">{logs.length}</div>
            </div>
          </div>

          {/* Configurações */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Server size={16} />
                URL do Backend
              </label>
              <input
                type="text"
                value={backendUrl}
                onChange={(e) => setBackendUrl(e.target.value)}
                placeholder="http://localhost:3000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Zap size={16} />
                URL do Webhook (API Gateway)
              </label>
              <input
                type="text"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://api-gateway.com/webhook"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Ações Rápidas */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 mb-4">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Zap size={18} />
              Ações Rápidas (gera + envia direto)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                onClick={() => sendLog('created')}
                disabled={sending}
                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white text-sm font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                ⚡ Criar
              </button>
              <button
                onClick={() => sendLog('updated')}
                disabled={sending}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white text-sm font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                ⚡ Editar
              </button>
              <button
                onClick={() => sendLog('moved')}
                disabled={sending}
                className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white text-sm font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                ⚡ Mover
              </button>
              <button
                onClick={simulateWorkflow}
                disabled={sending}
                className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white text-sm font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                🎬 Workflow
              </button>
            </div>
          </div>

          {/* Botões de geração local */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              📝 Gerar Logs Locais (sem enviar)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => generateLog('created')}
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                <Plus size={20} />
                Criar Card
              </button>
              
              <button
                onClick={() => generateLog('updated')}
                className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                <Edit3 size={20} />
                Editar Card
              </button>
              
              <button
                onClick={() => generateLog('moved')}
                className="flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                <Move size={20} />
                Mover Card
              </button>
            </div>
          </div>

          {/* Enviar batch */}
          {logs.length > 0 && (
            <div className="mt-4 pt-4 border-t">
              <button
                onClick={sendBatch}
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                <Send size={18} />
                {sending ? 'Enviando...' : `Enviar ${logs.length} log(s) para Webhook`}
              </button>
            </div>
          )}
        </div>

        {/* Última Resposta */}
        {lastResponse && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">
              📡 Última Resposta do Backend
            </h2>
            <pre className="bg-gray-50 p-4 rounded text-xs overflow-x-auto">
              {JSON.stringify(lastResponse, null, 2)}
            </pre>
          </div>
        )}

        {/* Lista de Logs */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              📋 Logs Gerados
            </h2>
            {logs.length > 0 && (
              <button
                onClick={() => setLogs([])}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold"
              >
                <Trash2 size={18} />
                Limpar Tudo
              </button>
            )}
          </div>

          {logs.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p className="text-lg">Nenhum log gerado ainda</p>
              <p className="text-sm mt-2">Use os botões acima para gerar ou enviar logs</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {logs.map((log, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        log.event === 'item_created' ? 'bg-green-100 text-green-700' :
                        log.event === 'item_updated' ? 'bg-blue-100 text-blue-700' :
                        log.event === 'item_moved' ? 'bg-purple-100 text-purple-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {log.event}
                      </span>
                      <span className="text-xs text-gray-500">{log.timestamp}</span>
                    </div>
                    <button
                      onClick={() => copyLog(log)}
                      className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 text-sm"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      {copied ? 'Copiado!' : 'Copiar'}
                    </button>
                  </div>
                  <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto">
                    {JSON.stringify(log, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>💡 Arquitetura: Frontend → Backend Express → API Gateway Webhook</p>
          <p className="mt-1">Board ID fixo: <code className="bg-gray-200 px-2 py-1 rounded">3458764595883030614</code></p>
        </div>
      </div>
    </div>
  );
};

export default MiroLogSimulator;