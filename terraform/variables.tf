variable "aws_region" {
  description = "AWS Region to deploy resources"
  type        = string
  default     = "eu-north-1"
}

variable "project_name" {
  description = "Project name prefix for resources"
  type        = string
  default     = "aws-serverless-portfolio"
}

variable "environment" {
  description = "Environment tag (e.g. prod, dev)"
  type        = string
  default     = "prod"
}

variable "owner_email" {
  description = "Owner email address for SES alerts and notifications"
  type        = string
  default     = "mohammed.mostafa.elsaeed@gmail.com"
}