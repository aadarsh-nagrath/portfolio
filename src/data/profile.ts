/**
 * Everything personal on the page, apart from the lists in the other files of this folder.
 * Text between **double asterisks** is highlighted.
 */
export const profile = {
  name: "Aadarsh Nagrath",
  title: "Aadarsh Nagrath",
  description: "Aadarsh Nagrath: the products I build and ship, and my open-source work.",
  avatar: "/avatar.jpg",
  email: "anagrath1@gmail.com",
  bio: ["Hi, I'm **Aadarsh**. I build and ship web products.", "Based in **Bhopal, India**."],
  socials: [
    { icon: "x", label: "X", href: "https://x.com/aadarsh_nagrath" },
    { icon: "github", label: "GitHub", href: "https://github.com/aadarsh-nagrath" },
  ],
  github: { user: "aadarsh-nagrath", href: "https://github.com/aadarsh-nagrath" },
} as const;
