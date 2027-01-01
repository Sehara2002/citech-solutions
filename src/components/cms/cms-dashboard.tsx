"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Wordmark } from "@/components/layout/wordmark";
import { CursorGlow } from "@/components/ui/cursor-glow";
import type { CaseStudy, Post } from "@/lib/content/types";
import type { TeamMember } from "@/lib/content/team";
import {
  deleteNoteAction,
  deleteTeamMemberAction,
  deleteWorkAction,
  logoutCmsAction,
  saveNoteAction,
  saveTeamMemberAction,
  saveWorkAction,
} from "@/lib/cms/actions";

type Tab = "notes" | "work" | "team";

type NoteDraft = {
  originalSlug?: string;
  slug: string;
  title: string;
  summary: string;
  author: string;
  readingMinutes: number;
  publishedAt: string;
  body: string;
};

type WorkDraft = {
  originalSlug?: string;
  slug: string;
  title: string;
  client: string;
  summary: string;
  discipline: string;
  year: string;
  stackText: string;
  outcome: string;
  publishedAt: string;
  featured: boolean;
  body: string;
};

function toSlug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function emptyNote(): NoteDraft {
  return {
    slug: "",
    title: "",
    summary: "",
    author: "CITECH Team",
    readingMinutes: 4,
    publishedAt: todayIso(),
    body: "## Overview\n\nWrite your blog post here in Markdown/MDX.\n",
  };
}

function emptyWork(): WorkDraft {
  return {
    slug: "",
    title: "",
    client: "",
    summary: "",
    discipline: "Software",
    year: String(new Date().getFullYear()),
    stackText: "Next.js, TypeScript, Postgres",
    outcome: "",
    publishedAt: todayIso(),
    featured: true,
    body: "## The problem\n\nDescribe the context and constraints.\n\n## What we built\n\nDescribe the architecture and outcome.\n",
  };
}

type TeamDraft = {
  id?: string;
  name: string;
  role: string;
  note: string;
};

function emptyTeamMember(): TeamDraft {
  return {
    name: "",
    role: "",
    note: "",
  };
}

