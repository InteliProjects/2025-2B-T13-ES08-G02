# 1. Lista das funções
locals {
  lambdas = toset(["process_data", "receive_data", "send_email"])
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

# --- SOLUÇÃO BLINDADA: LAYER VIA S3 (Resolve o erro 413) ---

# 3.1 Criar um Bucket S3 para guardar os zips (Nome único gerado automaticamente)
resource "aws_s3_bucket" "lambda_layers_bucket" {
  bucket_prefix = "projeto-layers-store-" 
  force_destroy = true # Permite destruir o bucket mesmo com arquivos dentro (bom para dev)
}

# 3.2 Zipar a pasta 'minha-layer'
data "archive_file" "layer_zip" {
  type        = "zip"
  source_dir  = "../infra/layers/minha-layer"
  output_path = "zips/layer_pydantic.zip"
}

# 3.3 Subir o Zip para o S3
resource "aws_s3_object" "layer_upload" {
  bucket = aws_s3_bucket.lambda_layers_bucket.id
  key    = "layer_pydantic.zip"
  source = data.archive_file.layer_zip.output_path
  
  # Garante que o Terraform perceba se o arquivo mudar
  etag   = data.archive_file.layer_zip.output_base64sha256
}

# 3.4 Criar a Layer puxando do S3 (Bypassa o limite de tamanho da API)
resource "aws_lambda_layer_version" "ai_dependencies" {
  s3_bucket  = aws_s3_bucket.lambda_layers_bucket.id
  s3_key     = aws_s3_object.layer_upload.key
  
  layer_name = "dependencias-python-ia"
  compatible_runtimes = ["python3.12"]
  
  source_code_hash = data.archive_file.layer_zip.output_base64sha256
  
  depends_on = [aws_s3_object.layer_upload]
}

# ---------------------------------------------------------------

# 3.5 Empacotamento das Lambdas (Código Fonte)
data "archive_file" "lambda_zip" {
  for_each    = local.lambdas
  
  type        = "zip"
  source_dir  = "../lambdas/${each.key}"
  output_path = "zips/${each.key}.zip"
}

# 4. Criação das Lambdas
resource "aws_lambda_function" "minhas_lambdas" {
  for_each = local.lambdas

  filename      = data.archive_file.lambda_zip[each.key].output_path
  function_name = "projeto_${each.key}"
  role          = aws_iam_role.lambda_exec_role.arn
  
  handler       = each.key == "process_data" ? "app.lambda_handler" : "index.handler"
  runtime       = each.key == "process_data" ? "python3.12" : "nodejs20.x"
  
  # Aponta para a layer criada via S3
  layers        = each.key == "process_data" ? [aws_lambda_layer_version.ai_dependencies.arn] : null
  
  timeout       = 30 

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

# --- RECURSOS ADICIONAIS (Dynamo, API Gateway, etc...) ---

# 5. Banco de Dados (DynamoDB)
resource "aws_dynamodb_table" "logs_table" {
  name           = var.dynamo_table_name
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "log_id"
  range_key      = "timestamp"

  attribute {
    name = "log_id"
    type = "S"
  }

  attribute {
    name = "timestamp"
    type = "S"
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
        Resource = aws_dynamodb_table.logs_table.arn
      }
    ]
  })
}

# 6. API Gateway (HTTP API) para o Frontend
resource "aws_apigatewayv2_api" "http_api" {
  name          = "api-projeto-auditoria"
  protocol_type = "HTTP"

  cors_configuration {
    allow_headers = ["Content-Type", "Authorization"]
    allow_methods = ["POST", "OPTIONS"]
    allow_origins = ["*"]
    max_age       = 300
  }
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = "$default"
  auto_deploy = true
}

resource "aws_apigatewayv2_integration" "receive_data_integration" {
  api_id           = aws_apigatewayv2_api.http_api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.minhas_lambdas["receive_data"].invoke_arn
}

resource "aws_apigatewayv2_route" "post_logs" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "POST /logs"
  target    = "integrations/${aws_apigatewayv2_integration.receive_data_integration.id}"
}

resource "aws_lambda_permission" "api_gw" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.minhas_lambdas["receive_data"].function_name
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

# 9. Output da URL
output "url_api" {
  value = "${aws_apigatewayv2_api.http_api.api_endpoint}/logs"
}