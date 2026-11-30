import { NavItem } from "@/types";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/krishin-parikh/",
  github: "https://github.com/krishinparikh",
  youtube: "https://www.youtube.com/@k2bfree",
} as const;

export const SOCIALS = [
  { href: SOCIAL_LINKS.linkedin, icon: "/images/icons/linkedin.png", name: "LinkedIn", handle: "in/krishin-parikh" },
  { href: SOCIAL_LINKS.github, icon: "/images/icons/github.png", name: "GitHub", handle: "@krishinparikh" },
  { href: SOCIAL_LINKS.youtube, icon: "/images/icons/youtube.png", name: "YouTube", handle: "@k2bfree" },
] as const;

export const CONTACT = {
  email: "krishinparikh@gmail.com",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", exact: true },
  { label: "Portfolio", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Story", href: "/story" },
];

export const HOME_PHRASES = [
  "seeking discomfort",
  "process over outcomes",
  "investing in relationships",
  "working hard, playing hard",
  "following curiosity",
  "seeking different viewpoints",
  "walking the talk",
  "focusing on the long-term",
];

export const CAROUSEL_TIMING = {
  interval: 3000,
  fade: 500,
} as const;

export const AURORA = {
  // Softened navy (#22335c) and maroon (#6b2029). Light mode normalizes away
  // brightness, so these are pre-mixed toward white to match saturation at 0.40.
  colorStops: ["#556281", "#976369"] as [string, string],
  /** Height of the canvas band at the top of the viewport. */
  height: "38vh",
  /** Overall strength of the layer. The shader has no brightness knob. */
  opacity: 1,
  blend: 0.7,
  amplitude: 1.0,
  speed: 0.5,
  lightMode: true,
} as const;
