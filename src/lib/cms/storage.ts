import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");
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

function resolveCollectionFile(collection: "blog" | "portfolio", slug: string) {
  const safe = sanitizeSlug(slug);
  const dir = path.join(CONTENT_ROOT, collection);
  const filePath = path.join(dir, `${safe}.mdx`);
  if (!filePath.startsWith(dir + path.sep)) {
    throw new Error("Invalid file path.");
  }
  return { dir, filePath, slug: safe };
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
  const { dir, filePath, slug } = resolveCollectionFile("blog", input.slug);
  await fs.mkdir(dir, { recursive: true });

  const fileContent = matter.stringify(input.body.trimStart(), {
    title: input.title,
    summary: input.summary,
    author: input.author,
    readingMinutes: Number(input.readingMinutes),
    publishedAt: input.publishedAt,
  });

  await fs.writeFile(filePath, fileContent, "utf8");

  if (input.originalSlug && input.originalSlug !== slug) {
    await deleteCollectionItem("blog", input.originalSlug).catch(() => {});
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
  const { dir, filePath, slug } = resolveCollectionFile("portfolio", input.slug);
  await fs.mkdir(dir, { recursive: true });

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

  await fs.writeFile(filePath, fileContent, "utf8");

  if (input.originalSlug && input.originalSlug !== slug) {
    await deleteCollectionItem("portfolio", input.originalSlug).catch(() => {});
  }

  return slug;
}

export async function deleteCollectionItem(
  collection: "blog" | "portfolio",
  slug: string,
): Promise<void> {
  const { filePath } = resolveCollectionFile(collection, slug);
  await fs.unlink(filePath);
}

export type TeamMemberInput = {
  id?: string;
  name: string;
  role: string;
  note: string;
};

const TEAM_FILE = path.join(CONTENT_ROOT, "team.json");

async function readTeamFile(): Promise<Array<Required<TeamMemberInput>>> {
  try {
    const raw = await fs.readFile(TEAM_FILE, "utf8");
    const parsed = JSON.parse(raw) as Array<Required<TeamMemberInput>>;
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Initialize fresh if missing
  }
  return [];
}

export async function saveTeamMember(input: TeamMemberInput): Promise<string> {
  await fs.mkdir(CONTENT_ROOT, { recursive: true });
  const list = await readTeamFile();
  const id = input.id ? sanitizeSlug(input.id) : sanitizeSlug(input.name);
  const existingIndex = list.findIndex((item) => item.id === id);

  const record = {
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

  await fs.writeFile(TEAM_FILE, JSON.stringify(list, null, 2) + "\n", "utf8");
  return id;
}

export async function deleteTeamMember(id: string): Promise<void> {
  const safeId = sanitizeSlug(id);
  const list = await readTeamFile();
  const next = list.filter((item) => item.id !== safeId);
  await fs.writeFile(TEAM_FILE, JSON.stringify(next, null, 2) + "\n", "utf8");
}
