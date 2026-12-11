// Structured data (schema.org JSON-LD) that tells search engines and AI answers who Keegan is and what he offers.
// Every page describes Keegan and the website; service pages add their service, and pages with an FAQ add it.
import { site, socialProfiles, type Service } from "../site";

/** One schema.org object in a page's JSON-LD graph. */
export type StructuredDataNode = Record<string, unknown>;

/** A question and answer shown in a page's FAQ, and published as FAQ structured data. */
export interface FrequentQuestion {
  question: string;
  /** Trusted HTML from this repo; Google accepts simple tags such as links inside FAQ answers. */
  answerHtml: string;
}

const absoluteUrl = (path: string) => new URL(path, site.url).href;
// Fixed ids let a page's other nodes point back at Keegan instead of repeating him.
const personId = absoluteUrl("/#person");

export const personNode = (): StructuredDataNode => ({
  "@type": "Person",
  "@id": personId,
  name: site.author.name,
  url: absoluteUrl("/"),
  image: absoluteUrl(site.author.avatar),
  jobTitle: site.author.jobTitle,
  homeLocation: { "@type": "Place", name: site.author.location },
  knowsAbout: site.author.knowsAbout,
  // Profiles elsewhere let search engines connect this site to the same person; the RSS feed isn't a profile.
  sameAs: socialProfiles.map((profile) => profile.href).filter((href) => href.startsWith("https://")),
});

export const websiteNode = (): StructuredDataNode => ({
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: absoluteUrl("/"),
  name: site.title,
  author: { "@id": personId },
});

// Service rather than ProfessionalService: the latter is a local-business type that expects a street address
// and opening hours, which a remote consultant doesn't have.
export const serviceNode = (service: Service): StructuredDataNode => ({
  "@type": "Service",
  "@id": absoluteUrl(`${service.href}#service`),
  name: service.title,
  description: service.summary,
  url: absoluteUrl(service.href),
  provider: { "@id": personId },
});

export const faqPageNode = (pagePath: string, questions: FrequentQuestion[]): StructuredDataNode => ({
  "@type": "FAQPage",
  "@id": absoluteUrl(`${pagePath}#faq`),
  mainEntity: questions.map(({ question, answerHtml }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answerHtml },
  })),
});

/** The page's graph as script-safe JSON: "<" is escaped so answer HTML can't close the script tag early. */
export const serializeStructuredData = (nodes: StructuredDataNode[]) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
