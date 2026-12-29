import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { newsletter } from "@/data/profile";
import { subscribeToNewsletter } from "@/lib/newsletter.functions";
import { cn } from "@/lib/utils";

export function SubscribeForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const subscribe = useServerFn(subscribeToNewsletter);
  const mutation = useMutation({
    mutationFn: async () => {
      const result = await subscribe({ data: { email, website } });
      if (!result.ok) throw new Error("Subscribe failed");
    },
    onSuccess: () => setEmail(""),
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!mutation.isPending) mutation.mutate();
  };

  return (
    <div className={className}>
      <p className="mb-3 text-[15px] text-pretty text-muted-foreground">
        Join <span className="font-medium text-foreground tabular-nums">{newsletter.readers}</span>{" "}
        people reading{" "}
        <a
          href={newsletter.href}
          target="_blank"
          rel="noopener"
          className="underline decoration-foreground/30 underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground"
        >
          my newsletter
        </a>{" "}
        {newsletter.about}
      </p>
      <form onSubmit={submit}>
        <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-background p-1.5 shadow-surface transition-shadow duration-150 focus-within:shadow-surface-hover focus-within:ring-3 focus-within:ring-ring/25">
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            aria-label="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-9 min-w-0 flex-1 bg-transparent px-2.5 text-base outline-hidden placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={mutation.isPending}
            className="h-9 min-w-23 shrink-0 rounded-[8px] bg-primary px-3 text-sm font-medium text-primary-foreground transition duration-150 hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-hidden active:scale-[0.96] disabled:opacity-60 xl:min-w-24 xl:px-4"
          >
            {mutation.isPending ? "Joining…" : "Subscribe"}
          </button>
        </div>
        <p
          role="status"
          className={cn(
            "text-sm",
            mutation.isError ? "text-destructive" : "text-foreground",
            (mutation.isError || mutation.isSuccess) && "mt-2.5",
          )}
        >
          {mutation.isSuccess && "You're in. Thanks for subscribing!"}
          {mutation.isError && "That didn't work. Check your email address and try again."}
        </p>
      </form>
    </div>
  );
}
