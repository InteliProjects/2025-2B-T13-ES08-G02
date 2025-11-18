#!/bin/bash
# Script de Deploy Automático Completo - Teste 3

set -e

export AWS_REGION=us-east-1
export AWS_DEFAULT_REGION=us-east-1
export PATH="$HOME/.local/bin:$PATH"

clear
echo "=========================================="
echo "🚀 DEPLOY AUTOMÁTICO - TESTE 3"
echo "=========================================="
echo ""

# Verifica se já tem credenciais configuradas
if aws sts get-caller-identity &>/dev/null 2>&1; then
    echo "✅ Credenciais AWS já configuradas!"
    echo ""
    aws sts get-caller-identity
    echo ""
    read -p "Usar estas credenciais? (S/n): " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Nn]$ ]]; then
        USE_EXISTING=true
    else
        USE_EXISTING=false
    fi
else
    USE_EXISTING=false
fi

if [ "$USE_EXISTING" = false ]; then
    echo "📋 Para fazer o deploy, você precisa das suas Access Keys da AWS."
    echo ""
    echo "Como obter:"
    echo "  1. Acesse o console AWS"
    echo "  2. Faça login na sua conta"
    echo "  3. Vá em IAM → Users → [seu-usuario] → Security credentials"
    echo "  4. Em 'Access keys', clique em 'Create access key'"
    echo "  5. Escolha 'Command Line Interface (CLI)'"
    echo "  6. Copie o Access Key ID e Secret Access Key"
    echo ""
    echo "⚠️  As credenciais serão salvas em ~/.aws/credentials"
    echo ""
    read -p "Pressione ENTER quando tiver as credenciais prontas..."
    echo ""
    
    read -p "Access Key ID: " ACCESS_KEY
    read -sp "Secret Access Key: " SECRET_KEY
    echo ""
    echo ""
    
    # Configura credenciais
    mkdir -p ~/.aws
    cat > ~/.aws/credentials << EOF
[default]
aws_access_key_id = $ACCESS_KEY
aws_secret_access_key = $SECRET_KEY
EOF
    
    cat > ~/.aws/config << EOF
[default]
region = us-east-1
EOF
    
    echo "✅ Credenciais configuradas!"
    
    # Testa credenciais
    echo "🔍 Validando credenciais..."
    if aws sts get-caller-identity &>/dev/null; then
        echo "✅ Credenciais validadas com sucesso!"
        aws sts get-caller-identity
    else
        echo "❌ Erro ao validar credenciais. Verifique se estão corretas."
        exit 1
    fi
fi

echo ""
echo "=========================================="
echo "📦 PREPARANDO AMBIENTE"
echo "=========================================="

# Instala dependências Python para Lambda
echo ""
echo "📦 Instalando dependências Python para Lambda ingest_logs..."
cd lambdas/ingest_logs
pip3 install -r requirements.txt -t . --quiet 2>/dev/null || {
    echo "⚠️  Algumas dependências podem já estar instaladas"
}
# Limpa cache Python
find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
find . -type f -name "*.pyc" -delete 2>/dev/null || true
find . -type d -name "*.dist-info" -exec rm -rf {} + 2>/dev/null || true
cd ../..

echo "✅ Dependências instaladas!"

echo ""
echo "=========================================="
echo "🔧 EXECUTANDO TERRAFORM"
echo "=========================================="

cd terraform

# Inicializa se necessário
if [ ! -d .terraform ]; then
    echo "🔧 Inicializando Terraform..."
    terraform init
fi

echo ""
echo "📋 Executando terraform plan..."
terraform plan -out=tfplan

echo ""
echo "=========================================="
echo "🚀 APLICANDO MUDANÇAS"
echo "=========================================="
echo ""
echo "Os seguintes recursos serão criados/atualizados:"
echo "  - Lambda: projeto_ingest_logs (Python 3.11)"
echo "  - DynamoDB: Tabela LogHub"
echo "  - API Gateway: Rota POST /events"
echo "  - Permissões IAM"
echo ""
read -p "Continuar com o deploy? (S/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Nn]$ ]]; then
    echo "Deploy cancelado."
    exit 0
fi

echo ""
echo "🚀 Aplicando mudanças (isso pode levar alguns minutos)..."
terraform apply tfplan

echo ""
echo "=========================================="
echo "✅ DEPLOY CONCLUÍDO COM SUCESSO!"
echo "=========================================="
echo ""

# Obtém outputs
API_ENDPOINT=$(terraform output -raw url_api_events 2>/dev/null || echo "")
TABLE_NAME=$(terraform output -raw log_hub_table_name 2>/dev/null || echo "LogHub")

echo "📊 INFORMAÇÕES DO DEPLOY:"
echo ""
terraform output
echo ""

if [ ! -z "$API_ENDPOINT" ]; then
    echo "=========================================="
    echo "🧪 EXECUTANDO TESTE AUTOMÁTICO"
    echo "=========================================="
    echo ""
    
    cd ..
    
    echo "🔍 Aguardando alguns segundos para a API ficar disponível..."
    sleep 5
    
    echo "🚀 Executando teste..."
    python3 testes/teste_03_ingest_logs.py "$API_ENDPOINT"
    
    TEST_RESULT=$?
    
    echo ""
    echo "=========================================="
    if [ $TEST_RESULT -eq 0 ]; then
        echo "✅ TESTE EXECUTADO COM SUCESSO!"
    else
        echo "⚠️  TESTE FALHOU - Verifique os logs acima"
    fi
    echo "=========================================="
    echo ""
    
    echo "📋 PRÓXIMOS PASSOS:"
    echo ""
    echo "1. Endpoint da API:"
    echo "   $API_ENDPOINT"
    echo ""
    echo "2. Tabela DynamoDB:"
    echo "   $TABLE_NAME"
    echo ""
    echo "3. Para executar o teste novamente:"
    echo "   python3 testes/teste_03_ingest_logs.py $API_ENDPOINT"
    echo ""
else
    echo "⚠️  Não foi possível obter o endpoint da API."
    echo "   Execute: cd terraform && terraform output"
fi

cd ..

echo ""
echo "🎉 Processo concluído!"
echo ""

