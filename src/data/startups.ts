export type Startup = {
  slug: string;
  name: string;
  tagline: string;
  /** Leave out when the product is offline. */
  href?: string;
  /** Revenue over the last 30 days, in dollars. Startups with a figure get a large card. */
  mrr?: number;
  /** Small label such as "Sold for $35K". */
  badge?: string;
};

export const startups: Startup[] = [
  {
    slug: "trustmrr",
    name: "TrustMRR",
    tagline: "The database of verified startup revenues",
    href: "https://trustmrr.com/?ref=marclou.com",
    mrr: 35695,
  },
  {
    slug: "datafast",
    name: "DataFast",
    tagline: "Grow your startup with data, not guesses",
    href: "https://datafa.st/?ref=marclou.com",
    mrr: 22587,
  },
  {
    slug: "mailcheap",
    name: "MailCheap",
    tagline: "Run your newsletter. 82% cheaper than beehiiv",
    href: "https://mailcheap.ai/?ref=marclou.com",
    mrr: 5058,
  },
  {
    slug: "shipfast",
    name: "ShipFast",
    tagline: "Ship your startup in days, not months",
    href: "https://shipfa.st/?ref=marclou.com",
    mrr: 598,
  },
  {
    slug: "ship-or-die",
    name: "Ship or Die",
    tagline: "SHIP your app in 30 days, or die 💀",
    href: "https://www.ship-or-die.com/?ref=marclou.com",
    mrr: 1123,
  },
  {
    slug: "codefast",
    name: "CodeFast",
    tagline: "Learn to code in weeks, not years",
    href: "https://codefa.st/?ref=marclou.com",
    mrr: 468,
  },
  {
    slug: "zenvoice",
    name: "Zenvoice",
    tagline: "Focus on your startup, not the invoices",
    href: "https://zenvoice.io/?ref=marclou.com",
    mrr: 0,
  },
  {
    slug: "indie-page",
    name: "Indie Page",
    tagline: "All your startups in a page",
    href: "https://indiepa.ge/?ref=marclou.com",
    mrr: 425,
  },
  {
    slug: "stalkr",
    name: "Stalkr",
    tagline: "Know what the internet says about your brand",
    href: "https://stalkr.ai/?ref=marclou.com",
    mrr: 116,
  },
  {
    slug: "byedispute",
    name: "ByeDispute",
    tagline: "Prevent disputes before getting banned from Stripe",
    href: "https://byedispute.com/?ref=marclou.com",
    mrr: 152,
  },
  {
    slug: "habits-garden",
    name: "Habits Garden",
    tagline: "Fight procrastination with a gamified habit tracker",
    href: "https://habitsgarden.com/?ref=marclou.com",
    mrr: 50,
  },
  {
    slug: "supershrimp",
    name: "SuperShrimp",
    tagline: "Fix your terrible posture",
    href: "https://supershrimp.io/?ref=marclou.com",
    mrr: 63,
  },
  {
    slug: "poopup",
    name: "PoopUp",
    tagline: "Turn your visitors into customers with wake-up call",
    href: "https://poopup.co/?ref=marclou.com",
  },
  {
    slug: "workbookpdf",
    name: "WorkbookPDF",
    tagline: "Language workbooks you'll love",
    href: "https://workbookpdf.com/?ref=marclou.com",
  },
  {
    slug: "launchviral",
    name: "LaunchViral",
    tagline: "Grow your startup with viral launch videos",
    href: "https://launchvir.al/?ref=marclou.com",
  },
  {
    slug: "bioage",
    name: "BioAge",
    tagline: "Your BioHacker dashboard",
    href: "https://bioa.ge/?ref=marclou.com",
  },
  {
    slug: "sponsor-my-body",
    name: "Sponsor My Body",
    tagline: "A weird HYROX experiment",
    href: "https://hyrox.marclou.com/?ref=marclou.com",
  },
  {
    slug: "datamarketterminal",
    name: "DataMarketTerminal",
    tagline: "A Bloomberg terminal for web analytics",
    href: "https://datamarket.datafa.st/?ref=marclou.com",
  },
  {
    slug: "foundertown",
    name: "FounderTown",
    tagline: "Chat rooms for founders at the same MRR",
    href: "https://chat.trustmrr.com/?ref=marclou.com",
  },
  {
    slug: "logofast",
    name: "LogoFast",
    tagline: "Make beautiful logos with AI, fast & free",
    href: "https://logofa.st/?ref=marclou.com",
  },
  {
    slug: "unicorne",
    name: "Unicorne",
    tagline: "Top 20 fastest growing startups now",
    href: "https://unicor.ne/?ref=marclou.com",
  },
  {
    slug: "datacity",
    name: "DataCity",
    tagline: "Every page on your site becomes a building",
    href: "https://datacity.datafa.st/?ref=marclou.com",
  },
  {
    slug: "gamify-list",
    name: "Gamify List",
    tagline: "The best gamification apps to achieve your goals",
    href: "https://gamifylist.com/?ref=marclou.com",
  },
  {
    slug: "datarot",
    name: "Datarot",
    tagline: "web analytics, but make it tiktok",
    href: "https://datarot.datafa.st/?ref=marclou.com",
  },
  {
    slug: "pesticide",
    name: "Pesticide",
    tagline: "200K dataset of pesticides found in fruits",
    href: "https://pesticide-guide.vercel.app/?ref=marclou.com",
  },
  {
    slug: "insighto",
    name: "Insighto",
    tagline: "Build features users (really) want",
    href: "https://insigh.to/?ref=marclou.com",
  },
  {
    slug: "macrodata",
    name: "MACRODATA",
    tagline: "Your visitors are innies now",
    href: "https://macrodata.datafa.st/?ref=marclou.com",
  },
  {
    slug: "hirochika-nakakuki",
    name: "Hirochika Nakakuki",
    tagline: "not my proudest achievement",
    href: "https://hirochika-nakakuki.vercel.app/?ref=marclou.com",
  },
  {
    slug: "dataradar",
    name: "DataRadar",
    tagline: "Flight radar but for website visitors",
    href: "https://dataradar.datafa.st/?ref=marclou.com",
  },
  {
    slug: "clipmarc",
    name: "ClipMarc",
    tagline: "Content reward for my YouTube channel | $3 per 1k views",
    href: "https://www.clipmarc.com/?ref=marclou.com",
  },
  {
    slug: "50-hacks",
    name: "50 Hacks",
    tagline: "The top 50 productivity tips chosen by the internet",
    href: "https://50hacks.co/?ref=marclou.com",
  },
  {
    slug: "hero-fit",
    name: "Hero Fit",
    tagline: "Gamify your fitness, grow a workout avatar",
    href: "https://theherofit.app/?ref=marclou.com",
  },
  {
    slug: "dataempire",
    name: "DataEmpire",
    tagline: "Every visitor is a villager. Watch your traffic build an empire.",
    href: "https://dataempire.datafa.st/?ref=marclou.com",
  },
  {
    slug: "fake-it-till-you-make-it",
    name: "Fake It Till You Make It",
    tagline: "Prank your entrepreneur friends!",
    href: "https://fitymi.app/?ref=marclou.com",
  },
  {
    slug: "visualize-habit",
    name: "Visualize Habit",
    tagline: "Discover how tiny habits compound over years",
    href: "https://www.visualizehabit.com/?ref=marclou.com",
  },
  {
    slug: "decision-game",
    name: "Decision Game",
    tagline: "A fun game to stop overthinking. Save Kitty!",
    href: "https://decisiongame.co/?ref=marclou.com",
  },
  {
    slug: "buddy-crush",
    name: "Buddy Crush",
    tagline: "Build habits with friends",
    href: "https://buddycrush.co/?ref=marclou.com",
  },
  {
    slug: "books-calculator",
    name: "Books Calculator",
    tagline: "Discover how many books you can read in a year",
    href: "https://bookscalculator.com/?ref=marclou.com",
  },
  {
    slug: "naval-25",
    name: "Naval 25",
    tagline: "Naval's 25 best quotes, as voted on by the internet",
    href: "https://naval25.com/?ref=marclou.com",
  },
  {
    slug: "mood2movie",
    name: "Mood2Movie",
    tagline: "Movie recommendation based on your mood",
    href: "https://mood2movie.com/?ref=marclou.com",
  },
  {
    slug: "makelanding",
    name: "MakeLanding",
    tagline: "Make a landing page instantly with AI",
    href: "https://makelanding.ai/?ref=marclou.com",
    badge: "Sold for $35K",
  },
  {
    slug: "gamewidget",
    name: "GameWidget",
    tagline: "Turn website visitors into customers",
    badge: "Sold for $4K",
  },
  {
    slug: "virallybot",
    name: "VirallyBot",
    tagline:
      "My first $1 online. It's a SaaS that reached $4K MRR ($80,000 total revenue) but was rekt by COVID",
    badge: "Shut down",
  },
];
