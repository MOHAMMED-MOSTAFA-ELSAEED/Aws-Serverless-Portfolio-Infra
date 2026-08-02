output "api_gateway_url" {
  value = aws_apigatewayv2_api.http_api.api_endpoint
}

output "dynamodb_table_arn" {
  value = aws_dynamodb_table.contact_messages.arn
}