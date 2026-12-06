import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { FadeIn } from "@/components/motion/fade-in";
import { JsonLd } from "@/components/layout/json-ld";
import { Section } from "@/components/ui/section";
import { getPost, getPosts } from "@/lib/content/posts";
import { formatDate } from "@/lib/format";
import { articleSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.publishedAt,
      images: [`/api/og?title=${encodeURIComponent(post.title)}&kind=Note`],
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();

  const related = allPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      {/* Editorial Article Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-paper via-paper to-wash/40">
        <div className="absolute inset-0 blueprint opacity-55" aria-hidden />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 left-1/3 h-72 w-96 rounded-full bg-signal/6 blur-3xl"
        />

        <div className="shell relative py-12 md:py-18">
          <FadeIn className="max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 annotation text-signal hover:underline"
              >
                <span>&larr;</span>
                <span>All notes</span>
              </Link>
              <span className="rounded-sm border border-line bg-wash px-2.5 py-1 annotation text-graphite">
                {post.readingMinutes} min read
              </span>
            </div>

            <h1 className="display-xl mt-7">{post.title}</h1>
            <p className="lede mt-5">{post.summary}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <span className="annotation text-ink">{post.author}</span>
              <span className="text-line" aria-hidden>
                /
              </span>
              <span className="annotation text-graphite">
                {formatDate(post.publishedAt)}
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Article Body + Sticky Sidebar */}
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <article className="prose min-w-0 max-w-none">
            <MDXRemote
              source={post.body}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </article>

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-sm border border-line bg-wash/50 p-6">
              <p className="annotation text-signal">Work with CITECH</p>
              <h2 className="display-md mt-2">Have a project in mind?</h2>
              <p className="mt-3 text-sm leading-relaxed text-graphite">
                We design and build custom software, web and mobile apps, and AI
                automation around your workflow.
              </p>
              <Link
                href="/contact"
                className="btn btn-primary mt-5 w-full justify-center"
              >
                Start a Project
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-sm border border-line bg-paper p-6">
                <p className="annotation text-graphite">More Notes</p>
                <div className="mt-4 divide-y divide-line">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group block py-3.5 first:pt-0 last:pb-0"
                    >
                      <p className="annotation text-signal">
                        {formatDate(item.publishedAt)}
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink transition-colors group-hover:text-signal">
                        {item.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <JsonLd data={articleSchema(post)} />
      </Section>
    </>
  );
}
