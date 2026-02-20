import caseStudiesData from "@/content/case-studies.json";
import profileData from "@/content/profile.json";
import projectsData from "@/content/projects.json";
import writingPostsData from "@/content/writing-posts.json";
import writingsData from "@/content/writings.json";
import type {
  CaseStudy,
  Profile,
  ProjectSummary,
  Writing,
  WritingSummary,
} from "@/types/content";

export function getProfile(): Profile {
  return profileData as Profile;
}

export function getProjects(): ProjectSummary[] {
  return projectsData as ProjectSummary[];
}

export function getWritings(): WritingSummary[] {
  return writingsData as WritingSummary[];
}

export function getCaseStudies(): CaseStudy[] {
  return caseStudiesData as CaseStudy[];
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((item) => item.slug === slug);
}

export function getWritingPosts(): Writing[] {
  return writingPostsData as Writing[];
}

export function getWritingBySlug(slug: string): Writing | undefined {
  return getWritingPosts().find((item) => item.slug === slug);
}
