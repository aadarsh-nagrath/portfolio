import { Mail } from "lucide-react";

import { profile } from "@/data/profile";

import { BrandIcon } from "./brand-icon";
import { RichText } from "./rich-text";
import { SubscribeForm } from "./subscribe-form";
import { ThemeMenu } from "./theme-menu";

export function Sidebar() {
  return (
    <aside
     
      className="relative isolate animate-rise pt-8 lg:sticky lg:top-0 lg:self-start lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-5 top-0 -z-10 h-56 bg-dots lg:h-96"
      />
      <ThemeMenu className="absolute top-8 right-0 z-10 lg:top-14" />
      <div className="flex items-start gap-4 lg:flex-col lg:gap-5">
        <img
          src={profile.avatar}
          alt={profile.name}
          width={80}
          height={80}
          fetchPriority="high"
          className="size-14 shrink-0 rounded-full object-cover shadow-lg lg:size-20"
        />
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-semibold tracking-tight max-sm:pr-9 sm:max-lg:pr-28 lg:text-3xl">
            {profile.name}
          </h1>
          {profile.bio.map((line, index) => (
            <p
              key={line}
              className={`${index === 0 ? "mt-2" : "mt-4"} text-[15px] text-pretty text-muted-foreground`}
            >
              <RichText text={line} />
            </p>
          ))}
        </div>
      </div>
      <SubscribeForm className="mt-4 max-lg:hidden" />
      <ul className="mt-4 flex flex-wrap items-center gap-x-5 lg:gap-x-4 xl:gap-x-6">
        {profile.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="me noopener"
              className="-mx-2 flex h-8 items-center gap-1.5 rounded-full px-2 text-[13px] text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-hidden"
            >
              <BrandIcon name={social.icon} className="size-3.5 shrink-0" />
              {social.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li>
          <a
            href={`mailto:${profile.email}`}
            className="-mx-2 flex h-8 items-center gap-1.5 rounded-full px-2 text-[13px] text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-hidden"
          >
            <Mail aria-hidden="true" className="size-3.5 shrink-0" />
            {profile.email}
          </a>
        </li>
      </ul>
    </aside>
  );
}
