output "s3_bucket_name" {
  description = "Name of the S3 Bucket hosting the frontend"
  value       = module.s3_cloudfront.s3_bucket_name
}

output "cloudfront_distribution_id" {
  description = "ID of CloudFront Distribution for cache invalidation"
  value       = module.s3_cloudfront.cloudfront_distribution_id
}

output "cloudfront_domain_url" {
  description = "Live CloudFront URL for the portfolio website"
  value       = "https://${module.s3_cloudfront.cloudfront_domain_name}"
}

output "api_gateway_url" {
  description = "Live API Gateway Endpoint URL for Frontend .env configuration"
  value       = module.serverless_backend.api_gateway_url
}