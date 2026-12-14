export interface WeddingEventItem {
  id: 'akad' | 'resepsi';
  indexLabel: string;
  title: string;
  subtitle: string;
  dayName: string;
  dateDisplay: string;
  isoStart: string;
  isoEnd: string;
  timeDisplay: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  dressCode: string;
  image: string;
  imageAlt: string;
}

export type GalleryCategory = 'mempelai' | 'cerita' | 'lokasi';
export type GallerySilhouette =
  | 'arch'
  | 'leaf-right'
  | 'oval'
  | 'leaf-left'
  | 'dome'
  | 'soft';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
  category: GalleryCategory;
  silhouette: GallerySilhouette;
  aspect: 'portrait' | 'landscape' | 'wide';
}

export interface BankAccountInfo {
  id: string;
  bankName: string;
  bankShort: string;
  accountNumber: string;
  accountNumberClean: string;
  accountHolder: string;
  branch: string;
  qrisPayload: string;
  qrisLabel: string;
}

export interface StoryChapter {
  chapterNumber: string;
  year: string;
  location: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  frameShape: 'leaf' | 'arch' | 'capsule' | 'dome';
}

export const COUPLE_DATA = {
  bride: {
    firstName: 'Cici',
    fullName: 'Cici Prihartini',
    parentLine: 'Puteri dari Bapak Jumanto & Ibu Warsih',
    father: 'Bapak Jumanto',
    mother: 'Ibu Warsih',
    bio: 'Menemukan ketenangan dalam percakapan sederhana, kopi pagi, dan rencana masa depan yang dibangun dengan sabar.',
    portrait: '/src/assets/images/bride_portrait_anna_1796982994286.jpg',
    portraitAlt: 'Potret pengantin wanita Cici Prihartini dalam busana kebaya modern putih gading',
  },
  groom: {
    firstName: 'Nazi',
    fullName: 'Nazi Rinaldi',
    parentLine: 'Putera dari Bapak Nawawi & Ibu Nurhayati',
    father: 'Bapak Nawawi',
    mother: 'Ibu Nurhayati',
    bio: 'Percaya bahwa rumah terbaik bukanlah sebuah tempat, melainkan seseorang yang memilih berjalan berdampingan setiap hari.',
    portrait: '/src/assets/images/groom_portrait_eko_1796983044039.jpg',
    portraitAlt: 'Potret pengantin pria Nazi Rinaldi mengenakan setelan jas arang klasik',
  },
  heroImage: '/src/assets/images/hero_couple_editorial_1796983010722.jpg',
  heroImageAlt: 'Potret editorial Cici Prihartini dan Nazi Rinaldi di aula arsitektur travertine',
  targetDateIso: '2027-05-29T08:00:00+07:00',
  quote: {
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum: 21',
  },
};