export function CmsDashboard({
  initialPosts,
  initialStudies,
  initialTeam,
}: {
  initialPosts: Post[];
  initialStudies: CaseStudy[];
  initialTeam: TeamMember[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("notes");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [noteDraft, setNoteDraft] = useState<NoteDraft>(() =>
    initialPosts[0]
      ? { ...initialPosts[0], originalSlug: initialPosts[0].slug }
      : emptyNote(),
  );
  const [savedNoteDraft, setSavedNoteDraft] = useState(noteDraft);

  const [workDraft, setWorkDraft] = useState<WorkDraft>(() =>
    initialStudies[0]
      ? {
          ...initialStudies[0],
          originalSlug: initialStudies[0].slug,
          stackText: initialStudies[0].stack.join(", "),
          featured: Boolean(initialStudies[0].featured),
        }
      : emptyWork(),
  );
  const [savedWorkDraft, setSavedWorkDraft] = useState(workDraft);

  const [teamDraft, setTeamDraft] = useState<TeamDraft>(() =>
    initialTeam[0] ? { ...initialTeam[0] } : emptyTeamMember(),
  );
  const [savedTeamDraft, setSavedTeamDraft] = useState(teamDraft);

  const noteIsDirty = JSON.stringify(noteDraft) !== JSON.stringify(savedNoteDraft);
  const workIsDirty = JSON.stringify(workDraft) !== JSON.stringify(savedWorkDraft);
  const teamIsDirty = JSON.stringify(teamDraft) !== JSON.stringify(savedTeamDraft);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredPosts = initialPosts.filter((post) =>
    [
      post.title,
      post.slug,
      post.summary,
      post.author,
      post.publishedAt,
      post.body,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch),
  );
  const filteredStudies = initialStudies.filter((study) =>
    [
      study.title,
      study.slug,
      study.client,
      study.summary,
      study.discipline,
      study.year,
      study.stack.join(" "),
      study.outcome,
      study.body,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch),
  );
  const filteredTeam = initialTeam.filter((member) =>
    [member.id, member.name, member.role, member.note]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch),
  );
  const sectionName =
    tab === "notes" ? "blogs" : tab === "work" ? "case studies" : "team members";
  const sectionTitle =
    tab === "notes" ? "Blogs" : tab === "work" ? "Case studies" : "Team members";
  const sectionCount =
    tab === "notes"
      ? initialPosts.length
      : tab === "work"
        ? initialStudies.length
        : initialTeam.length;
  const editorTitle =
    tab === "notes"
      ? "Blog details"
      : tab === "work"
        ? "Case study details"
        : "Team member details";

  useEffect(() => {
    if (!feedback) return;
    const timeoutId = window.setTimeout(() => setFeedback(null), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [feedback]);

  const handleMarkdownUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
    target: "note" | "work",
  ) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;

    if (!/\.(md|markdown|mdx)$/i.test(file.name)) {
      setFeedback({
        ok: false,
        text: "Choose a .md, .markdown, or .mdx file.",
      });
      return;
    }

    try {
      const body = await file.text();
      if (target === "note") {
        setNoteDraft((prev) => ({ ...prev, body }));
      } else {
        setWorkDraft((prev) => ({ ...prev, body }));
      }
      setFeedback({
        ok: true,
        text: `${file.name} loaded into the editor. Save to publish your changes.`,
      });
    } catch (error) {
      const detail = error instanceof Error ? ` ${error.message}` : "";
      setFeedback({
        ok: false,
        text: `Could not read ${file.name}.${detail}`,
      });
    }
  };

  const selectNote = (post: Post) => {
    setFeedback(null);
    setConfirmDelete(false);
    const draft = { ...post, originalSlug: post.slug };
    setNoteDraft(draft);
    setSavedNoteDraft(draft);
  };

  const selectWork = (study: CaseStudy) => {
    setFeedback(null);
    setConfirmDelete(false);
    const draft = {
      ...study,
      originalSlug: study.slug,
      stackText: study.stack.join(", "),
      featured: Boolean(study.featured),
    };
    setWorkDraft(draft);
    setSavedWorkDraft(draft);
  };

  const selectTeam = (member: TeamMember) => {
    setFeedback(null);
    setConfirmDelete(false);
    const draft = { ...member };
    setTeamDraft(draft);
    setSavedTeamDraft(draft);
  };

  const handleNew = () => {
    setFeedback(null);
    setConfirmDelete(false);
    if (tab === "notes") {
      const draft = emptyNote();
      setNoteDraft(draft);
      setSavedNoteDraft(draft);
    } else if (tab === "work") {
      const draft = emptyWork();
      setWorkDraft(draft);
      setSavedWorkDraft(draft);
    } else {
      const draft = emptyTeamMember();
      setTeamDraft(draft);
      setSavedTeamDraft(draft);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteIsDirty) return;
    setFeedback(null);
    const submittedDraft = {
      ...noteDraft,
      slug: noteDraft.slug || toSlug(noteDraft.title),
    };
    startTransition(async () => {
      const res = await saveNoteAction(submittedDraft);
      setFeedback({ ok: res.ok, text: res.message });
      if (res.ok && res.slug) {
        const draft = {
          ...submittedDraft,
          slug: res.slug,
          originalSlug: res.slug,
        };
        setSavedNoteDraft(draft);
        setNoteDraft((current) =>
          JSON.stringify(current) === JSON.stringify(noteDraft)
            ? draft
            : { ...current, originalSlug: res.slug },
        );
        router.refresh();
      }
    });
  };

  const handleSaveWork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workIsDirty) return;
    setFeedback(null);
    const stack = workDraft.stackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const submittedDraft = {
      ...workDraft,
      slug: workDraft.slug || toSlug(workDraft.title),
    };

    startTransition(async () => {
      const res = await saveWorkAction({
        slug: submittedDraft.slug,
        originalSlug: submittedDraft.originalSlug,
        title: submittedDraft.title,
        client: submittedDraft.client,
        summary: submittedDraft.summary,
        discipline: submittedDraft.discipline,
        year: submittedDraft.year,
        stack,
        outcome: submittedDraft.outcome,
        publishedAt: submittedDraft.publishedAt,
        featured: submittedDraft.featured,
        body: submittedDraft.body,
      });
      setFeedback({ ok: res.ok, text: res.message });
      if (res.ok && res.slug) {
        const draft = {
          ...submittedDraft,
          slug: res.slug,
          originalSlug: res.slug,
        };
        setSavedWorkDraft(draft);
        setWorkDraft((current) =>
          JSON.stringify(current) === JSON.stringify(workDraft)
            ? draft
            : { ...current, originalSlug: res.slug },
        );
        router.refresh();
      }
    });
  };

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamIsDirty) return;
    setFeedback(null);
    const submittedDraft = teamDraft;
    startTransition(async () => {
      const res = await saveTeamMemberAction(submittedDraft);
      setFeedback({ ok: res.ok, text: res.message });
      if (res.ok && res.slug) {
        const draft = { ...submittedDraft, id: res.slug };
        setSavedTeamDraft(draft);
        setTeamDraft((current) =>
          JSON.stringify(current) === JSON.stringify(teamDraft)
            ? draft
            : { ...current, id: res.slug },
        );
        router.refresh();
      }
    });
  };

  const handleDelete = () => {
    const key =
      tab === "notes"
        ? noteDraft.originalSlug
        : tab === "work"
          ? workDraft.originalSlug
          : teamDraft.id;
    if (!key) return;
    startTransition(async () => {
      const res =
        tab === "notes"
          ? await deleteNoteAction(key)
          : tab === "work"
            ? await deleteWorkAction(key)
            : await deleteTeamMemberAction(key);
      setFeedback({ ok: res.ok, text: res.message });
      setConfirmDelete(false);
      if (res.ok) {
        if (tab === "notes") {
          const draft = emptyNote();
          setNoteDraft(draft);
          setSavedNoteDraft(draft);
        } else if (tab === "work") {
          const draft = emptyWork();
          setWorkDraft(draft);
          setSavedWorkDraft(draft);
        } else {
          const draft = emptyTeamMember();
          setTeamDraft(draft);
          setSavedTeamDraft(draft);
        }
        router.refresh();
      }
    });
  };

  const handleLogout = () => {
    startTransition(async () => {
      await logoutCmsAction();
      router.refresh();
    });
  };

  return (
    <>
      {feedback && (
        <div className="fixed right-4 top-20 z-[70] w-[calc(100vw-2rem)] max-w-sm">
          <div
            role={feedback.ok ? "status" : "alert"}
            aria-atomic="true"
            className={`pointer-events-auto flex items-start justify-between gap-4 rounded-sm border px-4 py-3 text-sm shadow-lg ${
              feedback.ok
                ? "border-signal/30 bg-paper text-ink"
                : "border-red-300 bg-red-50 text-red-900"
            }`}
          >
            <p>{feedback.text}</p>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Dismiss notification"
              className="shrink-0 cursor-pointer font-mono text-lg leading-none"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
        </div>
      )}
      <header className="cms-topbar sticky top-0 z-50">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-3 md:min-h-20 md:py-0">
          <div className="flex items-center gap-3">
            <Wordmark />
            <span className="rounded-sm border border-signal/25 bg-wash px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-signal">
              CMS
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost !py-2 !px-3 text-[10px] sm:text-xs"
            >
              View Main Site &nearr;
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isPending}
              className="btn btn-ghost !py-2 !px-3 text-[10px] sm:text-xs"
            >
              Sign out
            </button>
          </div>
        </div>

        <div className="border-t border-line/80 bg-paper/90">
          <div className="shell flex flex-wrap items-center justify-between gap-3 py-2.5">
            <div
              role="group"
              aria-label="CMS sections"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-sm border border-line bg-wash/50 p-1"
            >
              <button
                type="button"
                aria-pressed={tab === "notes"}
                disabled={isPending}
                onClick={() => {
                  setTab("notes");
                  setSearchQuery("");
                  setFeedback(null);
                  setConfirmDelete(false);
                }}
                className={`shrink-0 rounded-sm px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                  tab === "notes"
                    ? "bg-paper text-ink shadow-sm"
                    : "text-graphite hover:text-ink"
                }`}
              >
                Blogs ({initialPosts.length})
              </button>
              <button
                type="button"
                aria-pressed={tab === "work"}
                disabled={isPending}
                onClick={() => {
                  setTab("work");
                  setSearchQuery("");
                  setFeedback(null);
                  setConfirmDelete(false);
                }}
                className={`shrink-0 rounded-sm px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                  tab === "work"
                    ? "bg-paper text-ink shadow-sm"
                    : "text-graphite hover:text-ink"
                }`}
              >
                Work ({initialStudies.length})
              </button>
              <button
                type="button"
                aria-pressed={tab === "team"}
                disabled={isPending}
                onClick={() => {
                  setTab("team");
                  setSearchQuery("");
                  setFeedback(null);
                  setConfirmDelete(false);
                }}
                className={`shrink-0 rounded-sm px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                  tab === "team"
                    ? "bg-paper text-ink shadow-sm"
                    : "text-graphite hover:text-ink"
                }`}
              >
                Team ({initialTeam.length})
              </button>
            </div>

            <button
              type="button"
              onClick={handleNew}
              disabled={isPending}
              className="btn btn-primary !py-2 !px-3.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              + New {tab === "notes" ? "Blog" : tab === "work" ? "Case study" : "Member"}
            </button>
          </div>
        </div>
      </header>

      <section className="cms-dashboard-stage min-h-[calc(100svh-8rem)] py-8 font-sans md:py-10">
        <div className="shell">
          <div className="cms-dashboard-intro">
            <CursorGlow />
            <div className="cms-dashboard-intro-content mb-7 flex flex-wrap items-end justify-between gap-4 md:mb-8">
              <div>
                <p className="annotation text-signal">CITECH Studio / CMS</p>
                <h1 className="display-md mt-2">Content studio</h1>
                <p className="mt-2 max-w-xl text-sm text-graphite">
                  Manage blogs, case studies, and team profiles from one workspace.
                </p>
              </div>
            </div>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="overflow-hidden rounded-sm border border-line bg-paper shadow-[0_12px_36px_-26px_rgba(6,24,46,0.2)]">
              <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-4">
                <div>
                  <h2 className="font-display text-sm font-semibold text-ink">
                    {sectionTitle}
                  </h2>
                  <p className="mt-1 text-xs text-graphite">
                    {sectionCount} {sectionCount === 1 ? "item" : "items"}
                  </p>
                </div>
                <Link
                  href={
                    tab === "notes"
                      ? "/blog"
                      : tab === "work"
                        ? "/portfolio"
                        : "/about"
                  }
                  target="_blank"
                  className="shrink-0 font-sans text-xs font-medium text-signal hover:underline"
                >
                  View public &nearr;
                </Link>
              </div>

              <div className="border-b border-line p-3">
                <label htmlFor="cms-section-search" className="sr-only">
                  Search {sectionName}
                </label>
                <input
                  id="cms-section-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={`Search ${sectionName}...`}
                  className="field !py-2 text-sm"
                />
              </div>

              <div
                data-lenis-prevent
                className="max-h-[65vh] divide-y divide-line overflow-y-auto"
              >
                {tab === "notes" ? (
                  initialPosts.length === 0 ? (
                    <p className="p-4 text-sm text-graphite">No blogs yet.</p>
                  ) : filteredPosts.length === 0 ? (
                    <p className="p-4 text-sm text-graphite">
                      No blogs found for {searchQuery}.
                    </p>
                  ) : (
                    filteredPosts.map((post) => {
                      const active = noteDraft.originalSlug === post.slug;
                      return (
                        <button
                          key={post.slug}
                          type="button"
                          onClick={() => selectNote(post)}
                          disabled={isPending}
                          className={`w-full border-l-2 px-4 py-3.5 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                            active
                              ? "border-signal bg-wash/70"
                              : "border-transparent hover:bg-wash/40"
                          }`}
                        >
                          <p className="line-clamp-1 font-display text-sm font-semibold text-ink">
                            {post.title}
                          </p>
                          <p className="mt-1 font-sans text-xs text-graphite">
                            {post.publishedAt} &middot; {post.readingMinutes} min
                          </p>
                        </button>
                      );
                    })
                  )
                ) : tab === "work" ? (
                  initialStudies.length === 0 ? (
                    <p className="p-4 text-sm text-graphite">
                      No work items yet.
                    </p>
                  ) : filteredStudies.length === 0 ? (
                    <p className="p-4 text-sm text-graphite">
                      No case studies found for {searchQuery}.
                    </p>
                  ) : (
                    filteredStudies.map((study) => {
                      const active = workDraft.originalSlug === study.slug;
                      return (
                        <button
                          key={study.slug}
                          type="button"
                          onClick={() => selectWork(study)}
                          disabled={isPending}
                          className={`w-full border-l-2 px-4 py-3.5 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                            active
                              ? "border-signal bg-wash/70"
                              : "border-transparent hover:bg-wash/40"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="line-clamp-1 font-display text-sm font-semibold text-ink">
                              {study.title}
                            </p>
                            {study.featured && (
                              <span className="shrink-0 rounded-sm bg-signal/10 px-1.5 py-0.5 font-mono text-[10px] text-signal">
                                Featured
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-sans text-xs text-graphite">
                            {study.year} &middot; {study.discipline}
                          </p>
                        </button>
                      );
                    })
                  )
                ) : initialTeam.length === 0 ? (
                  <p className="p-4 text-sm text-graphite">
                    No team members yet.
                  </p>
                ) : filteredTeam.length === 0 ? (
                  <p className="p-4 text-sm text-graphite">
                    No team members found for {searchQuery}.
                  </p>
                ) : (
                  filteredTeam.map((member) => {
                    const active = teamDraft.id === member.id;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => selectTeam(member)}
                        disabled={isPending}
                        className={`w-full border-l-2 px-4 py-3.5 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                          active
                            ? "border-signal bg-wash/70"
                            : "border-transparent hover:bg-wash/40"
                        }`}
                      >
                        <p className="line-clamp-1 font-display text-sm font-semibold text-ink">
                          {member.name}
                        </p>
                        <p className="mt-1 font-sans text-xs text-graphite">
                          {member.role}
                        </p>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            <div className="rounded-sm border border-line bg-paper p-5 shadow-[0_12px_36px_-26px_rgba(6,24,46,0.2)] md:p-8">
              <div className="mb-6 border-b border-line pb-5">
                <p className="annotation text-signal">{sectionTitle}</p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">
                  {editorTitle}
                </h2>
                <p className="mt-1.5 text-sm text-graphite">
                  Update the fields below, then save your changes.
                </p>
              </div>

            {tab === "notes" ? (
              <form onSubmit={handleSaveNote} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="annotation block">Title</label>
                    <input
                      required
                      value={noteDraft.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setNoteDraft((prev) => ({
                          ...prev,
                          title,
                          slug: prev.originalSlug ? prev.slug : toSlug(title),
                        }));
                      }}
                      className="field mt-2"
                      placeholder="Build the eval before the demo"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Slug (URL)</label>
                    <input
                      required
                      value={noteDraft.slug}
                      onChange={(e) =>
                        setNoteDraft((prev) => ({
                          ...prev,
                          slug: toSlug(e.target.value),
                        }))
                      }
                      className="field mt-2 font-mono text-xs"
                      placeholder="evals-before-demo"
                    />
                  </div>
                </div>

                <div>
                  <label className="annotation block">Summary</label>
                  <textarea
                    required
                    rows={2}
                    value={noteDraft.summary}
                    onChange={(e) =>
                      setNoteDraft((prev) => ({
                        ...prev,
                        summary: e.target.value,
                      }))
                    }
                    className="field mt-2"
                    placeholder="Concise one-sentence summary..."
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="annotation block">Author</label>
                    <input
                      required
                      value={noteDraft.author}
                      onChange={(e) =>
                        setNoteDraft((prev) => ({
                          ...prev,
                          author: e.target.value,
                        }))
                      }
                      className="field mt-2"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Reading Minutes</label>
                    <input
                      type="number"
                      min={1}
                      max={120}
                      required
                      value={noteDraft.readingMinutes}
                      onChange={(e) =>
                        setNoteDraft((prev) => ({
                          ...prev,
                          readingMinutes: Number(e.target.value),
                        }))
                      }
                      className="field mt-2"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Published Date</label>
                    <input
                      type="date"
                      required
                      value={noteDraft.publishedAt}
                      onChange={(e) =>
                        setNoteDraft((prev) => ({
                          ...prev,
                          publishedAt: e.target.value,
                        }))
                      }
                      className="field mt-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="annotation block">
                    Body (Markdown / MDX)
                  </label>
                  <label
                    htmlFor="note-markdown-file"
                    className="annotation mt-4 block"
                  >
                    Upload Markdown File
                  </label>
                  <input
                    id="note-markdown-file"
                    type="file"
                    accept=".md,.markdown,.mdx"
                    onChange={(event) => void handleMarkdownUpload(event, "note")}
                    className="field mt-2"
                  />
                  <p className="mt-1 text-xs text-graphite">
                    Loads the file into the body editor, replacing its current
                    contents.
                  </p>
                  <textarea
                    required
                    rows={14}
                    data-lenis-prevent
                    value={noteDraft.body}
                    onChange={(e) =>
                      setNoteDraft((prev) => ({ ...prev, body: e.target.value }))
                    }
                    className="field mt-2 font-mono text-xs leading-relaxed"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={isPending || !noteIsDirty}
                      className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isPending ? "Saving..." : "Save Blog"}
                    </button>
                    {noteDraft.originalSlug && (
                      <Link
                        href={`/blog/${noteDraft.originalSlug}`}
                        target="_blank"
                        className="btn btn-ghost"
                      >
                        View live &nearr;
                      </Link>
                    )}
                  </div>

                  {noteDraft.originalSlug && (
                    <div>
                      {confirmDelete ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isPending}
                            className="rounded-sm bg-red-600 px-3 py-2 font-mono text-xs uppercase text-white hover:bg-red-700 cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(false)}
                            className="annotation px-2 py-1 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(true)}
                          className="annotation text-red-600 hover:underline cursor-pointer"
                        >
                          Delete blog
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </form>
            ) : tab === "work" ? (
              <form onSubmit={handleSaveWork} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="annotation block">Project Title</label>
                    <input
                      required
                      value={workDraft.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setWorkDraft((prev) => ({
                          ...prev,
                          title,
                          slug: prev.originalSlug ? prev.slug : toSlug(title),
                        }));
                      }}
                      className="field mt-2"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Slug (URL)</label>
                    <input
                      required
                      value={workDraft.slug}
                      onChange={(e) =>
                        setWorkDraft((prev) => ({
                          ...prev,
                          slug: toSlug(e.target.value),
                        }))
                      }
                      className="field mt-2 font-mono text-xs"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="annotation block">Client</label>
                    <input
                      required
                      value={workDraft.client}
                      onChange={(e) =>
                        setWorkDraft((prev) => ({
                          ...prev,
                          client: e.target.value,
                        }))
                      }
                      className="field mt-2"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Discipline</label>
                    <input
                      required
                      value={workDraft.discipline}
                      onChange={(e) =>
                        setWorkDraft((prev) => ({
                          ...prev,
                          discipline: e.target.value,
                        }))
                      }
                      className="field mt-2"
                      placeholder="Software / AI / Software + AI"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Year</label>
                    <input
                      required
                      value={workDraft.year}
                      onChange={(e) =>
                        setWorkDraft((prev) => ({
                          ...prev,
                          year: e.target.value,
                        }))
                      }
                      className="field mt-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="annotation block">Summary</label>
                  <textarea
                    required
                    rows={2}
                    value={workDraft.summary}
                    onChange={(e) =>
                      setWorkDraft((prev) => ({
                        ...prev,
                        summary: e.target.value,
                      }))
                    }
                    className="field mt-2"
                  />
                </div>

                <div>
                  <label className="annotation block">Outcome</label>
                  <input
                    required
                    value={workDraft.outcome}
                    onChange={(e) =>
                      setWorkDraft((prev) => ({
                        ...prev,
                        outcome: e.target.value,
                      }))
                    }
                    className="field mt-2"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="annotation block">
                      Stack (comma-separated)
                    </label>
                    <input
                      required
                      value={workDraft.stackText}
                      onChange={(e) =>
                        setWorkDraft((prev) => ({
                          ...prev,
                          stackText: e.target.value,
                        }))
                      }
                      className="field mt-2"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Published Date</label>
                    <input
                      type="date"
                      required
                      value={workDraft.publishedAt}
                      onChange={(e) =>
                        setWorkDraft((prev) => ({
                          ...prev,
                          publishedAt: e.target.value,
                        }))
                      }
                      className="field mt-2"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={workDraft.featured}
                    onChange={(e) =>
                      setWorkDraft((prev) => ({
                        ...prev,
                        featured: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-signal"
                  />
                  <span className="annotation text-ink">
                    Feature on Home Page
                  </span>
                </label>

                <div>
                  <label className="annotation block">
                    Case Study Body (Markdown / MDX)
                  </label>
                  <label
                    htmlFor="work-markdown-file"
                    className="annotation mt-4 block"
                  >
                    Upload Markdown File
                  </label>
                  <input
                    id="work-markdown-file"
                    type="file"
                    accept=".md,.markdown,.mdx"
                    onChange={(event) => void handleMarkdownUpload(event, "work")}
                    className="field mt-2"
                  />
                  <p className="mt-1 text-xs text-graphite">
                    Loads the file into the body editor, replacing its current
                    contents.
                  </p>
                  <textarea
                    required
                    rows={12}
                    data-lenis-prevent
                    value={workDraft.body}
                    onChange={(e) =>
                      setWorkDraft((prev) => ({ ...prev, body: e.target.value }))
                    }
                    className="field mt-2 font-mono text-xs leading-relaxed"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={isPending || !workIsDirty}
                      className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isPending ? "Saving..." : "Save Case Study"}
                    </button>
                    {workDraft.originalSlug && (
                      <Link
                        href={`/portfolio/${workDraft.originalSlug}`}
                        target="_blank"
                        className="btn btn-ghost"
                      >
                        View live &nearr;
                      </Link>
                    )}
                  </div>

                  {workDraft.originalSlug && (
                    <div>
                      {confirmDelete ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isPending}
                            className="rounded-sm bg-red-600 px-3 py-2 font-mono text-xs uppercase text-white hover:bg-red-700 cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(false)}
                            className="annotation px-2 py-1 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(true)}
                          className="annotation text-red-600 hover:underline cursor-pointer"
                        >
                          Delete case study
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </form>
            ) : (
              <form onSubmit={handleSaveTeam} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="annotation block">Name</label>
                    <input
                      required
                      value={teamDraft.name}
                      onChange={(e) =>
                        setTeamDraft((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="field mt-2"
                      placeholder="Sehara Fernando"
                    />
                  </div>
                  <div>
                    <label className="annotation block">Role</label>
                    <input
                      required
                      value={teamDraft.role}
                      onChange={(e) =>
                        setTeamDraft((prev) => ({
                          ...prev,
                          role: e.target.value,
                        }))
                      }
                      className="field mt-2"
                      placeholder="Founder, Engineering"
                    />
                  </div>
                </div>

                <div>
                  <label className="annotation block">Bio / Note</label>
                  <textarea
                    required
                    rows={4}
                    data-lenis-prevent
                    value={teamDraft.note}
                    onChange={(e) =>
                      setTeamDraft((prev) => ({
                        ...prev,
                        note: e.target.value,
                      }))
                    }
                    className="field mt-2"
                    placeholder="One sentence about this person."
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={isPending || !teamIsDirty}
                      className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isPending ? "Saving..." : "Save Member"}
                    </button>
                    <Link
                      href="/about"
                      target="_blank"
                      className="btn btn-ghost"
                    >
                      View live &nearr;
                    </Link>
                  </div>

                  {teamDraft.id && (
                    <div>
                      {confirmDelete ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isPending}
                            className="rounded-sm bg-red-600 px-3 py-2 font-mono text-xs uppercase text-white hover:bg-red-700 cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(false)}
                            className="annotation px-2 py-1 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(true)}
                          className="annotation text-red-600 hover:underline cursor-pointer"
                        >
                          Delete member
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
