import type { Metadata } from "next";
import { CmsDashboard } from "@/components/cms/cms-dashboard";
import { CmsLogin } from "@/components/cms/cms-login";
import { isCmsAuthenticated, isCmsConfigured } from "@/lib/cms/auth";
import { getCaseStudies } from "@/lib/content/case-studies";
import { getPosts } from "@/lib/content/posts";
import { getTeam } from "@/lib/content/team";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CMS",
  robots: { index: false, follow: false },
};

export default async function CmsPage() {
  const authed = await isCmsAuthenticated();

  if (!authed) {
    return <CmsLogin configured={isCmsConfigured()} />;
  }

  const [posts, studies, team] = await Promise.all([
    getPosts(),
    getCaseStudies(),
    getTeam(),
  ]);

  return (
    <CmsDashboard
      initialPosts={posts}
      initialStudies={studies}
      initialTeam={team}
    />
  );
}
