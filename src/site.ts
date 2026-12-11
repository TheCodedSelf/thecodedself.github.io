// Site-wide identity, navigation and analytics settings shared by every page and feed.

export const site = {
  // The name readers see in the header and page titles.
  title: "Keegan Rush",
  // The blog's original name, kept for the writing archive and its RSS feed so subscribers see no change.
  blogTitle: "The Coded Self",
  url: "https://www.thecodedself.com",
  description:
    "Keegan Rush helps mobile teams make iOS and Android releases easier to run, easier to see and easier to hand over. Fractional release management and hands-on consulting, based in the EU.",
  author: {
    name: "Keegan Rush",
    avatar: "/assets/images/Keegan Rush Software Developer.png",
    location: "Poznań, Poland",
  },
  // Candidate consulting address for the draft; the final public address is still the owner's decision.
  contactEmail: "thecodedself@gmail.com",
  // GA4 measurement ID ("G-…"). Analytics stays off until this is set.
  googleAnalyticsId: "",
  postsPerPage: 5,
  wordsPerMinute: 170,
} as const;

/** A link in the header navigation. */
export interface NavigationLink {
  title: string;
  href: string;
}

export const navigation: NavigationLink[] = [
  { title: "Writing", href: "/blog/" },
  { title: "Portfolio", href: "/portfolio/" },
  { title: "Resume", href: "/resume/" },
];

/** A profile elsewhere on the web, shown in the footer. */
export interface SocialProfile {
  name: string;
  href: string;
}

export const socialProfiles: SocialProfile[] = [
  { name: "GitHub", href: "https://github.com/TheCodedSelf" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/keegan-rush-6977058a" },
  { name: "Twitter", href: "https://twitter.com/RushKeegan" },
  { name: "Medium", href: "https://medium.com/@RushKeegan" },
  { name: "RSS", href: "/feed.xml" },
];
