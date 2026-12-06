import matter from "gray-matter";
import { getTeam, type TeamMember } from "@/lib/content/team";
import { deleteR2Object, putR2Text } from "@/lib/r2";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function sanitizeSlug(raw: string): string {
  const normalized = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!SLUG_RE.test(normalized)) {
    throw new Error("Slug must contain lowercase letters, numbers, and hyphens.");
  }
  return normalized;
}

function resolveCollectionKey(collection: "blog" | "portfolio", slug: string) {
  const safe = sanitizeSlug(slug);
  return { key: `${collection}/${safe}.mdx`, slug: safe };
}

export type NoteInput = {
  slug: string;
  originalSlug?: string;
  title: string;
  summary: string;
  author: string;
  readingMinutes: number;
  publishedAt: string;
  body: string;
};

export async function saveNote(input: NoteInput): Promise<string> {
  const { key, slug } = resolveCollectionKey("blog", input.slug);
  const originalKey = input.originalSlug
    ? resolveCollectionKey("blog", input.originalSlug).key
    : null;

  const fileContent = matter.stringify(input.body.trimStart(), {
    title: input.title,
    summary: input.summary,
    author: input.author,
    readingMinutes: Number(input.readingMinutes),
    publishedAt: input.publishedAt,
  });

  await putR2Text(key, fileContent, "text/markdown; charset=utf-8");

  if (originalKey && originalKey !== key) {
    await deleteR2Object(originalKey);
  }

  return slug;
}

export type WorkInput = {
  slug: string;
  originalSlug?: string;
  title: string;
  client: string;
  summary: string;
  discipline: string;
  year: string;
  stack: string[];
  outcome: string;
  publishedAt: string;
  featured: boolean;
  body: string;
};

export async function saveWork(input: WorkInput): Promise<string> {
  const { key, slug } = resolveCollectionKey("portfolio", input.slug);
  const originalKey = input.originalSlug
    ? resolveCollectionKey("portfolio", input.originalSlug).key
    : null;

  const fileContent = matter.stringify(input.body.trimStart(), {
    title: input.title,
    client: input.client,
    summary: input.summary,
    discipline: input.discipline,
    year: input.year,
    stack: input.stack,
    outcome: input.outcome,
    publishedAt: input.publishedAt,
    featured: Boolean(input.featured),
  });

  await putR2Text(key, fileContent, "text/markdown; charset=utf-8");

  if (originalKey && originalKey !== key) {
    await deleteR2Object(originalKey);
  }

  return slug;
}

export async function deleteCollectionItem(
  collection: "blog" | "portfolio",
  slug: string,
): Promise<void> {
  const { key } = resolveCollectionKey(collection, slug);
  await deleteR2Object(key);
}

export type TeamMemberInput = {
  id?: string;
  name: string;
  role: string;
  note: string;
};

export async function saveTeamMember(input: TeamMemberInput): Promise<string> {
  const list = await getTeam();
  const id = input.id ? sanitizeSlug(input.id) : sanitizeSlug(input.name);
  const existingIndex = list.findIndex((item) => item.id === id);

  const record: TeamMember = {
    id,
    name: input.name.trim(),
    role: input.role.trim(),
    note: input.note.trim(),
  };

  if (existingIndex >= 0) {
    list[existingIndex] = record;
  } else {
    list.push(record);
  }

  await putR2Text(
    "team.json",
    JSON.stringify(list, null, 2) + "\n",
    "application/json; charset=utf-8",
  );
  return id;
}

export async function deleteTeamMember(id: string): Promise<void> {
  const safeId = sanitizeSlug(id);
  const list = await getTeam();
  const next = list.filter((item) => item.id !== safeId);
  await putR2Text(
    "team.json",
    JSON.stringify(next, null, 2) + "\n",
    "application/json; charset=utf-8",
  );
}
