import json
import boto3

s3_client = boto3.client('s3')
BUCKET_NAME = "aws-serverless-portfolio-frontend-prod"

def handler(event, context):
    headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
        "Access-Control-Allow-Methods": "GET,OPTIONS",
        "Content-Type": "application/json"
    }

    if event.get("requestContext", {}).get("http", {}).get("method") == "OPTIONS":
        return {"statusCode": 200, "headers": headers, "body": ""}

    try:
        response = s3_client.list_objects_v2(Bucket=BUCKET_NAME, Prefix="articles/")
        articles = []
        
        for obj in response.get('Contents', []):
            key = obj['Key']
            if key.endswith('.md'):
                title = key.replace("articles/", "").replace(".md", "").replace("-", " ").title()
                articles.append({
                    "id": key,
                    "title": title,
                    "size_bytes": obj['Size'],
                    "last_modified": obj['LastModified'].strftime("%Y-%m-%d %H:%M:%S UTC")
                })

        return {
            "statusCode": 200,
            "headers": headers,
            "body": json.dumps({
                "count": len(articles),
                "articles": articles
            })
        }
    except Exception as e:
        return {
            "statusCode": 500,
            "headers": headers,
            "body": json.dumps({"error": str(e)})
        }