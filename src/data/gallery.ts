export type GalleryAspect = 'square' | 'portrait' | 'landscape' | 'wide';

export interface GalleryItem {
  id: string;
  aspect: GalleryAspect;
  category: { id: string; en: string };
  caption: { id: string; en: string };
  colorClass: string;
  icon: 'BookOpen' | 'PenTool' | 'FlaskConical' | 'Users' | 'NotebookPen' | 'Lightbulb' | 'Backpack';
}

/**
 * No real classroom photography has been supplied yet.
 * These are clearly illustrative placeholders, not documentation of real sessions —
 * swap for approved photography before launch.
 */
export const gallery: GalleryItem[] = [
  {
    id: 'session-1',
    aspect: 'portrait',
    category: { id: 'Sesi Privat', en: 'Private Session' },
    caption: { id: 'Sesi bimbingan satu-lawan-satu', en: 'A one-on-one guided session' },
    colorClass: 'mascot-green',
    icon: 'BookOpen',
  },
  {
    id: 'materials-1',
    aspect: 'square',
    category: { id: 'Materi Belajar', en: 'Learning Materials' },
    caption: { id: 'Materi kurikulum internasional', en: 'International curriculum materials' },
    colorClass: 'mascot-yellow',
    icon: 'NotebookPen',
  },
  {
    id: 'session-2',
    aspect: 'landscape',
    category: { id: 'Sesi Privat', en: 'Private Session' },
    caption: { id: 'Latihan menulis dan berekspresi', en: 'Writing and expression practice' },
    colorClass: 'mascot-blue',
    icon: 'PenTool',
  },
  {
    id: 'science-1',
    aspect: 'square',
    category: { id: 'Sains', en: 'Science' },
    caption: { id: 'Eksplorasi sains yang menyenangkan', en: 'Hands-on science exploration' },
    colorClass: 'mascot-coral',
    icon: 'FlaskConical',
  },
  {
    id: 'crew-moment',
    aspect: 'wide',
    category: { id: 'Momen Kru', en: 'Crew Moment' },
    caption: { id: 'Kru i-Tutor menemani belajar', en: 'The i-Tutor crew, along for the lesson' },
    colorClass: 'mascot-lavender',
    icon: 'Backpack',
  },
  {
    id: 'parent-moment',
    aspect: 'portrait',
    category: { id: 'Bersama Orang Tua', en: 'Parent & Child' },
    caption: { id: 'Progres yang terlihat untuk orang tua', en: 'Progress parents can see' },
    colorClass: 'mascot-orange',
    icon: 'Users',
  },
  {
    id: 'discovery-1',
    aspect: 'square',
    category: { id: 'Momen Menemukan', en: 'Moment of Discovery' },
    caption: { id: 'Rasa ingin tahu yang terjaga', en: 'Curiosity kept alive' },
    colorClass: 'mascot-blue',
    icon: 'Lightbulb',
  },
];
