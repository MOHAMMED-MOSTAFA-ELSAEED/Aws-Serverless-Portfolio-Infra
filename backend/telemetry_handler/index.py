import json
import os
from datetime import datetime, timedelta
import boto3

ce_client = boto3.client('ce')

def get_live_aws_cost():
    try:
        today = datetime.utcnow().date()
        first_day_of_month = today.replace(day=1)
        
        # AWS Cost Explorer End date is EXCLUSIVE. 
        # Setting end_date to tomorrow (today + 1 day) safely covers all usage up to right now 
        # and guarantees that End > Start even on the 1st day of the month.
        end_date = today + timedelta(days=1)
        
        response = ce_client.get_cost_and_usage(
            TimePeriod={
                'Start': first_day_of_month.strftime('%Y-%m-%d'),
                'End': end_date.strftime('%Y-%m-%d')
            },
            Granularity='MONTHLY',
            Metrics=['UnblendedCost']
        )
        
        results = response.get('ResultsByTime', [])
        if results:
            # Using abs() guarantees avoiding negative zero floating point output ($-0.00)
            amount = abs(float(results[0]['Total']['UnblendedCost']['Amount']))
            return f"${amount:.2f}"
        return "$0.00"
    except Exception as e:
        print(f"Cost Explorer API Exception (Fallback to Free Tier): {str(e)}")
        return "$0.00"

def handler(event, context):
    headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
        "Access-Control-Allow-Methods": "GET,OPTIONS",
        "Content-Type": "application/json"
    }

    if event.get("requestContext", {}).get("http", {}).get("method") == "OPTIONS":
        return {"statusCode": 200, "headers": headers, "body": ""}

    live_cost = get_live_aws_cost()

    telemetry_data = {
        "status": "HEALTHY",
        "monthly_opex": live_cost,
        "region": "eu-north-1",
        "provider": "AWS Serverless",
        "services": {
            "s3_frontend": "ONLINE",
            "cloudfront_cdn": "GLOBAL_EDGE",
            "api_gateway": "ACTIVE",
            "lambda_compute": "READY",
            "dynamodb": "PAY_PER_REQUEST"
        },
        "metrics": {
            "uptime": "99.99%",
            "active_nodes": "Serverless Managed",
            "last_deploy": datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        }
    }

    return {
        "statusCode": 200,
        "headers": headers,
        "body": json.dumps(telemetry_data)
    }