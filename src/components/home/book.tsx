import { Download } from "lucide-react";

import { book } from "@/data/profile";
import { assetUrl } from "@/lib/assets";

const button =
  "inline-flex h-8.5 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition duration-150 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-hidden active:scale-[0.96]";

export function Book() {
  return (
    <section id="book" aria-label="Book" className="scroll-mt-8 pt-16">
      <div className="grid items-center gap-8 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div className="relative aspect-[5/8] w-40 book-tilt justify-self-center">
          <span
            aria-hidden="true"
            className="absolute top-[3px] bottom-[2px] left-[calc(100%-2px)] w-[7px] origin-left -skew-y-[8deg] rounded-r-[3px] book-pages"
          />
          <img
            src={assetUrl("book-cover")}
            alt={`Cover of the book: ${book.title}`}
            width={160}
            height={256}
            loading="lazy"
            className="relative size-full rounded-[2px_4px_4px_2px] bg-muted object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-[2px_4px_4px_2px] book-spine"
          />
        </div>
        <div>
          <p className="text-2xl font-semibold tracking-tight">{book.heading}</p>
          <p className="mt-2 text-sm text-pretty text-muted-foreground">{book.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={book.pdf}
              target="_blank"
              rel="noopener"
              className={`${button} bg-primary text-primary-foreground hover:bg-primary/80`}
            >
              <Download aria-hidden="true" className="size-4" />
              PDF
            </a>
            <a
              href={book.epub}
              target="_blank"
              rel="noopener"
              className={`${button} bg-secondary text-secondary-foreground hover:bg-secondary/80`}
            >
              <Download aria-hidden="true" className="size-4" />
              EPUB
            </a>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Free <span aria-hidden="true">·</span>{" "}
            <span className="font-medium text-foreground tabular-nums">{book.downloads}</span>{" "}
            downloads
          </p>
        </div>
      </div>
    </section>
  );
}
