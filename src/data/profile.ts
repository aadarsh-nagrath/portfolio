/**
 * Everything personal on the page, apart from the lists in the other files of this folder.
 * Text between **double asterisks** is highlighted.
 */
export const profile = {
  name: "Aadarsh Nagrath",
  title: "Aadarsh Nagrath",
  description: "Aadarsh Nagrath: projects, writing and open-source work.",
  avatar: "/avatar.jpg",
  email: "anagrath12@gmail.com",
  bio: ["Hi, I'm **Aadarsh Nagrath**.", "I build software and ship side projects."],
  socials: [{ icon: "github", label: "GitHub", href: "https://github.com/aadarsh-nagrath" }],
  github: { user: "aadarsh-nagrath", href: "https://github.com/aadarsh-nagrath" },
} as const;

export const newsletter = {
  readers: "50,365",
  about: "on shipping fast, marketing and getting profitable.",
  href: "https://marclou.com/newsletter",
  issues: [
    {
      image: "newsletter-3m",
      date: "Sep 8",
      count: "4K",
      title: "I've made $3M with my 36 startups",
      href: "https://marclou.com/p/i-ve-made-3m-with-my-36-startups",
    },
    {
      image: "newsletter-viral",
      date: "Jun 9",
      count: "5.6K",
      title: "31 Principles of a Viral Product",
      href: "https://marclou.com/p/31-principles-of-a-viral-product",
    },
    {
      image: "newsletter-first-customer",
      date: "Apr 6, 2024",
      count: "64.2K",
      title: "How to get your 1st customer",
      href: "https://marclou.com/p/how-to-get-your-1st-customer-for-a-micro-saas",
    },
  ],
};

export type Post = {
  date: string;
  count: string;
  title: string;
  href: string;
  /** Name of a picture in src/assets. Without one, a quote tile in this hue (0-360) shows. */
  image?: string;
  hue?: number;
};

export const tweets: { href: string; posts: Post[] } = {
  href: "https://marclou.com/tweets",
  posts: [
    {
      hue: 174,
      date: "Dec 28",
      count: "497",
      title: "My mental health is downstream of my physical health",
      href: "https://marclou.com/tweets/my-mental-health-is-downstream-of-my-physical-health",
    },
    {
      hue: 56,
      date: "Dec 27",
      count: "1.8K",
      title: "Healthy habits cost $0",
      href: "https://marclou.com/tweets/healthy-habits-cost-0",
    },
    {
      image: "tweet-churn",
      date: "Dec 25",
      count: "550",
      title: "I looked at 9,700+ startups and SaaS churn is still stable",
      href: "https://marclou.com/tweets/i-looked-at-9-700-startups-and-saas-churn-is-still-stable",
    },
  ],
};

export const latestVideo = {
  youtubeId: "R6HxxqpNFCk",
  title: "I launched a $100,000 hackathon",
  date: "Nov 27",
  views: "25,537",
  channelHref: "https://www.youtube.com/@marc-lou/videos",
};

export const book = {
  heading: "I wrote a book",
  title: "I've made $3M with my 36 startups",
  description:
    "I've made $3M with my 36 startups. My story, my failures, and a few things that worked.",
  pdf: "https://marclou.com/book/pdf",
  epub: "https://marclou.com/book/epub",
  downloads: "17,196",
};

export const travels = {
  countryCode: "FR",
  now: "Nogent-sur-Marne, France",
  countries: [
    ["AU", "Australia"],
    ["CN", "China"],
    ["CY", "Cyprus"],
    ["FR", "France"],
    ["GR", "Greece"],
    ["HK", "Hong Kong"],
    ["IN", "India"],
    ["ID", "Indonesia"],
    ["JP", "Japan"],
    ["MO", "Macao"],
    ["MY", "Malaysia"],
    ["MA", "Morocco"],
    ["NC", "New Caledonia"],
    ["NZ", "New Zealand"],
    ["PH", "Philippines"],
    ["PT", "Portugal"],
    ["SG", "Singapore"],
    ["KR", "South Korea"],
    ["ES", "Spain"],
    ["SE", "Sweden"],
    ["TR", "Türkiye"],
    ["AE", "United Arab Emirates"],
    ["US", "United States"],
  ],
} as const;
