terraform {
  required_version = ">= 1.4.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# Provider adicional para us-east-2 (onde está o API Gateway)
provider "aws" {
  alias  = "us-east-2"
  region = "us-east-2"
}
