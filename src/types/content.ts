export type NavItem = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  location: string;
  summary: string;
  email: string;
  nav: NavItem[];
};

export type ProjectSummary = {
  slug: string;
  name: string;
  year: string;
  blurb: string;
  tags: string[];
};

export type WritingSummary = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
};

export type CaseStudySection =
  | {
      type: "intro";
      heading: string;
      body: string;
    }
  | {
      type: "stats";
      heading: string;
      items: { label: string; value: string }[];
    }
  | {
      type: "timeline";
      heading: string;
      steps: { title: string; detail: string }[];
    }
  | {
      type: "mermaid";
      heading: string;
      chart: string;
      caption?: string;
    }
  | {
      type: "media";
      heading: string;
      mediaType: "image" | "video";
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "reflection";
      heading: string;
      body: string;
    };

export type CaseStudy = {
  slug: string;
  title: string;
  role: string;
  timeline: string;
  heroSummary: string;
  sections: CaseStudySection[];
};

export type Writing = {
  slug: string;
  title: string;
  date: string;
  body: string[];
};
