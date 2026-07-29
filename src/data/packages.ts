import type { ContentStatus } from './types';

export interface PackageTier {
  id: string;
  name: { id: string; en: string };
  learner: { id: string; en: string };
  cadence: { id: string; en: string };
  features: { id: string[]; en: string[] };
  price?: string;
  recommended?: boolean;
  status: ContentStatus;
}

/** No verified package names, inclusions, or prices were supplied. Draft structure only. */
export const packages: PackageTier[] = [
  {
    id: 'starter',
    name: { id: 'Starter', en: 'Starter' },
    learner: { id: 'Baru memulai', en: 'Just getting started' },
    cadence: { id: '4 sesi / bulan', en: '4 sessions / month' },
    features: {
      id: ['Kurikulum internasional', 'Laporan progres', 'Tutor tetap'],
      en: ['International curriculum', 'Progress reporting', 'Dedicated tutor'],
    },
    status: 'draft',
  },
  {
    id: 'standard',
    name: { id: 'Standard', en: 'Standard' },
    learner: { id: 'Belajar rutin', en: 'Consistent learning rhythm' },
    cadence: { id: '8 sesi / bulan', en: '8 sessions / month' },
    features: {
      id: ['Semua fitur Starter', 'Sesi tinjauan orang tua', 'Rencana belajar personal'],
      en: ['Everything in Starter', 'Parent check-in sessions', 'Personalized learning plan'],
    },
    recommended: true,
    status: 'draft',
  },
  {
    id: 'premium',
    name: { id: 'Premium', en: 'Premium' },
    learner: { id: 'Percepatan penuh', en: 'Full acceleration' },
    cadence: { id: '12 sesi / bulan', en: '12 sessions / month' },
    features: {
      id: ['Semua fitur Standard', 'Persiapan ujian', 'Prioritas penjadwalan'],
      en: ['Everything in Standard', 'Assessment preparation', 'Priority scheduling'],
    },
    status: 'draft',
  },
];
