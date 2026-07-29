import type { ContentStatus } from './types';

export interface TeamMember {
  id: string;
  name: string;
  subject: { id: string; en: string };
  bio: { id: string; en: string };
  status: ContentStatus;
}

/**
 * No real tutor names, photos, or credentials were supplied.
 * These are obvious development placeholders — do not launch with this data.
 */
export const team: TeamMember[] = [
  {
    id: 'placeholder-1',
    name: 'Tutor Name',
    subject: { id: 'Fokus Mapel', en: 'Subject Focus' },
    bio: { id: 'Bio menyusul.', en: 'Short bio pending.' },
    status: 'draft',
  },
  {
    id: 'placeholder-2',
    name: 'Tutor Name',
    subject: { id: 'Fokus Mapel', en: 'Subject Focus' },
    bio: { id: 'Bio menyusul.', en: 'Short bio pending.' },
    status: 'draft',
  },
  {
    id: 'placeholder-3',
    name: 'Tutor Name',
    subject: { id: 'Fokus Mapel', en: 'Subject Focus' },
    bio: { id: 'Bio menyusul.', en: 'Short bio pending.' },
    status: 'draft',
  },
];
