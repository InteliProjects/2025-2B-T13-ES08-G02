# Imagem base leve
FROM python:3.12-slim

# 1. Instalar utilitários básicos do Linux (curl, unzip, git)
RUN apt-get update && apt-get install -y \
    curl \
    unzip \
    git \
    && rm -rf /var/lib/apt/lists/*

# 2. Instalar Terraform (Via Download Direto do Binário)
# Isso evita o erro de repositório do apt. Baixando versão estável 1.9.8.
RUN curl -O https://releases.hashicorp.com/terraform/1.9.8/terraform_1.9.8_linux_amd64.zip && \
    unzip terraform_1.9.8_linux_amd64.zip && \
    mv terraform /usr/local/bin/ && \
    rm terraform_1.9.8_linux_amd64.zip

# 3. Instalar AWS CLI v2
RUN curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip" && \
    unzip awscliv2.zip && \
    ./aws/install && \
    rm -rf aws awscliv2.zip

# 4. Instalar bibliotecas Python para o script de teste
RUN pip install boto3 google-genai

# Configuração final
WORKDIR /app
CMD ["/bin/bash"]