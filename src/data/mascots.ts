export type MascotId = 'booky' | 'penny' | 'notey' | 'quizzy' | 'lampy' | 'schoolee';

export interface Mascot {
  id: MascotId;
  name: string;
  object: { id: string; en: string };
  colorClass: string;
  colorHex: string;
  icon: 'BookOpen' | 'PenTool' | 'NotebookPen' | 'HelpCircle' | 'Lightbulb' | 'Backpack';
  role: { id: string; en: string };
  motion: string;
}

export const mascots: Mascot[] = [
  {
    id: 'booky',
    name: 'Prof. Booky',
    object: { id: 'Si Buku Pintar', en: 'The Knowledgeable Book' },
    colorClass: 'mascot-green',
    colorHex: '#4F9D6E',
    icon: 'BookOpen',
    role: {
      id: 'Memandu pemahaman besar dan pengetahuan mendalam.',
      en: 'Guides knowledge and big-picture understanding.',
    },
    motion: 'page-flutter',
  },
  {
    id: 'penny',
    name: 'Penny',
    object: { id: 'Si Pena Cerdas', en: 'The Smart Pen' },
    colorClass: 'mascot-blue',
    colorHex: '#7C93E0',
    icon: 'PenTool',
    role: {
      id: 'Mendorong menulis, berekspresi, dan latihan aktif.',
      en: 'Encourages writing, expression, and active practice.',
    },
    motion: 'write-stroke',
  },
  {
    id: 'notey',
    name: 'Notey',
    object: { id: 'Si Buku Catatan', en: 'The Note-Taking Notebook' },
    colorClass: 'mascot-coral',
    colorHex: '#F0788A',
    icon: 'NotebookPen',
    role: {
      id: 'Mendukung organisasi, refleksi, dan kebiasaan belajar.',
      en: 'Supports organization, reflection, and learning habits.',
    },
    motion: 'tab-shuffle',
  },
  {
    id: 'quizzy',
    name: 'Quizzy',
    object: { id: 'Si Kotak Tanya', en: 'The Question Box' },
    colorClass: 'mascot-yellow',
    colorHex: '#F4C244',
    icon: 'HelpCircle',
    role: {
      id: 'Mengubah latihan dan pertanyaan jadi tantangan seru.',
      en: 'Turns practice and questions into friendly challenges.',
    },
    motion: 'bounce',
  },
  {
    id: 'lampy',
    name: 'Lampy',
    object: { id: 'Si Lampu Belajar', en: 'The Study Lamp' },
    colorClass: 'mascot-orange',
    colorHex: '#E8834A',
    icon: 'Lightbulb',
    role: {
      id: 'Mewakili ide, rasa ingin tahu, dan momen menemukan.',
      en: 'Represents ideas, curiosity, and moments of discovery.',
    },
    motion: 'glow-tilt',
  },
  {
    id: 'schoolee',
    name: 'Schoolee',
    object: { id: 'Si Tas Sekolah', en: 'The School Bag' },
    colorClass: 'mascot-lavender',
    colorHex: '#9B8AC4',
    icon: 'Backpack',
    role: {
      id: 'Membawa progres, rutinitas, dan belajar sehari-hari.',
      en: 'Carries progress, routines, and everyday learning.',
    },
    motion: 'zip-wiggle',
  },
];
