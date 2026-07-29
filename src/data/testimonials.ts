import type { ContentStatus } from './types';

export interface Testimonial {
  id: string;
  quote: { id: string; en: string };
  name: string;
  status: ContentStatus;
}

/** No verified testimonials exist yet. Keep this empty until the client supplies real quotes. */
export const testimonials: Testimonial[] = [];

export const testimonialsStatus: ContentStatus = 'missing';
