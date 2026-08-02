# 1. Frontend Infrastructure (S3 + CloudFront OAC)
module "s3_cloudfront" {
  source       = "./modules/s3_cloudfront"
  project_name = var.project_name
  environment  = var.environment
}

# 2. Serverless Microservices Backend (API Gateway + Lambda + DynamoDB)
module "serverless_backend" {
  source               = "./modules/serverless_backend"
  project_name         = var.project_name
  environment          = var.environment
  owner_email          = var.owner_email
  lambda_exec_role_arn = module.security.lambda_exec_role_arn
}

# 3. Security & IAM Hardening Module
module "security" {
  source       = "./modules/security"
  project_name = var.project_name
  environment  = var.environment
  dynamodb_arn = module.serverless_backend.dynamodb_table_arn
}