export const WEDDING_EVENTS: WeddingEventItem[] = [
  {
    id: 'akad',
    indexLabel: '01',
    title: 'Akad Nikah',
    subtitle: 'Ijab Qabul & Doa Bersama',
    dayName: 'Sabtu',
    dateDisplay: '29 Mei 2027',
    isoStart: '20270529T010000Z', // 08:00 WIB
    isoEnd: '20270529T033000Z',   // 10:30 WIB
    timeDisplay: '08.00 – 10.30 WIB',
    venueName: 'Kediaman Mempelai Wanita',
    venueAddress: 'Poris Plawad Tangerang',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Poris+Plawad+Tangerang',
    dressCode: 'Ivory, Putih Gading, atau Nuansa Netral',
    image: '/src/assets/images/venue_akad_masjid_1796982995975.jpg',
    imageAlt: 'Suasana dekorasi bunga putih untuk prosesi akad nikah di Poris Plawad Tangerang',
  },
  {
    id: 'resepsi',
    indexLabel: '02',
    title: 'Resepsi Pernikahan',
    subtitle: 'Perjamuan & Silaturahmi Keluarga',
    dayName: 'Sabtu',
    dateDisplay: '29 Mei 2027',
    isoStart: '20270529T040000Z', // 11:00 WIB
    isoEnd: '20270529T080000Z',   // 15:00 WIB
    timeDisplay: '11.00 – 15.00 WIB',
    venueName: 'Kediaman Mempelai Wanita',
    venueAddress: 'Poris Plawad Tangerang',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Poris+Plawad+Tangerang',
    dressCode: 'Modern Formal — Sage, Charcoal, atau Champagne',
    image: '/src/assets/images/venue_resepsi_ballroom_1796983002780.jpg',
    imageAlt: 'Interior aula resepsi modern elegan dengan bunga anggrek putih dan pencahayaan hangat',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    chapterNumber: '01',
    year: '2022',
    location: 'Tangerang',
    title: 'Pertemuan Pertama di Tangerang',
    summary:
      'Berawal dari obrolan singkat di sebuah acara komunitas desain dan fotografi, percakapan yang semula formal perlahan berubah menjadi cerita panjang yang tak pernah kehabisan topik.',
    image: '/src/assets/images/story_first_meet_1796992063610.jpg',
    imageAlt: 'Cici dan Nazi berbincang hangat dengan secangkir kopi dan kamera film pada pertemuan pertama di Tangerang',
    frameShape: 'leaf',
  },
  {
    chapterNumber: '02',
    year: '2024',
    location: 'Perjalanan Bersama',
    title: 'Belajar Bertumbuh Bersama',
    summary:
      'Melewati berbagai musim kesibukan, perjalanan lintas kota, dan diskusi keluarga yang hangat, kami menyadari bahwa keselarasan nilai hidup adalah fondasi paling berharga.',
    image: '/src/assets/images/story_growing_together_1796992069693.jpg',
    imageAlt: 'Cici dan Nazi berjalan bergandengan tangan di jalan setapak taman tropis saat senja keemasan',
    frameShape: 'arch',
  },
  {
    chapterNumber: '03',
    year: '2026',
    location: 'Kediaman Keluarga',
    title: 'Lamaran & Restu Kedua Keluarga',
    summary:
      'Di hadapan Bapak Jumanto & Ibu Warsih serta Bapak Nawawi & Ibu Nurhayati, niat baik kami disatukan dengan doa dan restu hangat dari keluarga besar.',
    image: '/src/assets/images/story_engagement_day_1796992068293.jpg',
    imageAlt: 'Momen lamaran hangat Cici dan Nazi dalam busana kebaya dan batik senada bernuansa sage dan gading',
    frameShape: 'capsule',
  },
  {
    chapterNumber: '04',
    year: '2027',
    location: 'Poris Plawad Tangerang',
    title: 'Menyatukan Langkah dalam Janji Suci',
    summary:
      'Memilih 29 Mei 2027 untuk mengikat akad suci sekaligus merayakan resepsi bersama orang-orang tersayang di Kediaman Mempelai Wanita - Poris Plawad Tangerang.',
    image: '/src/assets/images/story_sacred_promise_1796992069867.jpg',
    imageAlt: 'Cici dan Nazi saling menatap penuh kasih di bawah lengkungan batu travertine menuju hari akad nikah',
    frameShape: 'dome',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'editorial-main',
    src: '/src/assets/images/hero_couple_editorial_1796983010722.jpg',
    alt: 'Cici Prihartini dan Nazi Rinaldi berdiri berdampingan di koridor batu travertine',
    caption: 'Quiet Elegance — Sesi Editorial Utama',
    location: 'Tangerang · 35mm Film',
    category: 'mempelai',
    silhouette: 'arch',
    aspect: 'portrait',
  },
  {
    id: 'story-promise',
    src: '/src/assets/images/story_sacred_promise_1796992069867.jpg',
    alt: 'Cici dan Nazi berdiri bergandengan tangan di bawah gerbang batu saat senja',
    caption: 'Janji Suci di Penghujung Tahun',
    location: 'Golden Twilight · 35mm Film',
    category: 'cerita',
    silhouette: 'leaf-right',
    aspect: 'landscape',
  },
  {
    id: 'anna-detail',
    src: '/src/assets/images/bride_portrait_anna_1796982994286.jpg',
    alt: 'Cici Prihartini memegang buket bunga calla lily putih di dekat jendela',
    caption: 'Cici Prihartini — Modern Ivory Kebaya',
    location: 'Potret Mempelai Wanita',
    category: 'mempelai',
    silhouette: 'oval',
    aspect: 'portrait',
  },
  {
    id: 'eko-detail',
    src: '/src/assets/images/groom_portrait_eko_1796983044039.jpg',
    alt: 'Nazi Rinaldi dalam balutan jas arang dan korsase anggrek putih',
    caption: 'Nazi Rinaldi — Bespoke Charcoal Suit',
    location: 'Potret Mempelai Pria',
    category: 'mempelai',
    silhouette: 'oval',
    aspect: 'portrait',
  },
  {
    id: 'courtyard-walk',
    src: '/src/assets/images/gallery_couple_walk_1796983015876.jpg',
    alt: 'Cici dan Nazi berjalan bergandengan tangan di halaman berarsitektur modern',
    caption: 'Golden Hour Walk',
    location: 'Courtyard Botanical · 35mm Film',
    category: 'mempelai',
    silhouette: 'leaf-left',
    aspect: 'landscape',
  },
  {
    id: 'story-lamaran',
    src: '/src/assets/images/story_engagement_day_1796992068293.jpg',
    alt: 'Prosesi lamaran hangat Cici dan Nazi bersama keluarga besar',
    caption: 'Hari Lamaran & Restu Keluarga',
    location: 'Tangerang · 2026',
    category: 'cerita',
    silhouette: 'dome',
    aspect: 'landscape',
  },
  {
    id: 'story-meet',
    src: '/src/assets/images/story_first_meet_1796992063610.jpg',
    alt: 'Pertemuan pertama Cici dan Nazi di ruang kopi dan galeri seni Tangerang',
    caption: 'Awal Cerita & Secangkir Kopi',
    location: 'Tangerang · 2022',
    category: 'cerita',
    silhouette: 'leaf-right',
    aspect: 'landscape',
  },
  {
    id: 'story-grow',
    src: '/src/assets/images/story_growing_together_1796992069693.jpg',
    alt: 'Cici dan Nazi menyusuri taman rindang di sore hari',
    caption: 'Langkah Seiring Waktu',
    location: 'Perjalanan Bersama · 2024',
    category: 'cerita',
    silhouette: 'soft',
    aspect: 'landscape',
  },
  {
    id: 'akad-venue',
    src: '/src/assets/images/venue_akad_masjid_1796982995975.jpg',
    alt: 'Dekorasi akad nikah di Kediaman Mempelai Wanita - Poris Plawad Tangerang',
    caption: 'Kediaman Mempelai Wanita — 29 Mei 2027',
    location: 'Lokasi Akad · Poris Plawad Tangerang',
    category: 'lokasi',
    silhouette: 'arch',
    aspect: 'wide',
  },
  {
    id: 'resepsi-venue',
    src: '/src/assets/images/venue_resepsi_ballroom_1796983002780.jpg',
    alt: 'Ruang resepsi pernikahan di Poris Plawad Tangerang dengan tata cahaya modern',
    caption: 'Poris Plawad Tangerang — 29 Mei 2027',
    location: 'Lokasi Resepsi · Poris Plawad Tangerang',
    category: 'lokasi',
    silhouette: 'leaf-left',
    aspect: 'wide',
  },
];

