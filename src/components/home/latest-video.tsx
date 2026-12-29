import { Play } from "lucide-react";
import { useState } from "react";

import { latestVideo } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

import { BrandIcon } from "./brand-icon";
import { MoreLink } from "./section-heading";

export function LatestVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="video" aria-label="Latest video" className="scroll-mt-8 pt-16">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center md:gap-x-10">
        <div className="group relative isolate aspect-video overflow-hidden rounded-2xl bg-muted shadow-surface has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${latestVideo.youtubeId}?autoplay=1&playsinline=1&rel=0`}
              title={latestVideo.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play video: ${latestVideo.title}`}
              className="absolute inset-0 grid size-full place-items-center outline-hidden"
            >
              <img
                src={assetUrl("latest-video")}
                alt=""
                width={1280}
                height={720}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-[scale] duration-700 ease-out group-hover:scale-103"
              />
              <span aria-hidden="true" className="absolute inset-0 opacity-80 video-shade" />
              <span className="relative grid size-14 place-items-center rounded-full bg-play text-play-foreground shadow-xl backdrop-blur-md transition-[scale] duration-200 ease-out group-hover:scale-108 group-active:scale-96 sm:size-16">
                <Play aria-hidden="true" className="size-6 translate-x-0.5 fill-current" />
              </span>
            </button>
          )}
        </div>
        <div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <BrandIcon name="youtube" className="size-4" />
            My latest video
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-balance">
            {latestVideo.title}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {latestVideo.date} <span aria-hidden="true">·</span>{" "}
            <span className="font-medium text-foreground tabular-nums">{latestVideo.views}</span>{" "}
            views
          </p>
          <MoreLink href={latestVideo.channelHref} arrow="out" className="mt-6">
            All videos
          </MoreLink>
        </div>
      </div>
    </section>
  );
}
