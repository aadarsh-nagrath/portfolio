export type Startup = {
  slug: string;
  name: string;
  tagline: string;
  /** Leave out when the product is offline or private. */
  href?: string;
  /** Picture in public/, such as "/projects/checkvibecode.png". */
  icon?: string;
  /** Revenue over the last 30 days, in dollars. Startups with a figure get a large card. */
  mrr?: number;
  /** Small label such as "Open source". */
  badge?: string;
};

export const startups: Startup[] = [
  {
    slug: "checkvibecode",
    name: "CheckVibeCode",
    tagline: "Security, SEO, performance and uptime checks for vibe-coded apps, in one scan",
    href: "https://checkvibecode.app",
    icon: "/projects/checkvibecode.png",
  },
  {
    slug: "libraryofapps",
    name: "LibraryOfApps",
    tagline: "Discover apps, desktop software, extensions, AI tools and open-source projects",
    href: "https://libraryofapps.com",
    icon: "/projects/libraryofapps.png",
  },
  {
    slug: "crazyqrcode",
    name: "CrazyQRCode",
    tagline: "Dynamic QR codes with A/B testing, geo-targeting and real-time analytics",
    href: "https://crazyqrcode.libraryofapps.com",
    icon: "/projects/crazyqrcode.png",
  },
  {
    slug: "gta6world",
    name: "GTA6 World",
    tagline: "Fan-run GTA 6 wiki, launch news, guides and community forum",
    href: "https://gta6world.wiki",
    icon: "/projects/gta6world.png",
  },
  {
    slug: "submitsaas",
    name: "SubmitSaaS",
    tagline: "Submit your SaaS to 140+ directories and grow your backlinks",
    href: "https://submitsaas.com",
    icon: "/projects/submitsaas.png",
  },
  {
    slug: "email-send-local",
    name: "email.send.local",
    tagline: "Self-hosted tool for personalized, templated email outreach. Runs on Docker Compose",
    badge: "Self-hosted",
  },
];
