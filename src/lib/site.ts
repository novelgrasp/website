export const site = {
  name: "Novelgrasp",
  tagline: "Building machines that learn through experience.",
  description:
    "Novelgrasp is an independent AI robotics research laboratory advancing how machines acquire, generalize, and improve physical skills through experience.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://novelgrasp.com",
  email: "contact@novelgrasp.com",
  founder: {
    name: "Jaiveer Bassi",
    role: "Founder & Principal Researcher",
  },
  links: {
    github: "https://github.com/novelgrasp",
    huggingface: "https://huggingface.co/novelgrasp",
  },
};

export type NavItem = { href: string; label: string };

export const nav: NavItem[] = [
  { href: "/research", label: "Research" },
  { href: "/publications", label: "Publications" },
  { href: "/open-source", label: "Open Source" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
