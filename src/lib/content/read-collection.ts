import matter from "gray-matter";
import { getR2Text, listR2ObjectKeys } from "@/lib/r2";

export async function readCollection<T>(
  collection: "blog" | "portfolio",
): Promise<T[]> {
  const prefix = `${collection}/`;
  const keys = await listR2ObjectKeys(prefix);
  const items = await Promise.all(
    keys
      .filter((key) => {
        const file = key.slice(prefix.length);
        return file.endsWith(".mdx") && !file.includes("/");
      })
      .map(async (key) => {
        const raw = await getR2Text(key);
        if (raw === null) {
          throw new Error(`R2 listed "${key}" but the object could not be read.`);
        }
        const { data, content } = matter(raw);
        const slug = key.slice(prefix.length, -".mdx".length);
        return { ...data, slug, body: content };
      }),
  );

  return items as T[];
}

export const byNewest = (a: { publishedAt: string }, b: { publishedAt: string }) =>
  b.publishedAt.localeCompare(a.publishedAt);