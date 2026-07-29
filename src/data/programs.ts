import type { ContentStatus } from './types';

export interface Program {
  id: string;
  title: { id: string; en: string };
  level: { id: string; en: string };
  description: { id: string; en: string };
  subjects: { id: string[]; en: string[] };
  colorClass: string;
  featured?: boolean;
  status: ContentStatus;
}

export const programs: Program[] = [
  {
    id: 'elementary-foundations',
    title: { id: 'Fondasi Sekolah Dasar', en: 'Elementary Foundations' },
    level: { id: 'Kelas 1-6 SD', en: 'Grades 1-6' },
    description: {
      id: 'Membangun dasar membaca, berhitung, dan rasa ingin tahu lewat kurikulum internasional yang disesuaikan dengan ritme setiap anak.',
      en: 'Building strong reading, numeracy, and curiosity foundations through an international curriculum paced to each child.',
    },
    subjects: {
      id: ['Matematika', 'Membaca & Menulis', 'Sains'],
      en: ['Mathematics', 'Reading & Writing', 'Science'],
    },
    colorClass: 'mascot-green',
    featured: true,
    status: 'draft',
  },
  {
    id: 'middle-school-growth',
    title: { id: 'Pertumbuhan SMP', en: 'Middle School Growth' },
    level: { id: 'Kelas 7-9 SMP', en: 'Grades 7-9' },
    description: {
      id: 'Pendampingan pribadi yang menjaga rasa percaya diri anak saat materi menjadi lebih menantang.',
      en: 'Personal guidance that keeps confidence high as coursework gets more demanding.',
    },
    subjects: { id: ['Matematika', 'Bahasa Inggris', 'Sains'], en: ['Mathematics', 'English', 'Science'] },
    colorClass: 'mascot-blue',
    status: 'draft',
  },
  {
    id: 'subject-focused-support',
    title: { id: 'Pendampingan Fokus Mapel', en: 'Subject-Focused Support' },
    level: { id: 'SD & SMP', en: 'Elementary & Middle School' },
    description: {
      id: 'Sesi terarah untuk satu mata pelajaran yang butuh perhatian ekstra.',
      en: 'Targeted sessions for one subject that needs extra attention.',
    },
    subjects: { id: ['Sesuai kebutuhan'], en: ['Tailored to need'] },
    colorClass: 'mascot-coral',
    status: 'draft',
  },
  {
    id: 'all-rounder-enrichment',
    title: { id: 'Pengayaan Menyeluruh', en: 'All-Rounder Enrichment' },
    level: { id: 'SD & SMP', en: 'Elementary & Middle School' },
    description: {
      id: 'Program lengkap untuk anak yang ingin terus melangkah lebih jauh di semua mata pelajaran.',
      en: 'A well-rounded program for learners who want to keep getting ahead across every subject.',
    },
    subjects: { id: ['Semua mata pelajaran'], en: ['All core subjects'] },
    colorClass: 'mascot-yellow',
    status: 'draft',
  },
];
