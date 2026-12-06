"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  clearCmsSessionCookie,
  isCmsAuthenticated,
  isCmsConfigured,
  setCmsSessionCookie,
  verifyCmsPassword,
} from "./auth";
import {
  deleteCollectionItem,
  deleteTeamMember,
  saveNote,
  saveTeamMember,
  saveWork,
} from "./storage";

export type AuthState = {
  status: "idle" | "error";
  message?: string;
};

export async function loginCmsAction(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  if (!isCmsConfigured()) {
    return {
      status: "error",
      message: "CMS_PASS is not configured in environment variables.",
    };
  }

  const password = String(formData.get("password") ?? "");
  if (!verifyCmsPassword(password)) {
    return {
      status: "error",
      message: "Invalid passphrase.",
    };
  }

  await setCmsSessionCookie();
  revalidatePath("/citech-cms-auth-26");
  return { status: "idle" };
}

export async function logoutCmsAction(): Promise<void> {
  await clearCmsSessionCookie();
  revalidatePath("/citech-cms-auth-26");
}

const noteSchema = z.object({
  slug: z.string().min(2, "Slug is required."),
  originalSlug: z.string().optional(),
  title: z.string().min(2, "Title is required.").max(160),
  summary: z.string().min(10, "Summary must be at least 10 characters.").max(500),
  author: z.string().min(2, "Author is required.").max(80),
  readingMinutes: z.coerce.number().int().min(1).max(120),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  body: z.string().min(10, "Content body is required."),
});

const workSchema = z.object({
  slug: z.string().min(2, "Slug is required."),
  originalSlug: z.string().optional(),
  title: z.string().min(2, "Title is required.").max(160),
  client: z.string().min(2, "Client is required.").max(120),
  summary: z.string().min(10, "Summary must be at least 10 characters.").max(500),
  discipline: z.string().min(2, "Discipline is required.").max(60),
  year: z.string().min(4, "Year is required.").max(10),
  stack: z.array(z.string()).min(1, "Add at least one stack item."),
  outcome: z.string().min(5, "Outcome is required.").max(400),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  featured: z.boolean(),
  body: z.string().min(10, "Case study body is required."),
});

export type ActionResult = {
  ok: boolean;
  message: string;
  slug?: string;
};

export async function saveNoteAction(
  payload: z.infer<typeof noteSchema>,
): Promise<ActionResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, message: "Unauthorized. Please sign in again." };
  }

  const parsed = noteSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid note fields.",
    };
  }

  try {
    const slug = await saveNote(parsed.data);
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/citech-cms-auth-26");
    return { ok: true, message: "Note saved.", slug };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save note.",
    };
  }
}

export async function deleteNoteAction(slug: string): Promise<ActionResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, message: "Unauthorized." };
  }

  try {
    await deleteCollectionItem("blog", slug);
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/citech-cms-auth-26");
    return { ok: true, message: "Note deleted." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to delete note.",
    };
  }
}

export async function saveWorkAction(
  payload: z.infer<typeof workSchema>,
): Promise<ActionResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, message: "Unauthorized. Please sign in again." };
  }

  const parsed = workSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid case study fields.",
    };
  }

  try {
    const slug = await saveWork(parsed.data);
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/citech-cms-auth-26");
    return { ok: true, message: "Case study saved.", slug };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save case study.",
    };
  }
}

export async function deleteWorkAction(slug: string): Promise<ActionResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, message: "Unauthorized." };
  }

  try {
    await deleteCollectionItem("portfolio", slug);
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/citech-cms-auth-26");
    return { ok: true, message: "Case study deleted." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to delete case study.",
    };
  }
}

const teamSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Name is required.").max(100),
  role: z.string().min(2, "Role is required.").max(100),
  note: z.string().min(5, "Bio / note is required.").max(500),
});

export async function saveTeamMemberAction(
  payload: z.infer<typeof teamSchema>,
): Promise<ActionResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, message: "Unauthorized. Please sign in again." };
  }

  const parsed = teamSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid team member fields.",
    };
  }

  try {
    const id = await saveTeamMember(parsed.data);
    revalidatePath("/about");
    revalidatePath("/citech-cms-auth-26");
    return { ok: true, message: "Team member saved.", slug: id };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to save team member.",
    };
  }
}

export async function deleteTeamMemberAction(id: string): Promise<ActionResult> {
  if (!(await isCmsAuthenticated())) {
    return { ok: false, message: "Unauthorized." };
  }

  try {
    await deleteTeamMember(id);
    revalidatePath("/about");
    revalidatePath("/citech-cms-auth-26");
    return { ok: true, message: "Team member deleted." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Failed to delete team member.",
    };
  }
}