export const BANK_ACCOUNTS: BankAccountInfo[] = [
  {
    id: 'bca-anna',
    bankName: 'Bank Central Asia (BCA)',
    bankShort: 'BCA',
    accountNumber: '5480 2918 47',
    accountNumberClean: '5480291847',
    accountHolder: 'Cici Prihartini',
    branch: 'KCP Tangerang',
    qrisLabel: 'QRIS Transfer · Cici Prihartini (BCA)',
    qrisPayload: '00020101021126570011ID.CO.BCA.WWW011893600014005480291847020954802918470303UMI5204599953033605802ID5915CICI PRIHARTINI6009TANGERANG6105151416304A1B2',
  },
  {
    id: 'mandiri-eko',
    bankName: 'Bank Mandiri',
    bankShort: 'MANDIRI',
    accountNumber: '1240 0098 7654 3',
    accountNumberClean: '1240009876543',
    accountHolder: 'Nazi Rinaldi',
    branch: 'KC Tangerang',
    qrisLabel: 'QRIS Transfer · Nazi Rinaldi (Mandiri)',
    qrisPayload: '00020101021126590014ID.CO.MANDIRI.WWW0118936000081240009876543021312400098765430303UMI5204599953033605802ID5912NAZI RINALDI6009TANGERANG6105151416304C3D4',
  },
];

export function buildGoogleCalendarUrl(event: WeddingEventItem): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — Cici Prihartini & Nazi Rinaldi`,
    dates: `${event.isoStart}/${event.isoEnd}`,
    details: `Undangan ${event.title} Cici Prihartini (Puteri Bpk. Jumanto & Ibu Warsih) & Nazi Rinaldi (Putera Bpk. Nawawi & Ibu Nurhayati). Dress code: ${event.dressCode}.`,
    location: `${event.venueName}, ${event.venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const PUBLIC_WEDDING_URL = 'https://cici-nazi-wedding.vercel.app';

export function buildPersonalizedInviteUrl(baseUrl: string, guestName: string): string {
  const cleanBase = (baseUrl.trim() || PUBLIC_WEDDING_URL).replace(/\/+$/, '');
  const trimmed = guestName.trim();
  if (!trimmed) return cleanBase;
  const sep = cleanBase.includes('?') ? '&' : '?';
  return `${cleanBase}${sep}to=${encodeURIComponent(trimmed)}`;
}

export function buildWhatsAppInvitationMessage(guestName: string, shareUrl: string): string {
  const addressee = guestName.trim() || 'Bapak/Ibu/Saudara/i';
  return [
    `Kepada Yth.`,
    `*${addressee}*`,
    ``,
    `Assalamu'alaikum Warahmatullahi Wabarakatuh.`,
    `Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada acara pernikahan kami:`,
    ``,
    `*Cici Prihartini*`,
    `Puteri dari Bpk. Jumanto & Ibu Warsih`,
    `&`,
    `*Nazi Rinaldi*`,
    `Putera dari Bpk. Nawawi & Ibu Nurhayati`,
    ``,
    `• *Akad Nikah*: Sabtu, 29 Mei 2027 (08.00 – 10.30 WIB)`,
    `  Kediaman Mempelai Wanita - Poris Plawad Tangerang`,
    `• *Resepsi*: Sabtu, 29 Mei 2027 (11.00 – 15.00 WIB)`,
    `  Kediaman Mempelai Wanita - Poris Plawad Tangerang`,
    ``,
    `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara melalui pesan ini.`,
    `Buka undangan digital khusus untuk Anda melalui tautan berikut:`,
    `${shareUrl}`,
    ``,
    `Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.`,
    ``,
    `Wassalamu'alaikum Warahmatullahi Wabarakatuh.`,
    `Kami yang berbahagia,`,
    `*Cici & Nazi*`,
  ].join('\n');
}
