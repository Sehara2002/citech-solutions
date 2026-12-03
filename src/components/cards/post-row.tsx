import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/content/types";

export function PostRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid gap-3 border-b border-line px-4 -mx-4 py-8 rounded-sm transition-all duration-300 hover:bg-wash/50 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10"
    >
      <p className="annotation md:w-32 text-signal">{formatDate(post.publishedAt)}</p>
      <div>
        <h2 className="display-md transition-colors duration-200 group-hover:text-signal">
          {post.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-graphite">{post.summary}</p>
        <p className="annotation mt-3">{post.readingMinutes} min read</p>
      </div>
      <span
        aria-hidden
        className="hidden md:inline annotation text-signal opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
      >
        Read &rarr;
      </span>
    </Link>
  );
}
