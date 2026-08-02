# IAM Role for Serverless Execution
resource "aws_iam_role" "lambda_exec_role" {
  name = "${var.project_name}-lambda-exec-role-${var.environment}"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

# Least-Privilege IAM Security Policy
resource "aws_iam_policy" "lambda_security_policy" {
  name        = "${var.project_name}-lambda-policy-${var.environment}"
  description = "Least privilege execution policy for portfolio serverless handlers"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid      = "CloudWatchLogging"
        Effect   = "Allow"
        Action   = ["logs:CreateLogGroup", "logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "arn:aws:logs:*:*:*"
      },
      {
        Sid      = "DynamoDBAccess"
        Effect   = "Allow"
        Action   = ["dynamodb:PutItem", "dynamodb:Scan", "dynamodb:GetItem"]
        Resource = var.dynamodb_arn
      },
      {
        Sid      = "FinOpsCostExplorerRead"
        Effect   = "Allow"
        Action   = ["ce:GetCostAndUsage", "cloudwatch:GetMetricData", "s3:ListBucket"]
        Resource = "*"
      },
      {
        Sid      = "SESEmailDispatch"
        Effect   = "Allow"
        Action   = ["ses:SendEmail", "ses:SendRawEmail"]
        Resource = "*"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "attach_security" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = aws_iam_policy.lambda_security_policy.arn
}