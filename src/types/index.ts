// Global type definitions for CultureLens AI

export interface NavLink {
  readonly href: string;
  readonly label: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly ogImage: string;
  readonly links: {
    readonly github: string;
  };
}

export type FeatureType =
  | 'trip-planner'
  | 'cultural-dna'
  | 'heritage-story'
  | 'hidden-gems'
  | 'food-trail'
  | 'cultural-etiquette';
