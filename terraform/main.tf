# 1. Lista das funções
locals {
  lambdas_node = toset(["process_data", "receive_data", "send_email"])
  lambdas_python = toset(["ingest_logs"])
}

# 2. Role IAM (Permissão Básica)
resource "aws_iam_role" "lambda_exec_role" {
  name = "minhas_lambdas_role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

# Anexa a policy para Logs no CloudWatch
resource "aws_iam_role_policy_attachment" "lambda_logs" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

# 3. Empacotamento (Zip) Automático - Node.js
data "archive_file" "lambda_zip" {
  for_each    = local.lambdas_node
  
  type        = "zip"
  source_dir  = "../lambdas/${each.key}"
  output_path = "zips/${each.key}.zip"
}

# 3.1. Empacotamento (Zip) Automático - Python
data "archive_file" "lambda_zip_python" {
  for_each = local.lambdas_python
  
  type        = "zip"
  source_dir  = "../lambdas/${each.key}"
  output_path = "zips/${each.key}.zip"
  
  depends_on = [null_resource.install_python_dependencies]
}

# Instala dependências Python antes de empacotar
resource "null_resource" "install_python_dependencies" {
  for_each = local.lambdas_python
  
  triggers = {
    requirements = filemd5("../lambdas/${each.key}/requirements.txt")
    code         = filemd5("../lambdas/${each.key}/index.py")
  }
  
  provisioner "local-exec" {
    command = <<-EOT
      cd ../lambdas/${each.key} && \
      pip install -r requirements.txt -t . --quiet && \
      find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true && \
      find . -type f -name "*.pyc" -delete 2>/dev/null || true
    EOT
  }
}

# 4. Criação das Lambdas Node.js
resource "aws_lambda_function" "minhas_lambdas" {
  for_each = local.lambdas_node

  filename      = data.archive_file.lambda_zip[each.key].output_path
  function_name = "projeto_${each.key}"
  role          = aws_iam_role.lambda_exec_role.arn
  handler       = "index.handler"
  runtime       = "nodejs20.x"
  timeout       = 30 # Aumentei um pouco o timeout para segurança

  source_code_hash = data.archive_file.lambda_zip[each.key].output_base64sha256

  environment {
    variables = {
      TABLE_NAME  = var.dynamo_table_name
      GEMINI_KEY  = var.gemini_key
      SMTP_USER   = var.smtp_user
      SMTP_PASS   = var.smtp_password
      ENVIRONMENT = var.environment
    }
  }
}

# 4.1. Criação das Lambdas Python
# ingest_logs precisa estar na mesma região do API Gateway (us-east-2)
resource "aws_lambda_function" "minhas_lambdas_python" {
  for_each = local.lambdas_python

  filename      = data.archive_file.lambda_zip_python[each.key].output_path
  function_name = "projeto_${each.key}"
  role          = aws_iam_role.lambda_exec_role.arn
  handler       = "index.handler"
  runtime       = "python3.11"
  timeout       = 30

  source_code_hash = data.archive_file.lambda_zip_python[each.key].output_base64sha256

  environment {
    variables = {
      LOG_HUB_TABLE_NAME = aws_dynamodb_table.log_hub.name
      ENVIRONMENT        = var.environment
    }
  }
}

# Lambda ingest_logs na região us-east-2 (mesma do API Gateway)
resource "aws_lambda_function" "ingest_logs_us_east_2" {
  provider = aws.us-east-2

  filename      = data.archive_file.lambda_zip_python["ingest_logs"].output_path
  function_name = "projeto_ingest_logs"
  role          = aws_iam_role.lambda_exec_role.arn
  handler       = "index.handler"
  runtime       = "python3.11"
  timeout       = 30

  source_code_hash = data.archive_file.lambda_zip_python["ingest_logs"].output_base64sha256

  environment {
    variables = {
      LOG_HUB_TABLE_NAME = aws_dynamodb_table.log_hub.name
      ENVIRONMENT        = var.environment
    }
  }
}

# --- DAQUI PARA BAIXO SÃO OS NOVOS RECURSOS (FORA DAS CHAVES DA LAMBDA) ---

# 5. Banco de Dados (DynamoDB) - Tabela original
resource "aws_dynamodb_table" "logs_table" {
  name           = var.dynamo_table_name
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "id"
  range_key      = "timestamp"

  attribute {
    name = "id"
    type = "S"
  }

  attribute {
    name = "timestamp"
    type = "N"
  }
}

# 5.1. Banco de Dados (DynamoDB) - Tabela LogHub para Teste 3
resource "aws_dynamodb_table" "log_hub" {
  name         = "LogHub"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "request_id"
  range_key    = "timestamp"

  attribute {
    name = "request_id"
    type = "S"
  }

  attribute {
    name = "timestamp"
    type = "N"
  }

  # TTL para limpeza automática de logs antigos
  ttl {
    attribute_name = "ttl"
    enabled        = true
  }

  tags = {
    Name        = "LogHub"
    Environment = var.environment
    Purpose     = "Centralized Logging"
  }
}

# Permissão: Lambdas podem ler/escrever no Dynamo
resource "aws_iam_role_policy" "dynamo_access" {
  name = "lambda_dynamo_permission"
  role = aws_iam_role.lambda_exec_role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = [
          "dynamodb:PutItem",
          "dynamodb:GetItem",
          "dynamodb:Scan",
          "dynamodb:Query",
          "dynamodb:UpdateItem"
        ]
        Effect   = "Allow"
        Resource = [
          aws_dynamodb_table.logs_table.arn,
          aws_dynamodb_table.log_hub.arn
        ]
      }
    ]
  })
}

