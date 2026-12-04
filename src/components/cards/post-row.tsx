import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/content/types";

export function PostRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative flex h-full flex-col justify-between rounded-sm border border-line bg-paper p-7 md:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-signal/45 hover:shadow-[0_20px_44px_-18px_rgba(21,80,224,0.16)]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal to-pulse transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="annotation text-signal">
            {formatDate(post.publishedAt)}
          </span>
          <span className="rounded-sm border border-line bg-wash/70 px-2 py-0.5 font-mono text-[11px] text-graphite">
            {post.readingMinutes} min read
          </span>
        </div>

        <h2 className="display-md mt-5 transition-colors duration-200 group-hover:text-signal">
          {post.title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-graphite">
          {post.summary}
        </p>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-line/80 pt-5">
        <span className="annotation text-graphite">{post.author}</span>
        <span
          aria-hidden
          className="annotation text-signal inline-flex items-center gap-1.5 transition-all duration-200 group-hover:gap-2.5"
        >
          <span>Read note</span>
          <span>&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
