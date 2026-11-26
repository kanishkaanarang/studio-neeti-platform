import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "node:crypto";

export type NewEnquiry = {
  name: string;
  phone: string;
  email: string;
  service: string;
  eventDate: string;
  city: string;
  message: string;
};

function getConfig() {
  const region = process.env.STUDIO_AWS_REGION;
  const tableName = process.env.STUDIO_ENQUIRIES_TABLE;
  const accessKeyId = process.env.STUDIO_AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.STUDIO_AWS_SECRET_ACCESS_KEY;
  if (!region || !tableName || !accessKeyId || !secretAccessKey) {
    throw new Error("MissingAwsConfig");
  }
  return { region, tableName, accessKeyId, secretAccessKey };
}

export async function saveEnquiry(enquiry: NewEnquiry): Promise<string> {
  const { region, tableName, accessKeyId, secretAccessKey } = getConfig();

  const client = DynamoDBDocumentClient.from(
    new DynamoDBClient({ region, credentials: { accessKeyId, secretAccessKey } })
  );

  const enquiryId = randomUUID();

  await client.send(
    new PutCommand({
      TableName: tableName,
      Item: {
        enquiryId,
        ...enquiry,
        status: "new",
        createdAt: new Date().toISOString(),
      },
      // Refuse to overwrite an existing item with the same id.
      ConditionExpression: "attribute_not_exists(enquiryId)",
    })
  );

  return enquiryId;
}
