import nextEnv from "@next/env";
import {
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

nextEnv.loadEnvConfig(process.cwd());

const endpoint = process.env.R2_ENDPOINT?.trim();
const bucket = process.env.R2_BUCKET_NAME?.trim();
const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
const missing = [
  ["R2_ENDPOINT", endpoint],
  ["R2_BUCKET_NAME", bucket],
  ["R2_ACCESS_KEY_ID", accessKeyId],
  ["R2_SECRET_ACCESS_KEY", secretAccessKey],
]
  .filter(([, value]) => !value)
  .map(([name]) => name);

if (missing.length > 0) {
  throw new Error(`Missing R2 environment variables: ${missing.join(", ")}.`);
}

const endpointUrl = new URL(endpoint);
if (endpointUrl.protocol !== "https:") {
  throw new Error("R2_ENDPOINT must use HTTPS.");
}

const client = new S3Client({
  region: "auto",
  endpoint,
  credentials: { accessKeyId, secretAccessKey },
});
const apply = process.argv.includes("--apply");
const overwrite = process.argv.includes("--overwrite");

if (overwrite && !apply) {
  throw new Error("Use --overwrite together with --apply.");
}

async function listAllKeys() {
  const keys = new Set();
  let continuationToken;

  do {
    const response = await client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        ContinuationToken: continuationToken,
      }),
    );

    for (const object of response.Contents ?? []) {
      if (object.Key) keys.add(object.Key);
    }

    if (response.IsTruncated && !response.NextContinuationToken) {
      throw new Error(
        "R2 returned a truncated object list without a continuation token.",
      );
    }
    continuationToken = response.IsTruncated
      ? response.NextContinuationToken
      : undefined;
  } while (continuationToken);

  return keys;
}

async function readCollectionFiles(collection) {
  const directory = path.join(process.cwd(), "src", "content", collection);
  const files = await readdir(directory, { withFileTypes: true });

  return Promise.all(
    files
      .filter((file) => file.isFile() && file.name.endsWith(".mdx"))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(async (file) => ({
        key: `${collection}/${file.name}`,
        body: await readFile(path.join(directory, file.name)),
        contentType: "text/markdown; charset=utf-8",
      })),
  );
}

async function main() {
  const entries = [
    ...(await readCollectionFiles("blog")),
    ...(await readCollectionFiles("portfolio")),
    {
      key: "team.json",
      body: await readFile(path.join(process.cwd(), "src", "content", "team.json")),
      contentType: "application/json; charset=utf-8",
    },
  ];
  const existingKeys = await listAllKeys();
  const toUpload = entries.filter(
    ({ key }) => overwrite || !existingKeys.has(key),
  );
  const skippedCount = entries.length - toUpload.length;

  console.log(
    `${apply ? "Uploading" : "Would upload"} ${toUpload.length} CMS object(s); ${skippedCount} already exist.`,
  );
  for (const entry of toUpload) {
    console.log(`  ${entry.key}`);
  }

  if (!apply) {
    console.log("Dry run only. Re-run with --apply to upload the listed objects.");
    return;
  }

  for (const entry of toUpload) {
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: entry.key,
        Body: entry.body,
        ContentType: entry.contentType,
      }),
    );
  }

  console.log("CMS content migration completed.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "R2 migration failed.");
  process.exitCode = 1;
});
