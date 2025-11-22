# ARQUIVO: variables.tf

variable "aws_region" {
  description = "Região AWS"
  default     = "us-east-2"
}

variable "environment" {
  description = "Ambiente"
  default     = "dev"
}

variable "dynamo_table_name" {
  description = "Nome da Tabela"
  default     = "logs_pmo_metro"
}

variable "gemini_key" {
  description = "Chave da API do Google Gemini"
  type        = string
}

variable "email_from" {
  default = "teste@exemplo.com"
}

variable "smtp_host" {
  default = "smtp.fake.com"
}

variable "smtp_user" {
  default = "user_fake"
}

variable "smtp_password" {
  default = "pass_fake"
}