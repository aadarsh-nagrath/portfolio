import { createFileRoute } from "@tanstack/react-router";
import { Eye, Heart } from "lucide-react";

import { Book } from "@/components/home/book";
import { GithubCalendar } from "@/components/home/github-calendar";
import { LatestVideo } from "@/components/home/latest-video";
import { PostList } from "@/components/home/post-list";
import { RevenueChart } from "@/components/home/revenue-chart";
import { Sidebar } from "@/components/home/sidebar";
import { StartupList } from "@/components/home/startup-list";
import { SubscribeForm } from "@/components/home/subscribe-form";
import { Travels } from "@/components/home/travels";
import { newsletter, profile, tweets } from "@/data/profile";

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
  component: Index,
});

function Index() {
  return (
    <main className="mx-auto max-w-7xl px-5 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[21rem_minmax(0,1fr)] xl:gap-16">
      <Sidebar />
      <div className="min-w-0 pt-8 pb-24 lg:pt-14">
        <section
          id="startups"
          aria-label="Startups"
          className="scroll-mt-8 animate-rise [animation-delay:80ms]"
        >
          <RevenueChart />
          <StartupList />
        </section>
        <GithubCalendar />
        <div className="grid grid-cols-1 gap-x-6 lg:grid-cols-2">
          <PostList
            id="newsletter"
            title="Newsletter"
            moreLabel="All issues"
            href={newsletter.href}
            posts={newsletter.issues}
            countIcon={Eye}
            countLabel="views"
          >
            <SubscribeForm className="mb-6 lg:hidden" />
          </PostList>
          <PostList
            id="tweets"
            title="Tweets"
            moreLabel="All tweets"
            href={tweets.href}
            posts={tweets.posts}
            countIcon={Heart}
            countLabel="likes"
          />
        </div>
        <LatestVideo />
        <div className="grid gap-x-10 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] xl:items-center">
          <Book />
        </div>
        <Travels />
      </div>
    </main>
  );
}
