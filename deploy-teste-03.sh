#!/bin/bash
# Script de deploy automático do Teste 3 - Log Centralizado

set -e

echo "=========================================="
echo "Deploy do Teste 3 - Log Centralizado"
echo "=========================================="

# Configurações
export AWS_REGION=us-east-1
export AWS_DEFAULT_REGION=us-east-1

# Verifica se as credenciais AWS estão configuradas
if [ -z "$AWS_ACCESS_KEY_ID" ] && [ ! -f ~/.aws/credentials ]; then
    echo ""
    echo "⚠️  Credenciais AWS não encontradas!"
    echo ""
    echo "Para configurar as credenciais, você tem duas opções:"
    echo ""
    echo "OPÇÃO 1: Variáveis de ambiente (recomendado para este script)"
    echo "  export AWS_ACCESS_KEY_ID='sua-access-key'"
    echo "  export AWS_SECRET_ACCESS_KEY='sua-secret-key'"
    echo "  export AWS_REGION=us-east-1"
    echo ""
    echo "OPÇÃO 2: Arquivo de credenciais"
    echo "  mkdir -p ~/.aws"
    echo "  cat > ~/.aws/credentials << EOF"
    echo "  [default]"
    echo "  aws_access_key_id = sua-access-key"
    echo "  aws_secret_access_key = sua-secret-key"
    echo "  EOF"
    echo ""
    echo "Para obter as credenciais:"
    echo "1. Acesse o console AWS"
    echo "2. Faça login na sua conta"
    echo "3. Vá em IAM > Users > [seu-usuario] > Security credentials"
    echo "4. Crie uma Access Key se não existir"
    echo ""
    read -p "Pressione ENTER após configurar as credenciais..."
fi

# Verifica Terraform
if ! command -v terraform &> /dev/null; then
    TERRAFORM="/opt/homebrew/bin/terraform"
else
    TERRAFORM="terraform"
fi

if [ ! -f "$TERRAFORM" ] && ! command -v terraform &> /dev/null; then
    echo "❌ Terraform não encontrado!"
    exit 1
fi

echo ""
echo "📦 Instalando dependências Python para Lambda..."
cd lambdas/ingest_logs
if [ -f requirements.txt ]; then
    pip3 install -r requirements.txt -t . --quiet 2>/dev/null || {
        echo "⚠️  Aviso: Algumas dependências podem já estar instaladas"
    }
    # Limpa cache Python
    find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
    find . -type f -name "*.pyc" -delete 2>/dev/null || true
fi
cd ../..

echo ""
echo "🔧 Inicializando Terraform..."
cd terraform
$TERRAFORM init -upgrade

echo ""
echo "📋 Executando terraform plan..."
$TERRAFORM plan -out=tfplan

echo ""
echo "🚀 Aplicando mudanças..."
$TERRAFORM apply tfplan

echo ""
echo "✅ Deploy concluído!"
echo ""
echo "📊 Outputs:"
$TERRAFORM output

cd ..

echo ""
echo "=========================================="
echo "Deploy finalizado com sucesso!"
echo "=========================================="

