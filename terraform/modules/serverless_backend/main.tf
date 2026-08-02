# 1. DynamoDB Table for Contact Messages
resource "aws_dynamodb_table" "contact_messages" {
  name         = "${var.project_name}-messages-${var.environment}"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "MessageId"

  attribute {
    name = "MessageId"
    type = "S"
  }

  tags = {
    Environment = var.environment
    ManagedBy   = "Terraform"
  }
}

# 2. Packaging Real Python Lambda Source Code (Bulletproof path resolution)
data "archive_file" "contact_zip" {
  type        = "zip"
  source_dir  = "${path.cwd}/../backend/contact_handler"
  output_path = "${path.module}/contact_handler.zip"
}

data "archive_file" "telemetry_zip" {
  type        = "zip"
  source_dir  = "${path.cwd}/../backend/telemetry_handler"
  output_path = "${path.module}/telemetry_handler.zip"
}

# 3. Contact Form Lambda Function
resource "aws_lambda_function" "contact_handler" {
  filename         = data.archive_file.contact_zip.output_path
  source_code_hash = data.archive_file.contact_zip.output_base64sha256
  function_name    = "${var.project_name}-contact-handler"
  role             = var.lambda_exec_role_arn
  handler          = "index.handler"
  runtime          = "python3.12"
  timeout          = 10
  memory_size      = 128

  environment {
    variables = {
      DYNAMODB_TABLE = aws_dynamodb_table.contact_messages.name
      OWNER_EMAIL    = var.owner_email
    }
  }
}

# 4. Telemetry & Cost Lambda Function
resource "aws_lambda_function" "telemetry_handler" {
  filename         = data.archive_file.telemetry_zip.output_path
  source_code_hash = data.archive_file.telemetry_zip.output_base64sha256
  function_name    = "${var.project_name}-telemetry-handler"
  role             = var.lambda_exec_role_arn
  handler          = "index.handler"
  runtime          = "python3.12"
  timeout          = 10
  memory_size      = 128

  environment {
    variables = {
      DYNAMODB_TABLE = aws_dynamodb_table.contact_messages.name
    }
  }
}

# 5. HTTP API Gateway (v2)
resource "aws_apigatewayv2_api" "http_api" {
  name          = "${var.project_name}-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = ["*"]
    allow_methods = ["GET", "POST", "OPTIONS"]
    allow_headers = ["Content-Type", "Authorization"]
    max_age       = 300
  }
}

resource "aws_apigatewayv2_stage" "default_stage" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = "$default"
  auto_deploy = true
}

# API Gateway Integrations
resource "aws_apigatewayv2_integration" "contact_integration" {
  api_id                 = aws_apigatewayv2_api.http_api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.contact_handler.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_integration" "telemetry_integration" {
  api_id                 = aws_apigatewayv2_api.http_api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.telemetry_handler.invoke_arn
  payload_format_version = "2.0"
}

# Routes
resource "aws_apigatewayv2_route" "contact_route" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "POST /contact"
  target    = "integrations/${aws_apigatewayv2_integration.contact_integration.id}"
}

resource "aws_apigatewayv2_route" "telemetry_route" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "GET /telemetry"
  target    = "integrations/${aws_apigatewayv2_integration.telemetry_integration.id}"
}

# Lambda Permissions to be invoked by API Gateway
resource "aws_lambda_permission" "api_gw_contact" {
  statement_id  = "AllowExecutionFromAPIGateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.contact_handler.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*"
}

resource "aws_lambda_permission" "api_gw_telemetry" {
  statement_id  = "AllowExecutionFromAPIGateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.telemetry_handler.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*"
}