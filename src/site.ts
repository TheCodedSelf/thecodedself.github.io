// Site-wide identity, navigation and analytics settings shared by every page and feed.

export const site = {
  title: "The Coded Self",
  url: "https://www.thecodedself.com",
  description:
    "A software developer that strives to write clean software that enables businesses to solve problems. Keegan specializes in all things Apple, especially iOS. He loves experimenting with different tech and different ways of thinking.",
  author: {
    name: "Keegan Rush",
    avatar: "/assets/images/Keegan Rush Software Developer.png",
    location: "Poznań, Poland",
  },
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
  { title: "Work With Me", href: "/work-with-me/" },
  { title: "About", href: "/about/" },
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
