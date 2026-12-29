import { ClientOnly } from "@tanstack/react-router";
import {
  AE,
  AU,
  CN,
  CY,
  ES,
  FR,
  GR,
  HK,
  ID,
  IN,
  JP,
  KR,
  MA,
  MO,
  MY,
  NC,
  NZ,
  PH,
  PT,
  SE,
  SG,
  TR,
  US,
} from "country-flag-icons/react/3x2";
import { lazy, Suspense } from "react";

import { places } from "@/data/places";
import { travels } from "@/data/profile";

const Globe = lazy(() => import("./globe"));

const flags = {
  AE,
  AU,
  CN,
  CY,
  ES,
  FR,
  GR,
  HK,
  ID,
  IN,
  JP,
  KR,
  MA,
  MO,
  MY,
  NC,
  NZ,
  PH,
  PT,
  SE,
  SG,
  TR,
  US,
};

function Flag({ code, className }: { code: keyof typeof flags; className: string }) {
  const Icon = flags[code];
  return (
    <span className={`block overflow-hidden rounded-full shadow-surface ${className}`}>
      <Icon aria-hidden="true" preserveAspectRatio="xMidYMid slice" className="size-full" />
    </span>
  );
}

export function Travels() {
  return (
    <section id="where" aria-label="Where I am" className="scroll-mt-8 pt-16">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center md:gap-x-10">
        <div className="relative isolate h-72 overflow-hidden rounded-2xl bg-card shadow-surface sm:h-80 md:h-92">
          <ClientOnly>
            <Suspense>
              <Globe />
            </Suspense>
          </ClientOnly>
        </div>
        <div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Flag code={travels.countryCode} className="size-4" />
            Now in
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-balance">{travels.now}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            <span className="font-medium text-foreground tabular-nums">{places.length}</span> places
            in{" "}
            <span className="font-medium text-foreground tabular-nums">
              {travels.countries.length}
            </span>{" "}
            countries
          </p>
          <ul aria-label="Countries" className="mt-3 flex flex-wrap gap-1.5">
            {travels.countries.map(([code, name]) => (
              <li key={code} title={name}>
                <Flag code={code} className="size-5" />
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
