import source from '../data/projects.json';

export interface EvidenceLink { label: string; url: string; path: string }
export interface Metric { id: string; value: string; label: string; scope: string; evidence_url: string; kind: string }
export interface Project {
  id: string; review_order: number; title: string; short_title: string; repository_url: string;
  role: string; summary: string; methods: string[]; primary_contributions: string[];
  brief_path: string; availability: string; limitation: string; metrics: Metric[]; evidence_links: EvidenceLink[];
  links: { code: string; implementation: string; evidence: string; brief: string };
  visual: { path: string; alt: string; caption: string; source_url: string; rights: string };
}
export interface CapabilityGroup { id: string; title: string; areas: string[]; summary: string; projects: string[]; evidence_url: string }
export interface Portfolio {
  profile: { name: string; headline: string; status: string; topics: string; question: string;
    lead: string; introduction: string; github: string; linkedin: string; website: string; research_directions: string };
  projects: Project[]; capability_groups: CapabilityGroup[];
}

// The assignment checks the JSON's inferred structure instead of hiding errors
// behind an assertion. Project copy and measurements are maintained in JSON.
export const portfolio: Portfolio = source;
export const portfolioRepository = 'https://github.com/ezedeem223/mohamad-sabbagh-ai-research-portfolio';
export const documentUrl = (path: string) => `${portfolioRepository}/blob/main/${path}`;
export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;
