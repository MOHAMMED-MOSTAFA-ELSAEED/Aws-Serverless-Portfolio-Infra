# --- 1. DynamoDB Table ---
resource "aws_dynamodb_table" "contact_messages" {
  name         = "${var.project_name}-messages-${var.environment}"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

# --- 2. Lambda Archives & Functions ---

# Contact Handler
data "archive_file" "contact_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../../backend/contact_handler"
  output_path = "${path.module}/../../../backend/contact_handler.zip"
}

resource "aws_lambda_function" "contact_handler" {
  filename         = data.archive_file.contact_zip.output_path
  function_name    = "${var.project_name}-contact-handler"
  role             = var.lambda_exec_role_arn
  handler          = "index.handler"
  runtime          = "python3.12"
  source_code_hash = data.archive_file.contact_zip.output_base64sha256

  environment {
    variables = {
      DYNAMODB_TABLE = aws_dynamodb_table.contact_messages.name
    }
  }
}

# Telemetry Handler
data "archive_file" "telemetry_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../../backend/telemetry_handler"
  output_path = "${path.module}/../../../backend/telemetry_handler.zip"
}

resource "aws_lambda_function" "telemetry_handler" {
  filename         = data.archive_file.telemetry_zip.output_path
  function_name    = "${var.project_name}-telemetry-handler"
  role             = var.lambda_exec_role_arn
  handler          = "index.handler"
  runtime          = "python3.12"
  source_code_hash = data.archive_file.telemetry_zip.output_base64sha256
}

# Health Checker
data "archive_file" "health_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../../backend/health_checker"
  output_path = "${path.module}/../../../backend/health_checker.zip"
}

resource "aws_lambda_function" "health_checker" {
  filename         = data.archive_file.health_zip.output_path
  function_name    = "${var.project_name}-health-checker"
  role             = var.lambda_exec_role_arn
  handler          = "index.handler"
  runtime          = "python3.12"
  source_code_hash = data.archive_file.health_zip.output_base64sha256
}

# Blog Handler
data "archive_file" "blog_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../../backend/blog_handler"
  output_path = "${path.module}/../../../backend/blog_handler.zip"
}

resource "aws_lambda_function" "blog_handler" {
  filename         = data.archive_file.blog_zip.output_path
  function_name    = "${var.project_name}-blog-handler"
  role             = var.lambda_exec_role_arn
  handler          = "index.handler"
  runtime          = "python3.12"
  source_code_hash = data.archive_file.blog_zip.output_base64sha256
}

# --- 3. HTTP API Gateway Setup ---
resource "aws_apigatewayv2_api" "http_api" {
  name          = "${var.project_name}-api-${var.environment}"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = ["*"]
    allow_methods = ["GET", "POST", "OPTIONS"]
    allow_headers = ["Content-Type", "Authorization"]
  }
}

resource "aws_apigatewayv2_stage" "default_stage" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = "$default"
  auto_deploy = true
}

# --- 4. Integrations & Routes ---

# Contact Route
resource "aws_apigatewayv2_integration" "contact_integration" {
  api_id           = aws_apigatewayv2_api.http_api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.contact_handler.invoke_arn
}

resource "aws_apigatewayv2_route" "contact_route" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "POST /contact"
  target    = "integrations/${aws_apigatewayv2_integration.contact_integration.id}"
}

resource "aws_lambda_permission" "api_gw_contact" {
  statement_id  = "AllowExecutionFromAPIGatewayContact"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.contact_handler.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*/contact"
}

# Telemetry Route
resource "aws_apigatewayv2_integration" "telemetry_integration" {
  api_id           = aws_apigatewayv2_api.http_api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.telemetry_handler.invoke_arn
}

resource "aws_apigatewayv2_route" "telemetry_route" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "GET /telemetry"
  target    = "integrations/${aws_apigatewayv2_integration.telemetry_integration.id}"
}

resource "aws_lambda_permission" "api_gw_telemetry" {
  statement_id  = "AllowExecutionFromAPIGatewayTelemetry"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.telemetry_handler.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*/telemetry"
}

# Health / Status Route
resource "aws_apigatewayv2_integration" "health_integration" {
  api_id           = aws_apigatewayv2_api.http_api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.health_checker.invoke_arn
}

resource "aws_apigatewayv2_route" "health_route" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "GET /status"
  target    = "integrations/${aws_apigatewayv2_integration.health_integration.id}"
}

resource "aws_lambda_permission" "api_gw_health" {
  statement_id  = "AllowExecutionFromAPIGatewayHealth"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.health_checker.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*/status"
}

# Blog / Articles Route
resource "aws_apigatewayv2_integration" "blog_integration" {
  api_id           = aws_apigatewayv2_api.http_api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.blog_handler.invoke_arn
}

resource "aws_apigatewayv2_route" "blog_route" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "GET /articles"
  target    = "integrations/${aws_apigatewayv2_integration.blog_integration.id}"
}

resource "aws_lambda_permission" "api_gw_blog" {
  statement_id  = "AllowExecutionFromAPIGatewayBlog"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.blog_handler.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*/articles"
}