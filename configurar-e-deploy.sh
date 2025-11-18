#!/bin/bash
# Script completo: Configura credenciais e faz deploy

set -e

export AWS_REGION=us-east-1
export AWS_DEFAULT_REGION=us-east-1
export PATH="$HOME/.local/bin:$PATH"

echo "=========================================="
echo "Configuração e Deploy Automático"
echo "=========================================="

# Verifica se já tem credenciais
if aws sts get-caller-identity &>/dev/null; then
    echo "✅ Credenciais AWS já configuradas!"
    aws sts get-caller-identity
else
    echo ""
    echo "⚠️  Credenciais AWS não encontradas."
    echo ""
    echo "Para autenticação programática, você precisa de Access Keys."
    echo ""
    echo "📋 PASSO A PASSO:"
    echo ""
    echo "1. Acesse o console AWS"
    echo "2. Faça login na sua conta"
    echo "3. Vá em: IAM → Users → [seu-usuario] → Security credentials"
    echo "4. Em 'Access keys', clique em 'Create access key'"
    echo "5. Escolha 'Command Line Interface (CLI)'"
    echo "6. Copie o Access Key ID e Secret Access Key"
    echo ""
    read -p "Pressione ENTER quando tiver as credenciais..."
    echo ""
    
    read -p "Cole o Access Key ID: " ACCESS_KEY
    read -sp "Cole o Secret Access Key: " SECRET_KEY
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
    if aws sts get-caller-identity &>/dev/null; then
        echo "✅ Credenciais validadas!"
        aws sts get-caller-identity
    else
        echo "❌ Erro ao validar credenciais. Verifique se estão corretas."
        exit 1
    fi
fi

echo ""
echo "📦 Instalando dependências Python..."
cd lambdas/ingest_logs
pip3 install -r requirements.txt -t . --quiet 2>/dev/null || true
find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
find . -type f -name "*.pyc" -delete 2>/dev/null || true
cd ../..

echo ""
echo "🔧 Executando Terraform..."
cd terraform

# Inicializa se necessário
if [ ! -d .terraform ]; then
    terraform init
fi

echo ""
echo "📋 Terraform Plan..."
terraform plan -out=tfplan

echo ""
read -p "Aplicar mudanças? (s/N): " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Ss]$ ]]; then
    echo "🚀 Aplicando mudanças..."
    terraform apply tfplan
    
    echo ""
    echo "✅ Deploy concluído!"
    echo ""
    echo "📊 Outputs:"
    terraform output
    
    API_ENDPOINT=$(terraform output -raw url_api_events 2>/dev/null || echo "")
    if [ ! -z "$API_ENDPOINT" ]; then
        echo ""
        echo "=========================================="
        echo "🎯 Próximo passo: Executar teste"
        echo "=========================================="
        echo ""
        echo "Execute:"
        echo "  python testes/teste_03_ingest_logs.py $API_ENDPOINT"
        echo ""
    fi
else
    echo "Deploy cancelado."
fi

cd ..

