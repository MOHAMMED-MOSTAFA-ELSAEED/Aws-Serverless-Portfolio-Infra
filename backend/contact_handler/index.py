import json
import os
import uuid
from datetime import datetime
import boto3

# Initialize AWS SDK Clients
dynamodb = boto3.resource('dynamodb')
ses = boto3.client('ses')

TABLE_NAME = os.environ.get('DYNAMODB_TABLE')
OWNER_EMAIL = os.environ.get('OWNER_EMAIL')

def handler(event, context):
    headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
        "Access-Control-Allow-Methods": "POST,OPTIONS",
        "Content-Type": "application/json"
    }
    
    # Handle CORS Preflight OPTIONS Request
    if event.get("requestContext", {}).get("http", {}).get("method") == "OPTIONS":
        return {"statusCode": 200, "headers": headers, "body": ""}

    try:
        body = json.loads(event.get('body', '{}'))
        name = body.get('name', 'Anonymous')
        email = body.get('email', 'No Email')
        message = body.get('message', '')

        if not message:
            return {
                "statusCode": 400,
                "headers": headers,
                "body": json.dumps({"error": "Message payload cannot be empty"})
            }

        message_id = str(uuid.uuid4())
        timestamp = datetime.utcnow().isoformat()

        # 1. Store in DynamoDB
        table = dynamodb.Table(TABLE_NAME)
        table.put_item(
            Item={
                'MessageId': message_id,
                'Timestamp': timestamp,
                'SenderName': name,
                'SenderEmail': email,
                'Message': message
            }
        )

        # 2. Send Notification via SES (if email exists)
        if OWNER_EMAIL:
            try:
                ses.send_email(
                    Source=OWNER_EMAIL,
                    Destination={'ToAddresses': [OWNER_EMAIL]},
                    Message={
                        'Subject': {'Data': f'🚀 New Portfolio Message from {name}'},
                        'Body': {
                            'Text': {'Data': f"Sender: {name} ({email})\nTime: {timestamp}\n\nMessage:\n{message}"}
                        }
                    }
                )
            except Exception as e:
                print(f"SES Dispatch Warning: {str(e)}")

        return {
            "statusCode": 200,
            "headers": headers,
            "body": json.dumps({
                "status": "success",
                "message_id": message_id,
                "note": "Payload persisted to DynamoDB"
            })
        }

    except Exception as e:
        print(f"Error processing payload: {str(e)}")
        return {
            "statusCode": 500,
            "headers": headers,
            "body": json.dumps({"error": str(e)})
        }