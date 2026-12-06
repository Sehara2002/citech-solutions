import "server-only";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

let client: S3Client | undefined;

function getR2Config() {
  const endpoint = process.env.R2_ENDPOINT?.trim();
  const bucket = process.env.R2_BUCKET_NAME?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();

  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
    const missing = [
      ["R2_ENDPOINT", endpoint],
      ["R2_BUCKET_NAME", bucket],
      ["R2_ACCESS_KEY_ID", accessKeyId],
      ["R2_SECRET_ACCESS_KEY", secretAccessKey],
    ]
      .filter(([, value]) => !value)
      .map(([name]) => name);

    throw new Error(`Missing R2 environment variables: ${missing.join(", ")}.`);
  }

  let endpointUrl: URL;
  try {
    endpointUrl = new URL(endpoint);
  } catch {
    throw new Error("R2_ENDPOINT must be a valid HTTPS URL.");
  }

  if (endpointUrl.protocol !== "https:") {
    throw new Error("R2_ENDPOINT must use HTTPS.");
  }

  return { endpoint, bucket, accessKeyId, secretAccessKey };
}

function getR2Client() {
  const config = getR2Config();
  client ??= new S3Client({
    region: "auto",
    endpoint: config.endpoint,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });

  return { client, bucket: config.bucket };
}

function isObjectNotFound(error: unknown): boolean {
  return error instanceof Error && error.name === "NoSuchKey";
}

export async function getR2Text(key: string): Promise<string | null> {
  const { client, bucket } = getR2Client();

  try {
    const response = await client.send(
      new GetObjectCommand({ Bucket: bucket, Key: key }),
    );
    if (!response.Body) {
      throw new Error(`R2 returned an empty body for "${key}".`);
    }
    return await response.Body.transformToString();
  } catch (error) {
    if (isObjectNotFound(error)) return null;
    throw error;
  }
}

export async function putR2Text(
  key: string,
  body: string,
  contentType: string,
): Promise<void> {
  const { client, bucket } = getR2Client();
  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );
}

export async function deleteR2Object(key: string): Promise<void> {
  const { client, bucket } = getR2Client();
  await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}

export async function listR2ObjectKeys(prefix: string): Promise<string[]> {
  const { client, bucket } = getR2Client();
  const keys: string[] = [];
  let continuationToken: string | undefined;

  do {
    const response = await client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        Prefix: prefix,
        ContinuationToken: continuationToken,
      }),
    );

    for (const object of response.Contents ?? []) {
      if (object.Key) keys.push(object.Key);
    }

    if (response.IsTruncated && !response.NextContinuationToken) {
      throw new Error("R2 returned a truncated object list without a continuation token.");
    }
    continuationToken = response.IsTruncated
      ? response.NextContinuationToken
      : undefined;
  } while (continuationToken);

  return keys;
}
