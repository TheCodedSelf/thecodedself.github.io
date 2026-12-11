// Site-wide identity, navigation and analytics settings shared by every page and feed.

export const site = {
  // The website's name, shown in the header and page titles. Keegan's own name is the home page's title.
  title: "The Coded Self",
  // The blog's original name, kept for the writing archive and its RSS feed so subscribers see no change.
  blogTitle: "The Coded Self",
  url: "https://www.thecodedself.com",
  description:
    "Keegan Rush helps mobile teams make iOS, Android and other app releases easier to run, easier to see and easier to hand over. Fractional release management and hands-on consulting, based in the EU.",
  author: {
    name: "Keegan Rush",
    // Speaking at Android Makers by droidcon (photo: Soriya Thach), cropped to head and shoulders.
    avatar: "/assets/images/keegan-rush.jpg",
    location: "Poznań, Poland",
    // How search engines and AI answers should describe Keegan (structured data on every page).
    jobTitle: "Fractional mobile release manager",
    knowsAbout: [
      "Mobile release management",
      "iOS app distribution",
      "Android app releases",
      "App Store review",
      "Google Play releases",
      "Mobile CI/CD",
    ],
  },
  // Link preview image for every page: Keegan speaking at Android Makers by droidcon (photo: Soriya Thach),
  // cropped to the 1200×630 size LinkedIn, Slack and X show large.
  socialImage: {
    src: "/assets/images/keegan-rush-social.jpg",
    width: 1200,
    height: 630,
    alt: "Keegan Rush speaking at Android Makers by droidcon",
  },
  // Candidate consulting address for the draft; the final public address is still the owner's decision.
  contactEmail: "thecodedself@gmail.com",
  // GA4 measurement ID ("G-…"). Analytics stays off while this is empty.
  googleAnalyticsId: "G-LFH9L26K6K",
  postsPerPage: 5,
  wordsPerMinute: 170,
} as const;

/** A link in the header navigation. */
export interface NavigationLink {
  title: string;
  href: string;
}

// Services come first in the header, under "Work with me" (see SiteHeader); these are the plain links after it.
export const navigation: NavigationLink[] = [
  { title: "Writing", href: "/blog/" },
  { title: "Portfolio", href: "/portfolio/" },
  { title: "Experience", href: "/experience/" },
];

/** Something Keegan can be hired for, with its own page and a one-line summary for lists of services. */
export interface Service {
  title: string;
  href: string;
  summary: string;
  /** Full browser-tab and search-result title, when the default "<title> - The Coded Self" says too little. */
  documentTitle?: string;
  /** Subject line for an email enquiry about this service, so it arrives already labelled. */
  enquirySubject: string;
}

/** The main offer, which the home page leads with. */
export const leadService: Service = {
  title: "Mobile release management",
  href: "/mobile-releases/",
  documentTitle: "Mobile release management for iOS & Android – Keegan Rush",
  summary: "Make iOS, Android and other app releases easier to run, easier to see and easier to hand over.",
  enquirySubject: "Release audit",
};

/** Secondary offers, each with a smaller page of its own. */
export const otherServices: Service[] = [
  {
    title: "Get an app ready to ship",
    href: "/ready-to-ship/",
    summary: "Take a working build, prototype or agent-written app through signing, store readiness, submission and review.",
    enquirySubject: "Getting an app ready to ship",
  },
  {
    title: "Rescue or modernize an Apple app",
    href: "/apple-app-rescue/",
    summary: "Untangle an older iPhone, iPad or Mac app, with hands-on help or as a tech lead.",
    enquirySubject: "Apple app rescue",
  },
  {
    title: "Something else irritating you?",
    href: "/software-projects/",
    summary: "A repetitive job, tools that don't talk to each other, or something that could be smarter. Tell me what's slowing you down.",
    enquirySubject: "Tech project",
  },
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
