import { Quote, type LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import type { Post } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

import { MoreLink, SectionHeading } from "./section-heading";

type PostListProps = {
  id: string;
  title: string;
  moreLabel: string;
  href: string;
  posts: Post[];
  countIcon: LucideIcon;
  countLabel: string;
  children?: ReactNode;
};

const thumbnail = "relative aspect-[10/7] w-16 shrink-0 overflow-hidden rounded-lg sm:w-20";

export function PostList({
  id,
  title,
  moreLabel,
  href,
  posts,
  countIcon: CountIcon,
  countLabel,
  children,
}: PostListProps) {
  return (
    <section id={id} className="flex min-w-0 scroll-mt-8 flex-col pt-16">
      <SectionHeading title={title}>
        <MoreLink href={href}>{moreLabel}</MoreLink>
      </SectionHeading>
      <div className="flex-1 rounded-2xl bg-card p-5 shadow-surface sm:p-6">
        {children}
        <ol className="-my-3 flex flex-col">
          {posts.map((post) => (
            <li key={post.href}>
              <article className="group relative -mx-3 grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-x-4 rounded-xl p-3 transition-colors duration-150 hover:bg-muted/60 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-x-5">
                {post.image ? (
                  <img
                    src={assetUrl(post.image)}
                    alt=""
                    width={80}
                    height={56}
                    loading="lazy"
                    className={`${thumbnail} bg-muted object-cover`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    style={{ "--hue": post.hue ?? 210 } as CSSProperties}
                    className={`${thumbnail} grid place-items-center quote-tile`}
                  >
                    <Quote className="size-5 fill-current stroke-0 opacity-70" />
                  </span>
                )}
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums">
                    {post.date}
                    <span aria-hidden="true">·</span>
                    <CountIcon aria-hidden="true" className="size-[1.1em] shrink-0" />
                    {post.count}
                    <span className="sr-only"> {countLabel}</span>
                  </span>
                  <h3 className="line-clamp-2 min-h-[2.75em] text-[17px] leading-snug font-semibold tracking-tight text-pretty decoration-foreground/30 underline-offset-4 group-hover:underline">
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener"
                      className="after:absolute after:inset-0 after:rounded-xl"
                    >
                      {post.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h3>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
