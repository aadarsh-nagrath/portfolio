import { createFileRoute } from "@tanstack/react-router";

import { GithubCalendar } from "@/components/home/github-calendar";
import { Sidebar } from "@/components/home/sidebar";
import { StartupList } from "@/components/home/startup-list";
import { profile } from "@/data/profile";
import { getContributions } from "@/lib/github.functions";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: profile.title },
      { name: "description", content: profile.description },
      { property: "og:title", content: profile.title },
      { property: "og:description", content: profile.description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: () => getContributions(),
  component: Index,
});

function Index() {
  const contributions = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-7xl px-5 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[21rem_minmax(0,1fr)] xl:gap-16">
      <Sidebar />
      <div className="min-w-0 pt-8 pb-24 lg:pt-14">
        <section
          id="projects"
          aria-label="Projects"
          className="scroll-mt-8 animate-rise [animation-delay:80ms]"
        >
          {/* MRR graph hidden: add <RevenueChart /> back here once there's real revenue data. */}
          <StartupList />
        </section>
        <GithubCalendar contributions={contributions} />
      </div>
    </main>
  );
}
