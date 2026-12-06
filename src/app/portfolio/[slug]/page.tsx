import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { FadeIn } from "@/components/motion/fade-in";
import { TagList } from "@/components/ui/tag-list";
import { Section } from "@/components/ui/section";
import { getCaseStudies, getCaseStudy } from "@/lib/content/case-studies";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.title,
    description: study.summary,
    openGraph: {
      title: study.title,
      description: study.summary,
      images: [
        `/api/og?title=${encodeURIComponent(study.title)}&kind=Case+study`,
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const [study, allStudies] = await Promise.all([
    getCaseStudy(slug),
    getCaseStudies(),
  ]);
  if (!study) notFound();

  const related = allStudies.filter((item) => item.slug !== study.slug).slice(0, 2);

  const facts: Array<[string, string]> = [
    ["Client", study.client],
    ["Year", study.year],
    ["Discipline", study.discipline],
    ["Published", formatDate(study.publishedAt)],
  ];

  return (
    <>
      {/* Editorial Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-paper via-paper to-wash/40">
        <div className="absolute inset-0 blueprint opacity-55" aria-hidden />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 right-1/4 h-72 w-96 rounded-full bg-signal/6 blur-3xl"
        />

        <div className="shell relative py-12 md:py-18">
          <FadeIn>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 annotation text-signal hover:underline"
              >
                <span>&larr;</span>
                <span>All work</span>
              </Link>
              <span className="rounded-sm border border-signal/25 bg-wash px-2.5 py-1 annotation text-signal">
                {study.discipline}
              </span>
            </div>

            <h1 className="display-xl mt-7 max-w-4xl">{study.title}</h1>
            <p className="lede mt-6 max-w-2xl">{study.summary}</p>
          </FadeIn>

          {/* Structured Metadata & Outcome Card */}
          <FadeIn delay={0.1} className="mt-10">
            <div className="rounded-sm border border-line bg-paper/90 backdrop-blur-md p-6 md:p-8 shadow-[0_20px_50px_-24px_rgba(6,24,46,0.1)]">
              <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 border-b border-line pb-6">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="annotation text-graphite">{label}</dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
                <div className="border-l-2 border-signal bg-wash/60 px-4 py-3">
                  <p className="annotation text-signal">Outcome</p>
                  <p className="mt-1.5 text-sm md:text-base font-medium text-ink">
                    {study.outcome}
                  </p>
                </div>

                <div>
                  <p className="annotation text-graphite mb-2.5">Tech Stack</p>
                  <TagList items={study.stack} />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <article className="prose min-w-0 max-w-none">
            <MDXRemote
              source={study.body}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </article>

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-sm border border-line bg-wash/50 p-6">
              <p className="annotation text-signal">Have a similar project?</p>
              <h2 className="display-md mt-2">Let&apos;s scope it together.</h2>
              <p className="mt-3 text-sm leading-relaxed text-graphite">
                Tell us what you&apos;re looking to build or improve, and we&apos;ll
                reply within one working day.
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
                <p className="annotation text-graphite">More Work</p>
                <div className="mt-4 divide-y divide-line">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/portfolio/${item.slug}`}
                      className="group block py-3.5 first:pt-0 last:pb-0"
                    >
                      <p className="annotation text-signal">{item.discipline}</p>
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
      </Section>
    </>
  );
}
