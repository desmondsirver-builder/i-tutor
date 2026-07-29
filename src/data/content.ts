import type { Locale } from './types';

export interface LocaleContent {
  nav: {
    about: string;
    approach: string;
    programs: string;
    crew: string;
    gallery: string;
    contact: string;
    cta: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollCue: string;
  };
  trust: {
    items: { title: string; body: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    proofTitle: string;
    proof: { text: string; confirmed: boolean }[];
  };
  pathfinder: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepLevelLabel: string;
    stepFocusLabel: string;
    levels: { id: string; label: string }[];
    focuses: { id: string; label: string; emphasis: string }[];
    resultTitle: string;
    resultEmphasis: string;
    resultSessionRhythm: string;
    resultNote: string;
    resultCta: string;
    disclaimer: string;
    whatsappUnavailable: string;
  };
  programs: { eyebrow: string; title: string; subtitle: string; discussCta: string };
  crew: { eyebrow: string; title: string; subtitle: string; prevLabel: string; nextLabel: string };
  gallery: { eyebrow: string; title: string; subtitle: string; closeLabel: string };
  team: { eyebrow: string; title: string; subtitle: string; pendingNote: string };
  testimonials: { eyebrow: string; title: string };
  pricing: { eyebrow: string; title: string; subtitle: string; contactForPricing: string; recommended: string };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formLabels: {
      name: string;
      level: string;
      interest: string;
      message: string;
      submit: string;
    };
    mapPending: string;
    whatsappPending: string;
  };
  footer: {
    tagline: string;
    legal: string;
    rights: string;
  };
}

