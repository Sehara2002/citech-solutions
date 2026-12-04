import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { Stagger } from "@/components/motion/stagger";
import { StaggerItem } from "@/components/motion/stagger-item";
import { PostRow } from "@/components/cards/post-row";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getPosts } from "@/lib/content/posts";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Practical articles from the CITECH team on software development and technology.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHeader
        eyebrow="Notes"
        title="Ideas, Insights and Perspectives"
        lede="Practical articles from the CITECH team on software development and technology."
      />

      <Section tone="wash">
        {posts.length === 0 ? (
          <EmptyState title="Nothing published yet.">
            Add an .mdx file to <code>src/content/blog</code> or publish from
            the CMS.
          </EmptyState>
        ) : (
          <div className="space-y-8">
            {featured && (
              <FadeIn>
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group relative grid gap-8 rounded-sm border border-line bg-paper p-8 md:grid-cols-[1.35fr_1fr] md:items-center md:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-signal/45 hover:shadow-[0_24px_50px_-20px_rgba(21,80,224,0.16)]"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal to-pulse transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-sm border border-signal/25 bg-wash px-2.5 py-1 annotation text-signal">
                        Latest Note
                      </span>
                      <span className="annotation text-graphite">
                        {formatDate(featured.publishedAt)} &middot;{" "}
                        {featured.readingMinutes} min read
                      </span>
                    </div>

                    <h2 className="display-lg mt-5 transition-colors duration-200 group-hover:text-signal">
                      {featured.title}
                    </h2>
                  </div>

                  <div className="md:border-l md:border-line md:pl-10">
                    <p className="lede !text-base">{featured.summary}</p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="annotation text-graphite">
                        {featured.author}
                      </span>
                      <span className="btn btn-primary !rounded-full !py-2.5 !px-5">
                        Read article &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            )}

            {rest.length > 0 && (
              <Stagger className="grid gap-6 md:grid-cols-2">
                {rest.map((post) => (
                  <StaggerItem key={post.slug} className="h-full">
                    <PostRow post={post} />
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </div>
        )}
      </Section>
    </>
  );
}