# 6. API Gateway (HTTP API) para o Frontend
resource "aws_apigatewayv2_api" "http_api" {
  name          = "api-projeto-auditoria"
  protocol_type = "HTTP"
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = "$default"
  auto_deploy = true
}

# Integração: Conecta o Gateway na Lambda receive_data
resource "aws_apigatewayv2_integration" "receive_data_integration" {
  api_id           = aws_apigatewayv2_api.http_api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.minhas_lambdas["receive_data"].invoke_arn
}

# Rota: POST /logs -> receive_data
resource "aws_apigatewayv2_route" "post_logs" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "POST /logs"
  target    = "integrations/${aws_apigatewayv2_integration.receive_data_integration.id}"
}

# Permissão: Deixa o API Gateway invocar a Lambda receive_data
resource "aws_lambda_permission" "api_gw" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.minhas_lambdas["receive_data"].function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*"
}

# Integração: Conecta o Gateway na Lambda ingest_logs (us-east-2)
resource "aws_apigatewayv2_integration" "ingest_logs_integration" {
  provider = aws.us-east-2
  
  api_id           = aws_apigatewayv2_api.http_api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.ingest_logs_us_east_2.invoke_arn
}

# Rota: POST /events -> ingest_logs
resource "aws_apigatewayv2_route" "post_events" {
  provider = aws.us-east-2
  
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "POST /events"
  target    = "integrations/${aws_apigatewayv2_integration.ingest_logs_integration.id}"
}

# Permissão: Deixa o API Gateway invocar a Lambda ingest_logs (us-east-2)
resource "aws_lambda_permission" "api_gw_ingest_logs" {
  provider = aws.us-east-2
  
  statement_id  = "AllowAPIGatewayInvokeIngestLogs"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.ingest_logs_us_east_2.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*"
}

# 7. Agendamento (Cron Job) para process_data
resource "aws_cloudwatch_event_rule" "daily_trigger" {
  name                = "disparo-diario-processamento"
  description         = "Dispara a lambda process_data uma vez ao dia"
  schedule_expression = "rate(1 day)"
}

resource "aws_cloudwatch_event_target" "trigger_lambda" {
  rule      = aws_cloudwatch_event_rule.daily_trigger.name
  target_id = "SendToProcessData"
  arn       = aws_lambda_function.minhas_lambdas["process_data"].arn
}

# Permissão: Deixa o EventBridge invocar a Lambda process_data
resource "aws_lambda_permission" "allow_eventbridge" {
  statement_id  = "AllowExecutionFromEventBridge"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.minhas_lambdas["process_data"].function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.daily_trigger.arn
}

# 8. Permissão: process_data pode invocar send_email
resource "aws_iam_role_policy" "invoke_lambda_policy" {
  name = "permitir_chamar_lambda_email"
  role = aws_iam_role.lambda_exec_role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = "lambda:InvokeFunction"
        Resource = aws_lambda_function.minhas_lambdas["send_email"].arn
      }
    ]
  })
}

# 9. Outputs
output "url_api" {
  value = "${aws_apigatewayv2_api.http_api.api_endpoint}/logs"
}

output "url_api_events" {
  value = "${aws_apigatewayv2_api.http_api.api_endpoint}/events"
}

output "log_hub_table_name" {
  value = aws_dynamodb_table.log_hub.name
}

output "api_endpoint" {
  value = aws_apigatewayv2_api.http_api.api_endpoint
}