export const content: Record<Locale, LocaleContent> = {
  en: {
    nav: {
      about: 'About',
      approach: 'Approach',
      programs: 'Programs',
      crew: 'Crew',
      gallery: 'Gallery',
      contact: 'Contact',
      cta: 'Chat on WhatsApp',
      skipToContent: 'Skip to content',
    },
    hero: {
      eyebrow: 'INTERNATIONAL LEARNING — PERSONAL GUIDANCE',
      headline: 'We make world-class learning feel like play.',
      body: 'Private international-curriculum tutoring for elementary and middle-school learners, shaped around each child’s pace, confidence, and curiosity.',
      ctaPrimary: 'Find Your Learning Path',
      ctaSecondary: 'Chat on WhatsApp',
      scrollCue: 'Scroll to explore',
    },
    trust: {
      items: [
        {
          title: 'Globally Trusted',
          body: 'International curriculum standards, delivered with local warmth.',
        },
        {
          title: 'Joyfully Rigorous',
          body: 'High standards taught through play, curiosity, and encouragement.',
        },
        {
          title: 'Personal, Not Generic',
          body: 'Every plan is built around one child, not a classroom average.',
        },
      ],
    },
    about: {
      eyebrow: 'ABOUT I-TUTOR',
      title: 'Private tutoring, built around one child at a time.',
      body: 'i-Tutor brings international-standard curriculum into private, one-on-one sessions for elementary and middle school students — built for families who want more than just help with homework.',
      proofTitle: 'Why families choose us',
      proof: [
        { text: 'International curriculum foundations', confirmed: true },
        { text: 'Personal, one-to-one guidance', confirmed: false },
        { text: 'Learning plans shaped around the child', confirmed: true },
        { text: 'Regular progress communication for parents', confirmed: false },
      ],
    },
    pathfinder: {
      eyebrow: 'SIGNATURE EXPERIENCE',
      title: 'Find your learning path',
      subtitle: 'Two quick choices. One clear next step — built around your child, not a classroom average.',
      stepLevelLabel: 'Choose a level',
      stepFocusLabel: 'Choose a focus',
      levels: [
        { id: 'elementary', label: 'Elementary School' },
        { id: 'middle', label: 'Middle School' },
      ],
      focuses: [
        {
          id: 'math',
          label: 'Mathematics',
          emphasis: 'Building number confidence and problem-solving through hands-on, visual practice.',
        },
        {
          id: 'english',
          label: 'English & Reading',
          emphasis: 'Growing comprehension, vocabulary, and a genuine love of reading and writing.',
        },
        {
          id: 'science',
          label: 'Science',
          emphasis: 'Turning curiosity into structured inquiry, with real experiments and explanations.',
        },
        {
          id: 'all-rounder',
          label: 'All-Rounder',
          emphasis: 'A balanced rhythm across every core subject, paced to your child.',
        },
      ],
      resultTitle: 'Your sample learning path',
      resultEmphasis: 'Suggested emphasis',
      resultSessionRhythm: 'Example session rhythm: two guided sessions per week, with a short parent check-in each month.',
      resultNote: 'This is a sample starting point, not a formal assessment — a real plan is shaped together with your tutor.',
      resultCta: 'Discuss This Path on WhatsApp',
      disclaimer: 'Sample path for illustration — not an academic diagnosis.',
      whatsappUnavailable: 'WhatsApp number pending client confirmation.',
    },
    programs: {
      eyebrow: 'CURRICULUM',
      title: 'Programs built around growth',
      subtitle: 'Draft tracks — exact subjects, grade bands, and scheduling are pending client confirmation.',
      discussCta: 'Discuss this program',
    },
    crew: {
      eyebrow: 'MEET THE CREW',
      title: 'Six characters, one learning journey',
      subtitle: 'Each member of the crew guides a different part of how your child learns.',
      prevLabel: 'Previous character',
      nextLabel: 'Next character',
    },
    gallery: {
      eyebrow: 'GALLERY',
      title: 'Moments from the classroom',
      subtitle: 'A glimpse into private sessions, materials, and the i-Tutor crew.',
      closeLabel: 'Close image',
    },
    team: {
      eyebrow: 'TEAM',
      title: 'Meet the tutors',
      subtitle: 'Profiles below are development placeholders until verified tutor details are confirmed.',
      pendingNote: 'Bio pending client confirmation.',
    },
    testimonials: {
      eyebrow: 'TESTIMONIALS',
      title: 'What families say',
    },
    pricing: {
      eyebrow: 'PACKAGES',
      title: 'Find a package that fits',
      subtitle: 'Draft structure — final pricing is pending client confirmation.',
      contactForPricing: 'Contact us for package details',
      recommended: 'Recommended',
    },
    contact: {
      eyebrow: 'CONTACT',
      title: 'Let’s talk about your child’s next step',
      subtitle: 'Tell us a little about your child and we’ll follow up on WhatsApp.',
      formLabels: {
        name: 'Parent name',
        level: 'Student level',
        interest: 'Area of interest',
        message: 'Message (optional)',
        submit: 'Send via WhatsApp',
      },
      mapPending: 'Location details coming soon.',
      whatsappPending: 'WhatsApp number pending client confirmation — this form cannot send yet.',
    },
    footer: {
      tagline: 'We make world-class learning feel like play.',
      legal: 'Privacy Policy',
      rights: 'All Rights Reserved',
    },
  },
  id: {
    nav: {
      about: 'Tentang',
      approach: 'Pendekatan',
      programs: 'Program',
      crew: 'Kru',
      gallery: 'Galeri',
      contact: 'Kontak',
      cta: 'Chat di WhatsApp',
      skipToContent: 'Lompat ke konten',
    },
    hero: {
      eyebrow: 'BELAJAR INTERNASIONAL — BIMBINGAN PERSONAL',
      headline: 'Belajar kelas dunia, terasa seperti bermain.',
      body: 'Bimbingan belajar privat dengan kurikulum internasional untuk siswa SD dan SMP, disesuaikan dengan ritme, kepercayaan diri, dan rasa ingin tahu setiap anak.',
      ctaPrimary: 'Temukan Jalur Belajarmu',
      ctaSecondary: 'Chat di WhatsApp',
      scrollCue: 'Gulir untuk jelajahi',
    },
    trust: {
      items: [
        {
          title: 'Terpercaya Secara Global',
          body: 'Standar kurikulum internasional, disampaikan dengan kehangatan lokal.',
        },
        {
          title: 'Serius Tapi Menyenangkan',
          body: 'Standar tinggi diajarkan lewat permainan, rasa ingin tahu, dan dorongan semangat.',
        },
        {
          title: 'Personal, Bukan Generik',
          body: 'Setiap rencana dibangun untuk satu anak, bukan rata-rata satu kelas.',
        },
      ],
    },
    about: {
      eyebrow: 'TENTANG I-TUTOR',
      title: 'Bimbingan privat, dibangun untuk satu anak pada satu waktu.',
      body: 'i-Tutor menghadirkan kurikulum berstandar internasional dalam sesi privat satu-lawan-satu untuk siswa SD dan SMP — dibuat untuk keluarga yang menginginkan lebih dari sekadar bantuan PR.',
      proofTitle: 'Mengapa keluarga memilih kami',
      proof: [
        { text: 'Fondasi kurikulum internasional', confirmed: true },
        { text: 'Bimbingan personal satu-lawan-satu', confirmed: false },
        { text: 'Rencana belajar sesuai kebutuhan anak', confirmed: true },
        { text: 'Komunikasi progres rutin untuk orang tua', confirmed: false },
      ],
    },
    pathfinder: {
      eyebrow: 'PENGALAMAN UTAMA',
      title: 'Temukan jalur belajarmu',
      subtitle: 'Dua pilihan singkat. Satu langkah selanjutnya yang jelas — dibangun untuk anak Anda, bukan rata-rata kelas.',
      stepLevelLabel: 'Pilih jenjang',
      stepFocusLabel: 'Pilih fokus',
      levels: [
        { id: 'elementary', label: 'Sekolah Dasar' },
        { id: 'middle', label: 'Sekolah Menengah Pertama' },
      ],
      focuses: [
        {
          id: 'math',
          label: 'Matematika',
          emphasis: 'Membangun kepercayaan diri berhitung dan pemecahan masalah lewat praktik visual langsung.',
        },
        {
          id: 'english',
          label: 'Bahasa Inggris & Membaca',
          emphasis: 'Mengembangkan pemahaman, kosakata, dan kecintaan membaca serta menulis.',
        },
        {
          id: 'science',
          label: 'Sains',
          emphasis: 'Mengubah rasa ingin tahu menjadi eksplorasi terstruktur lewat eksperimen dan penjelasan nyata.',
        },
        {
          id: 'all-rounder',
          label: 'Serba Bisa',
          emphasis: 'Ritme seimbang di semua mata pelajaran inti, sesuai kecepatan anak Anda.',
        },
      ],
      resultTitle: 'Contoh jalur belajarmu',
      resultEmphasis: 'Saran fokus',
      resultSessionRhythm: 'Contoh ritme sesi: dua sesi terbimbing per minggu, dengan sesi singkat untuk orang tua setiap bulan.',
      resultNote: 'Ini titik awal sebagai contoh, bukan asesmen formal — rencana sesungguhnya disusun bersama tutor Anda.',
      resultCta: 'Diskusikan Jalur Ini di WhatsApp',
      disclaimer: 'Contoh jalur untuk ilustrasi — bukan diagnosis akademik.',
      whatsappUnavailable: 'Nomor WhatsApp menunggu konfirmasi klien.',
    },
    programs: {
      eyebrow: 'KURIKULUM',
      title: 'Program yang dibangun untuk berkembang',
      subtitle: 'Rancangan awal — mata pelajaran, jenjang, dan jadwal pasti masih menunggu konfirmasi klien.',
      discussCta: 'Diskusikan program ini',
    },
    crew: {
      eyebrow: 'KENALAN DENGAN KRU',
      title: 'Enam karakter, satu perjalanan belajar',
      subtitle: 'Setiap anggota kru memandu bagian berbeda dari cara anak Anda belajar.',
      prevLabel: 'Karakter sebelumnya',
      nextLabel: 'Karakter berikutnya',
    },
    gallery: {
      eyebrow: 'GALERI',
      title: 'Momen dari ruang belajar',
      subtitle: 'Sekilas sesi privat, materi belajar, dan kru i-Tutor.',
      closeLabel: 'Tutup gambar',
    },
    team: {
      eyebrow: 'TIM',
      title: 'Kenalan dengan para tutor',
      subtitle: 'Profil di bawah ini adalah contoh sementara hingga data tutor terverifikasi tersedia.',
      pendingNote: 'Bio menunggu konfirmasi klien.',
    },
    testimonials: {
      eyebrow: 'TESTIMONI',
      title: 'Kata orang tua siswa',
    },
    pricing: {
      eyebrow: 'PAKET',
      title: 'Temukan paket yang sesuai',
      subtitle: 'Struktur awal — harga final masih menunggu konfirmasi klien.',
      contactForPricing: 'Hubungi kami untuk detail paket',
      recommended: 'Direkomendasikan',
    },
    contact: {
      eyebrow: 'KONTAK',
      title: 'Mari bicarakan langkah selanjutnya untuk anak Anda',
      subtitle: 'Ceritakan sedikit tentang anak Anda, kami akan menghubungi lewat WhatsApp.',
      formLabels: {
        name: 'Nama orang tua',
        level: 'Jenjang siswa',
        interest: 'Bidang yang diminati',
        message: 'Pesan (opsional)',
        submit: 'Kirim via WhatsApp',
      },
      mapPending: 'Detail lokasi segera hadir.',
      whatsappPending: 'Nomor WhatsApp menunggu konfirmasi klien — formulir ini belum dapat mengirim.',
    },
    footer: {
      tagline: 'Belajar kelas dunia, terasa seperti bermain.',
      legal: 'Kebijakan Privasi',
      rights: 'Seluruh Hak Cipta Dilindungi',
    },
  },
};
