import type {
  AccountabilityRecord,
  AnnualPlan,
  Project,
  ReadingPlan,
  SiteSettings,
  StudyResource,
} from '../types/cms';

// Hard safety flag: bank account numbers must NEVER appear anywhere in code, DOM, or CMS defaults
export const DONATION_DETAILS_ENABLED = false;

export const WHATSAPP_COMMUNITY_URL =
  'https://chat.whatsapp.com/CIYYS4sP8Vx5mN7NEnUzlp';

export const OFFICIAL_LOGO_PATH =
  '/assets/aistudio/file_0000000017dc82108b90d46629e83bba_04d33314.jpg';

export type StudyPosterSeries =
  | 'Romans'
  | 'James'
  | 'Galatians'
  | '2 John'
  | 'Mark'
  | 'Philippians'
  | 'Colossians'
  | 'Hebrews'
  | 'Acts'
  | '1 Corinthians';

export interface UploadedPosterItem {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  series: StudyPosterSeries;
  imageUrl: string;
  alt: string;
}

export const CAMPAIGN_POSTERS: UploadedPosterItem[] = [
  {
    id: 'romans-16-days',
    title: '16 Days Adventure into The Book of Romans',
    subtitle: "A Time Travel Into The Word Series · Theme: God's Gift of Righteousness Through Jesus.",
    dateLabel: '29 Jan – 13 Feb 2026',
    series: 'Romans',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0027_f06e96aa.jpg',
    alt: 'Trinity and I 16 Days Adventure into the Book of Romans launch flyer, 29 January to 13 February 2026',
  },
  {
    id: 'james-faith-in-action',
    title: 'The Book of James — Theme: Faith in Action',
    subtitle: 'Five days walking through practical wisdom, endurance under trial, and active obedience.',
    dateLabel: '26 Feb – 2 Mar 2026 · 10:00 p.m.',
    series: 'James',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0042_f98ec00a.jpg',
    alt: 'Trinity and I Bible Study The Book of James Faith in Action flyer, 26 February to 2 March 2026',
  },
  {
    id: 'galatians-ch1',
    title: 'The Book of Galatians — Chapter One',
    subtitle: 'Living as servants of Christ rather than seeking applause from people (Galatians 1:10).',
    dateLabel: '6 – 14 Mar 2026 · 10:00 p.m.',
    series: 'Galatians',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0043_a99425c8.jpg',
    alt: 'Trinity and I The Book of Galatians Chapter One poster quoting Galatians 1:10 on 6 March at 10:00pm',
  },
  {
    id: 'two-john',
    title: '2 John — Grace, Mercy & Peace in Truth and Love',
    subtitle: 'Completing the one-chapter letter anchored in 2 John 1:3 (KJV).',
    dateLabel: 'Sunday, 15 Mar 2026 · 10:00 p.m.',
    series: '2 John',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0048_a412945a.jpg',
    alt: 'Trinity and I 2 John Bible Study poster quoting 2 John 1:3 KJV on Sunday 15 March at 10:00pm',
  },
  {
    id: 'mark-final-chapter',
    title: 'Mark — The Final Chapter (Mark 16:1–13)',
    subtitle: 'Standing at the empty tomb and answering the risen Christ’s call to go into all the world.',
    dateLabel: '3 April 2026 · 10:00 p.m.',
    series: 'Mark',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0054_c52c03cd.jpg',
    alt: 'Trinity and I Bible Study Club Mark The Final Chapter poster for 3 April 2026 at 10:00pm',
  },
  {
    id: 'philippians-ch1',
    title: 'Philippians — The Mystery Revealed',
    subtitle: 'Four chapters celebrating joyful thanksgiving, unity in humility, and pressing toward Christ.',
    dateLabel: '7 – 13 April 2026 · 10:00 p.m.',
    series: 'Philippians',
    imageUrl: '/assets/aistudio/IMG-20260630-WA0038_96dfb049.jpg',
    alt: 'Trinity and I Bible Study Club poster for Philippians Chapter One — The Mystery Revealed, 7 April 2026 at 10:00pm',
  },
  {
    id: 'colossians-summary-apr18',
    title: "Paul's Letter to the Colossians — After Book Summary",
    subtitle: 'Three-day reflection celebrating Christ preeminent over all creation and life hidden with God.',
    dateLabel: '18 – 20 April 2026 · 10:00 p.m. WAT',
    series: 'Colossians',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0026_07887a58.jpg',
    alt: 'Pauls Letter to the Colossians After Book Summary flyer for 18 April 2026 at 10:00 PM WAT on WhatsApp Call',
  },
  {
    id: 'hebrews-ch4',
    title: 'Hebrews — Messianic Priesthood Series',
    subtitle: 'Coming boldly to the Throne of Grace through Jesus our sympathetic High Priest (Hebrews 4:15–16).',
    dateLabel: '24 – 27 April 2026 · 10:00 p.m.',
    series: 'Hebrews',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0029_14309314.jpg',
    alt: 'Messianic Priesthood Hebrews Chapter Four poster quoting Hebrews 4:15-16 for 24 April 2026 at 10:00pm',
  },
  {
    id: 'acts-28',
    title: 'Acts of the Apostles — The 52 Project (28 Days)',
    subtitle: '"Twenty-eight days, countless graces. Glory to God beyond words, and gratitude to every faithful soul among us."',
    dateLabel: 'May – 3 June 2026 · 9:59 p.m. WAT',
    series: 'Acts',
    imageUrl: '/assets/aistudio/IMG-20260603-WA0004_f62a5141.jpg',
    alt: 'Trinity and I Acts of the Apostles XXVIII finale poster for 03.06.26 at 09:59 WAT',
  },
  {
    id: '1corinthians-ch3',
    title: '1st Corinthians — The 52 Project',
    subtitle: 'Co-labourers together with God and building steadily on the one foundation, Jesus Christ.',
    dateLabel: '9 June 2026 · 10:00 p.m.',
    series: '1 Corinthians',
    imageUrl: '/assets/aistudio/IMG-20260609-WA0014_218808ad.jpg',
    alt: 'Trinity and I The Book of 1st Corinthians Chapter Three poster for 9th June 2026 at 10:00pm',
  },
];

export interface CultureFlyerItem {
  id: string;
  category: 'Welcome' | 'Daily Rhythm' | 'Volunteering' | 'Worship Playlist';
  title: string;
  subtitle: string;
  highlights: string[];
  imageUrl: string;
  alt: string;
}

export const COMMUNITY_CULTURE_FLYERS: CultureFlyerItem[] = [
  {
    id: 'welcome-tai',
    category: 'Welcome',
    title: 'Welcome to Trinity & I',
    subtitle:
      'Our official welcome card extended to every newcomer stepping into the community across WhatsApp and weekly gatherings.',
    highlights: ['Open Scripture', 'Zero pressure to perform', 'Warm community welcome'],
    imageUrl: '/assets/aistudio/IMG-20260511-WA0056_29e26a0c.jpg',
    alt: 'Official Welcome to Trinity and I Bible Study Club welcome card featuring open glowing Bible and gold stars',
  },
  {
    id: 'morning-declarations',
    category: 'Daily Rhythm',
    title: 'Morning Declarations',
    subtitle:
      'Faith-filled words spoken over our days as we carry Christ into campuses, workplaces, and homes.',
    highlights: [
      'Today, I walk in Wisdom',
      'I am Led by the Spirit',
      "I shine God's Light in this dark world",
    ],
    imageUrl: '/assets/aistudio/IMG-20260517-WA0088_7c586d68.jpg',
    alt: 'Trinity and I Morning Declarations poster reading Today I walk in Wisdom, I am Led by the Spirit, I shine Gods Light in this dark world',
  },
  {
    id: 'call-for-volunteers',
    category: 'Volunteering',
    title: 'Call for Volunteers — Serve in 9 Ministry Teams',
    subtitle:
      'Hands and hearts building together across hospitality, technical excellence, follow-up, media, and care.',
    highlights: [
      'Protocol & Order',
      'Registration & Sign-In',
      'Welcome & Hospitality',
      'Sound & Technical Support',
      'Follow-Up & Community Integration',
      'Coordination & Time-Keeping',
      'Media & Documentation',
      'Logistics & Set-Up',
      'Welfare & Care',
    ],
    imageUrl: '/assets/aistudio/IMG-20261216-WA0028_4429d7ce.jpg',
    alt: 'Trinity and I Call for Volunteers flyer listing 9 service teams including Protocol, Hospitality, Sound, Media, Logistics, and Welfare',
  },
  {
    id: 'playlist-songs-first-time',
    category: 'Worship Playlist',
    title: 'Songs I Wish I Could Hear For The First Time Again',
    subtitle:
      'Curated worship moments shared by @Trinityandibiblestudyclub for unhurried personal devotion.',
    highlights: [
      '1. Look up Child — Lauren Daigle',
      '2. Adonai — Nathaniel Bassey',
      '3. Out of My Belly — Prospa Ochimana',
    ],
    imageUrl: '/assets/aistudio/IMG-20261216-WA0030_3f8cabf5.jpg',
    alt: 'Trinity and I worship flyer Songs I Wish I Could Hear For The First Time Again featuring Lauren Daigle, Nathaniel Bassey, and Prospa Ochimana',
  },
  {
    id: 'playlist-ti-cassette',
    category: 'Worship Playlist',
    title: 'T & I Worship Playlist',
    subtitle:
      'Five Christ-exalting worship anthems carrying members through quiet mornings and late-night study intervals.',
    highlights: [
      'Lead me to the cross — Hillsong',
      'Still rolling Stones — Lauren Daigle',
      'No me without you — Dunsin Oyekan',
      'In Christ Alone — Michael Smith',
      'All my love — Sinmidele',
    ],
    imageUrl: '/assets/aistudio/IMG-20261216-WA0045_3e25b08a.jpg',
    alt: 'Trinity and I T and I Playlist flyer listing Lead me to the cross, Still rolling Stones, No me without you, In Christ Alone, and All my love',
  },
];

export interface MemberSpotlightItem {
  id: string;
  badge: 'TAI-FAM Member of the Day' | 'Happy Birthday';
  fullName: string;
  nickname?: string;
  role: string;
  birthday: string;
  location: string;
  hobbies?: string;
  favoriteVerse?: string;
  imageUrl: string;
  alt: string;
}

export const MEMBER_SPOTLIGHTS: MemberSpotlightItem[] = [
  {
    id: 'spotlight-chinyelu',
    badge: 'TAI-FAM Member of the Day',
    fullName: 'Chinyelu J. Okoli',
    nickname: 'Mumm.',
    role: 'Business',
    birthday: '14 June 1973',
    location: 'Jos',
    hobbies: 'Sightseeing',
    favoriteVerse: 'Jeremiah 20:11',
    imageUrl: '/assets/aistudio/IMG-20260531-WA0002_1a6326e0.jpg',
    alt: 'TAI-FAM Member of the Day flyer celebrating Chinyelu J. Okoli (Mumm.) from Jos with Jeremiah 20:11',
  },
  {
    id: 'spotlight-benedicta',
    badge: 'TAI-FAM Member of the Day',
    fullName: 'Benedicta Luka',
    nickname: 'Bernie',
    role: 'Student',
    birthday: '20 June',
    location: 'Jos',
    hobbies: 'Reading, learning new things',
    favoriteVerse: 'Proverbs 4:23',
    imageUrl: '/assets/aistudio/IMG-20260530-WA0030_fe6a2ce3.jpg',
    alt: 'TAI-FAM Member of the Day flyer celebrating Benedicta Luka (Bernie) from Jos with Proverbs 4:23',
  },
  {
    id: 'spotlight-ofoedu',
    badge: 'TAI-FAM Member of the Day',
    fullName: 'Ofoedu Innocentia',
    nickname: 'Centia',
    role: 'Student',
    birthday: '6 April',
    location: 'Enugu',
    hobbies: 'Writing',
    favoriteVerse: 'Job 32:8',
    imageUrl: '/assets/aistudio/IMG-20260511-WA0058_54775524.jpg',
    alt: 'TAI-FAM Member of the Day flyer celebrating Ofoedu Innocentia (Centia) from Enugu with Job 32:8',
  },
  {
    id: 'spotlight-faithful',
    badge: 'TAI-FAM Member of the Day',
    fullName: 'Faithful Okoli',
    nickname: 'Sir Faithful',
    role: 'Student',
    birthday: '10 December',
    location: 'Jos, Plateau',
    hobbies: 'Playing games, Joint Bible study',
    favoriteVerse: '1 John 1:1',
    imageUrl: '/assets/aistudio/IMG-20260522-WA0034_119028f0.jpg',
    alt: 'TAI-FAM Member of the Day flyer celebrating Faithful Okoli (Sir Faithful) from Jos with 1 John 1:1',
  },
  {
    id: 'spotlight-divinegift',
    badge: 'TAI-FAM Member of the Day',
    fullName: 'Divinegift Kenneth',
    nickname: 'Dee',
    role: 'Student, Geologist, Digital Content Creator',
    birthday: '20 March',
    location: 'Jos, Plateau State',
    hobbies: 'Writing, Reading',
    favoriteVerse: 'Zechariah 2:5',
    imageUrl: '/assets/aistudio/IMG-20260529-WA0023_20daaf8f.jpg',
    alt: 'TAI-FAM Member of the Day flyer celebrating Divinegift Kenneth (Dee) from Jos with Zechariah 2:5',
  },
  {
    id: 'spotlight-joshua',
    badge: 'TAI-FAM Member of the Day',
    fullName: 'Joshua Okoil',
    nickname: 'Syndicate',
    role: 'Video Editor / Student',
    birthday: '15 March',
    location: 'Jos, Plateau',
    hobbies: 'Playing games',
    favoriteVerse: 'Exodus 14:13',
    imageUrl: '/assets/aistudio/IMG-20260605-WA0013_dbd12998.jpg',
    alt: 'TAI-FAM Member of the Day flyer celebrating Joshua Okoil (Syndicate) from Jos with Exodus 14:13',
  },
  {
    id: 'spotlight-francis',
    badge: 'TAI-FAM Member of the Day',
    fullName: 'Francis Miracle',
    nickname: 'Mimi',
    role: 'Student · Happy Birthday Feature',
    birthday: '11 May',
    location: 'Abia State',
    hobbies: 'Reading, singing, eating',
    favoriteVerse: 'Isaiah 60:22',
    imageUrl: '/assets/aistudio/IMG-20260511-WA0034_f5c91c0e.jpg',
    alt: 'TAI-FAM Member of the Day and Happy Birthday flyer celebrating Francis Miracle (Mimi) from Abia State with Isaiah 60:22',
  },
  {
    id: 'spotlight-blessing-ezumezu',
    badge: 'Happy Birthday',
    fullName: 'Blessing Ezumezu',
    role: 'Favoured & Blessed · TAI Family',
    birthday: 'Community Birthday Honour',
    location: 'Trinity and I Family',
    imageUrl: '/assets/aistudio/IMG-20261216-WA0049_51ffe996.jpg',
    alt: 'Trinity and I Bible Study Club Happy Birthday flyer celebrating Blessing Ezumezu',
  },
];

export interface MemberTestimonyItem {
  id: string;
  author: string;
  tag: string;
  quote: string;
}

export const MEMBER_TESTIMONIES: MemberTestimonyItem[] = [
  {
    id: 'testimony-blessing-favour',
    author: 'Blessing Favour',
    tag: 'Verified Member Testimony',
    quote:
      'Evening all I am really happy, blessed and grateful to God almighty for linking me to trinity and the people I meet have make more impact and more craving for God to me Like I will say I am one of the most luckiest person in this group 🤩I join not too long but I have started gaining a lot and I pray I get my whole expectations in trinity and I in Jesus Name 🙏🙏United we stand divide we fall in God almighty',
  },
  {
    id: 'testimony-queen-jy',
    author: 'Queen Jy',
    tag: 'Verified Member Testimony',
    quote:
      'Good evening everyone Am so happy to be a member of this familyI’ve been here for only few day but the word has made more impact in my life .It has helped me in my prayer🙏 life and my relationship with the fatherTrinity and I have helped me come closer to my God They made me feel home',
  },
  {
    id: 'testimony-favour-chinweotito',
    author: 'Favour Chinweotito',
    tag: '200 Members Milestone Testimony',
    quote:
      'Hello dear family✨❤️Being part of this Bible study and prayer group has truly been a blessing beyond words. It’s more than just a gathering—it’s a place of growth, love, and spiritual strength. Through every study, prayer, and shared moment, I’ve felt encouraged, uplifted, and drawn closer to God.This group reminds me that I’m never alone on my journey of faith. The unity, support, and genuine love here are so special, and I’m grateful to be part of a family that seeks God wholeheartedly.Congratulations on 200 members! May we continue to grow in grace, wisdom, and love together. 🙏✨',
  },
  {
    id: 'testimony-hephzibah',
    author: 'Hephzibah',
    tag: 'Verified Member Testimony',
    quote:
      'TAI is a force. You can’t resist TAI🤲🥺. This is a family of love and I’m really grateful for everyone that has yielded themselves to make this movement a reality cause trust me, they are making impact 🤲😩',
  },
  {
    id: 'testimony-binkandu-yohanna',
    author: 'Binkandu Yohanna',
    tag: 'Verified Member Testimony',
    quote:
      "Good day guys I'm very excited to be in this group. Been a member of this group actually helped me grow in my spiritual life. I'm happy to be a member of this group🙏🙏🙏",
  },
  {
    id: 'testimony-favour-apparels',
    author: 'Favour Apparels',
    tag: '200 Members Milestone Testimony',
    quote:
      'We just hit 200 members in Trinity and I 🎉, and I’m honestly grateful 🙏Trinity and I is a family🤍, a place of growth, connection🤝, and real impact for me🥹This journey has stretched me and introduced me to so many amazing people ✨Trust me, every sleepless night was worth it… and still is 🥹God is doing something here 🙌, and I’m thankful to be part of it 🤍I pray it continues to grow, transforming lives and strengthening faith 🙏✨',
  },
  {
    id: 'testimony-cutie-pie',
    author: 'Cutie pie',
    tag: 'Verified Member Testimony',
    quote:
      "I'm more than glad to be a member of this family Trinity and I 🥰Ever since I joined this family I no longer feel lazy to pray or pour out my heart to God I now think differently all thanks to Trinity and I 🥰🙏",
  },
  {
    id: 'testimony-tamara',
    author: 'Tamara',
    tag: 'Verified Member Testimony',
    quote:
      "Evening everyone Am happy and blessed to be a member and been among those who will get more grace from diz family.May God keep us and grant everyone's wishes and give us more of his wisdom like king Solomon grace like queen Esther and strength like Samson in Jesus name.💯🎊🎉",
  },
];

export interface OutreachGalleryItem {
  id: string;
  title: string;
  caption: string;
  tag: 'Documentary Photo' | 'Prayer & Preparation' | 'Ministry Artwork';
  imageUrl: string;
  alt: string;
  featured?: boolean;
}

export const LOVE_BEYOND_BARS_MEDIA: OutreachGalleryItem[] = [
  {
    id: 'lbb-exterior-group',
    title: "Outreach Team at Young People's Home, Laranto / Katako, Jos",
    caption:
      "Volunteers standing together in front of Young People's Home (Est. 1981) alongside staff and the orange Love Beyond Bars banner (in collaboration with The Favored Lady).",
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261101-WA0059_1f353ad3.jpg',
    alt: "Trinity and I volunteers and facility staff posing outdoors in front of Young People's Home Laranto Jos with orange Love Beyond Bars banner",
    featured: true,
  },
  {
    id: 'lbb-fasting-poster',
    title: '7 Days to Fast — Prayer Preparation (27 Sept – 3 Oct 2026)',
    caption:
      'Before setting foot in Katako, Jos, the community prepared with seven consecutive days of daily WhatsApp Call prayer and fasting.',
    tag: 'Prayer & Preparation',
    imageUrl: '/assets/aistudio/IMG-20260925-WA0030_29d2492d.jpg',
    alt: "Love Beyond Bars 7 Days to Fast poster for Saturday 27th September to 3rd October 2026 on daily WhatsApp Call for Young People's Home Katako Jos",
  },
  {
    id: 'lbb-sent-ones-poster',
    title: 'The Sent Ones — Carrying the Gift of Salvation',
    caption:
      'October outreach theme reflection depicting Christ extending the gift of salvation beyond bars and walls.',
    tag: 'Ministry Artwork',
    imageUrl: '/assets/aistudio/IMG-20260901-WA0043_1__38f1c546.jpg',
    alt: 'This October The Sent Ones Love Beyond Bars artwork showing a gift box labeled Salvation',
  },
  {
    id: 'lbb-hall-group',
    title: 'Inside the Hall — "Our Future Is in Our Hands"',
    caption:
      'Full indoor gathering with residents (faces responsibly protected for safeguarding), volunteers, and a shared celebration cake.',
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261102-WA0028_37af6bac.jpg',
    alt: 'Safeguarded indoor group photograph inside Young People Home hall beneath banner reading Our Future Is In Our Hands',
  },
  {
    id: 'lbb-study-listening',
    title: 'Sharing the Word Together in Fellowship',
    caption:
      'Seated side-by-side during an unhurried Word, dialogue, and encouragement session inside the home.',
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261102-WA0038_258d4b89.jpg',
    alt: 'Safeguarded documentary photo of young residents listening seated indoors during Love Beyond Bars Bible teaching',
  },
  {
    id: 'lbb-teaching-session',
    title: 'Seated Conversation and Personal Encouragement',
    caption:
      'Young residents reflecting and engaging warmly during the classroom visit (faces protected for privacy).',
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261102-WA0034_57094c36.jpg',
    alt: 'Close documentary photo inside the classroom during Love Beyond Bars visit at Young People Home Jos',
  },
  {
    id: 'lbb-cake-celebration',
    title: 'Celebrating Every Young Life Present',
    caption:
      'A celebration cake prepared for the children beside the orange Love Beyond Bars x The Favored Lady banner.',
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261102-WA0036_3e440de7.jpg',
    alt: 'Yellow birthday celebration cake on table in front of orange Love Beyond Bars banner inside safeguarded classroom',
  },
  {
    id: 'lbb-classroom-wide',
    title: 'Gathering Around the Table in Katako, Jos',
    caption:
      'Shared joy, snacks, teaching, and encouragement with all 26 children and facility caretakers.',
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261102-WA0037_e5ed3359.jpg',
    alt: 'Safeguarded classroom gathering at Young People Home Jos surrounding celebration table',
  },
  {
    id: 'lbb-host-team',
    title: 'Hospitality & Collaboration in Action',
    caption:
      'Team member alongside facility host smiling beside the orange outreach banner.',
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261102-WA0040_f43108c6.jpg',
    alt: 'Two smiling women standing beside orange Love Beyond Bars roll-up banner reading Thank You Young Peoples Home',
  },
  {
    id: 'lbb-volunteers-joy',
    title: '12 Volunteers Who Showed Up With Love',
    caption:
      'Trinity and I outreach volunteers sharing joy after teaching and practical care distribution.',
    tag: 'Documentary Photo',
    imageUrl: '/assets/aistudio/IMG-20261102-WA0043_9be3f3f7.jpg',
    alt: 'Two smiling Trinity and I Love Beyond Bars volunteers standing beside orange outreach banner',
  },
];

export interface CommunityTribute {
  id: string;
  title: string;
  roleLabel: string;
  dateLabel: string;
  summary: string;
  imageUrl: string;
  alt: string;
}

export const COMMUNITY_TRIBUTES: CommunityTribute[] = [
  {
    id: 'tribute-michael-jubilee',
    title: 'Michael Jubilee',
    roleLabel: 'Community Appreciation · Birthday Tribute',
    dateLabel: '25 October',
    summary:
      'Honoured by the Trinity and I family for servant-hearted leadership, bringing light into dark places, and faithful witness to the next generation.',
    imageUrl: '/assets/aistudio/IMG-20261104-WA0028_0d987643.jpg',
    alt: 'Trinity and I Bible Study Club Happy Birthday tribute poster for Michael Jubilee on 25th Oct',
  },
  {
    id: 'tribute-onyedikachi-faithful',
    title: 'Sir Onyedikachi Faithful',
    roleLabel: 'Spiritual Father · Community Tribute',
    dateLabel: 'Community Birthday Honour',
    summary:
      'Celebrated by the community for steady spiritual fatherhood, wise counsel, and constant encouragement across seasons.',
    imageUrl: '/assets/aistudio/IMG-20261210-WA0061_3edcf76d.jpg',
    alt: 'Trinity and I Happy Birthday tribute poster for Sir Onyedikachi Faithful, Spiritual Father',
  },
  {
    id: 'milestone-dec12-wedding',
    title: 'Community Wedding Celebration',
    roleLabel: 'Fellowship Milestone · Covenant Gift',
    dateLabel: 'Saturday, 12 December 2026',
    summary:
      'Members pooled together transparently (₦20,000 received; Bible, journals, and gifts shared) to honour a community member’s wedding in joyful brotherhood.',
    imageUrl: '/assets/aistudio/IMG-20261213-WA0000_9390d927.jpg',
    alt: 'Studio portrait of smiling couple honoured during the 12 December 2026 Trinity and I Wedding Celebration fellowship',
  },
];

export interface StudyBookNode {
  order: number;
  book: string;
  chapters: number;
  cumulativeDaysAfterBook: number;
  highlight: string;
}

export const BIBLE_STUDY_161_BOOKS: StudyBookNode[] = [
  { order: 1, book: 'Romans', chapters: 16, cumulativeDaysAfterBook: 19, highlight: 'The righteousness of God by faith and new life in Christ.' },
  { order: 2, book: 'Ephesians', chapters: 6, cumulativeDaysAfterBook: 28, highlight: 'Our spiritual wealth in Christ and walking worthy together.' },
  { order: 3, book: 'James', chapters: 5, cumulativeDaysAfterBook: 36, highlight: 'Living faith proven through wisdom, patience, and speech.' },
  { order: 4, book: 'Galatians', chapters: 6, cumulativeDaysAfterBook: 45, highlight: 'Freedom in grace and bearing the fruit of the Spirit.' },
  { order: 5, book: '2 John', chapters: 1, cumulativeDaysAfterBook: 49, highlight: 'Walking faithfully in truth and Christian love.' },
  { order: 6, book: 'Mark', chapters: 16, cumulativeDaysAfterBook: 68, highlight: 'The Servant King moving in compassion, authority, and the cross.' },
  { order: 7, book: 'Philippians', chapters: 4, cumulativeDaysAfterBook: 75, highlight: 'The Mystery Revealed — rejoicing in every season and pressing on.' },
  { order: 8, book: 'Colossians', chapters: 4, cumulativeDaysAfterBook: 82, highlight: 'Christ preeminent over all creation and dwelling within believers.' },
  { order: 9, book: 'Hebrews', chapters: 13, cumulativeDaysAfterBook: 98, highlight: 'Jesus our better High Priest; running with endurance.' },
  { order: 10, book: 'Acts', chapters: 28, cumulativeDaysAfterBook: 129, highlight: 'The Fifty-Two Project — the Spirit-led witness from Jerusalem onward.' },
  { order: 11, book: '1 Corinthians', chapters: 16, cumulativeDaysAfterBook: 148, highlight: 'Sanctification, the body of Christ, and the way of love.' },
  { order: 12, book: '2 Corinthians', chapters: 13, cumulativeDaysAfterBook: 161, highlight: 'Strength made perfect in weakness and the ministry of reconciliation.' },
];

export const STUDY_REFLECTION_PROMPTS = [
  {
    id: 'prompt-1',
    front: 'What stood out to you in this chapter?',
    back: 'Pause at the verse or phrase that caught your heart—often the Holy Spirit highlights one sentence before you finish the page.',
  },
  {
    id: 'prompt-2',
    front: 'What does this reveal about the character of God?',
    back: 'Read first to know Who God is—His mercy, holiness, patience, and faithfulness—before jumping to rules or outcomes.',
  },
  {
    id: 'prompt-3',
    front: 'What does this say about human nature and our need for Christ?',
    back: 'Honest Scripture reading holds up a mirror to our weakness and points us straight to the grace of Jesus Christ.',
  },
  {
    id: 'prompt-4',
    front: 'Is there a promise to hold onto, a command to obey, or a warning to heed?',
    back: 'Write one clear step you can live out today—faith grows through small, steady obedience.',
  },
  {
    id: 'prompt-5',
    front: 'What question do you still have about what you read?',
    back: 'Questions are never a failure of faith here; bring your honest questions into Wednesday Bible Study.',
  },
  {
    id: 'prompt-6',
    front: 'How will you live 1% differently in response to this passage today?',
    back: 'You do not need a dramatic overnight leap—just one faithful response walked out alongside friends.',
  },
];

export const LIFE_AT_TRINITY_ITEMS = [
  {
    id: 'wednesday-bible-study',
    title: 'Wednesday Bible Study',
    schedule: 'Every Wednesday · 10:00 p.m.',
    format: 'editorial',
    summary:
      'Open online Scripture study where honest questions are welcome, chapters come alive, and seekers and longtime believers sit at the same table.',
  },
  {
    id: 'saturday-prayer',
    title: 'Saturday Prayer Experience',
    schedule: 'Every Saturday · 10:00 p.m.',
    format: 'quote',
    summary:
      'A calm, earnest hour at the close of the week to pray for one another, lift up needs across borders, and intercede for the lost.',
  },
  {
    id: 'daily-reading-plans',
    title: 'Consistent Reading Plans',
    schedule: 'One Chapter · Three Days to Reflect',
    format: 'metric',
    metric: '161 Days',
    summary:
      'Structured daily Scripture rhythms punctuated by three-day reflection and summary pauses after each completed book.',
  },
  {
    id: 'first-time-welcomes',
    title: 'Warm First-Time Welcomes',
    schedule: 'Community Hospitality',
    format: 'editorial',
    summary:
      'Whether you arrive ready to share or simply want to listen quietly, you are received with prayer, blessing, and zero pressure to perform.',
  },
  {
    id: 'milestones-celebrations',
    title: 'Milestones & Celebrations',
    schedule: 'Birthdays · Weddings · Tributes',
    format: 'photo-callout',
    summary:
      'From honouring spiritual mentors and birthdays to joyfully rallying together for a member’s December wedding—life is shared together.',
  },
  {
    id: 'love-beyond-bars-life',
    title: 'Outreach Beyond Our Screens',
    schedule: 'Love Beyond Bars · Katako, Jos',
    format: 'editorial',
    summary:
      'Online study overflows into real hallways—fasting together, showing up physically, and carrying food, practical care, and the Gospel.',
  },
  {
    id: 'friendship-fridays-life',
    title: 'Friendship Fridays (Coming in 2027)',
    schedule: 'Launching 2027 · Details TBA',
    format: 'editorial',
    summary:
      'An upcoming weekly space intentionally designed for lighter fellowship, genuine friendships, and Christian brotherhood across countries.',
  },
];

export const VOICEOVER_TRANSCRIPT =
  'Somewhere in the middle of everything life asks of us, you might still look around at a crowded room or a busy feed and wonder where you can honestly talk about God. Welcome to Trinity and I — the garden of His presence. Our name itself speaks of intimacy with the Godhead: Trinity, God — Father, Son, and Holy Spirit — and I, walking together in personal communion. And the Garden of His Presence calls us back to the intimacy of the Garden of Eden, where humanity walked closely with God in the cool of the day without distance or hiding. Founded on the 29th of January 2026, we exist to seek and to save the lost through the Gospel of Jesus Christ, and to walk together so nobody grows alone. Whether it is your first Wednesday night at 10 p.m., your quietest Saturday prayer, or your next chapter in Scripture, there is a place in this garden for you.';

export interface CoreValueItem {
  id: string;
  number: number;
  title: string;
  reflection: string;
  scriptureRef: string;
}

export const TWELVE_CORE_VALUES: CoreValueItem[] = [
  {
    id: 'christ-centred-living',
    number: 1,
    title: 'Christ-centred living',
    reflection: 'Keeping Jesus at the centre of every conversation, decision, and ordinary week.',
    scriptureRef: 'Colossians 1:18 (KJV)',
  },
  {
    id: 'love-for-scripture',
    number: 2,
    title: 'Love for Scripture',
    reflection: 'Approaching the Word of God with hunger, patience, and steady consistency.',
    scriptureRef: 'Psalm 119:105 (KJV)',
  },
  {
    id: 'soul-winning',
    number: 3,
    title: 'Soul-winning',
    reflection: 'Carrying Jesus’ burden to seek and to save that which was lost.',
    scriptureRef: 'Luke 19:10 (KJV)',
  },
  {
    id: 'prayer',
    number: 4,
    title: 'Prayer',
    reflection: 'Seeking God together faithfully in earnest petition, worship, and thanksgiving.',
    scriptureRef: '1 Thessalonians 5:17 (KJV)',
  },
  {
    id: 'spiritual-growth',
    number: 5,
    title: 'Spiritual growth',
    reflection: 'Taking one honest step at a time—1% more rooted in faith and obedience.',
    scriptureRef: '2 Peter 3:18 (KJV)',
  },
  {
    id: 'genuine-fellowship',
    number: 6,
    title: 'Genuine fellowship',
    reflection: 'Creating unpretentious spaces where honest questions and shared faith breathe.',
    scriptureRef: 'Acts 2:42 (KJV)',
  },
  {
    id: 'brotherhood',
    number: 7,
    title: 'Brotherhood',
    reflection: 'Belonging to one spiritual family across campuses, cities, and time zones.',
    scriptureRef: 'Hebrews 13:1 (KJV)',
  },
  {
    id: 'accountability',
    number: 8,
    title: 'Accountability',
    reflection: 'Sharpening one another gently so nobody drifts unseen or walks alone.',
    scriptureRef: 'Proverbs 27:17 (KJV)',
  },
  {
    id: 'humility',
    number: 9,
    title: 'Humility',
    reflection: 'Admitting openly that nobody—not even leadership—has it all figured out.',
    scriptureRef: 'Philippians 2:3 (KJV)',
  },
  {
    id: 'service',
    number: 10,
    title: 'Service',
    reflection: 'Stepping beyond our screens to love overlooked neighbours with our hands.',
    scriptureRef: 'Galatians 5:13 (KJV)',
  },
  {
    id: 'generosity',
    number: 11,
    title: 'Generosity',
    reflection: 'Stewarding cheerful, transparent giving that honours God and protects givers.',
    scriptureRef: '2 Corinthians 9:7 (KJV)',
  },
  {
    id: 'mutual-encouragement',
    number: 12,
    title: 'Mutual encouragement',
    reflection: 'Celebrating milestones, bearing burdens, and speaking life when friends grow weary.',
    scriptureRef: 'Ecclesiastes 4:9–10 (KJV)',
  },
];

export interface FinancialLineItem {
  item: string;
  amount: number;
}

export interface FinancialReportData {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  provisional: boolean;
  purpose: string;
  disclaimer?: string;
  contributionsReceived: number;
  lineItems: FinancialLineItem[];
  totalExpenditure: number;
  remainingBalance: number;
}

export const VERIFIED_FINANCIAL_REPORTS: FinancialReportData[] = [
  {
    id: 'love-beyond-bars-report',
    title: 'Report 1: Love Beyond Bars Outreach',
    subtitle: "Young People's Home, Katako, Jos, Plateau State, Nigeria",
    dateLabel: 'Provisional — Awaiting Formal Verification',
    provisional: true,
    purpose:
      "7 days of preparation fasting followed by physical outreach to 26 children alongside 12 volunteers (in collaboration with The Favored Lady).",
    disclaimer:
      'These figures (₦122,000 contributions; ₦114,000 expenditure across itemised supplies; ₦8,000 remaining balance) are currently marked Provisional, awaiting verification against original receipts and reconciling an earlier recollection of ₦75,000.',
    contributionsReceived: 122000,
    lineItems: [
      { item: 'Food', amount: 60000 },
      { item: 'Soap-making materials', amount: 25000 },
      { item: 'Drinks and snacks', amount: 14000 },
      { item: 'Roll-up banner', amount: 10000 },
      { item: 'Transportation', amount: 5000 },
    ],
    totalExpenditure: 114000,
    remainingBalance: 8000,
  },
  {
    id: 'wedding-celebration-report',
    title: 'Report 2: Community Wedding Celebration Fellowship',
    subtitle: 'Saturday, 12 December 2026',
    dateLabel: '12 December 2026',
    provisional: false,
    purpose: 'To honour and bless a community member at their wedding in Christian fellowship and love.',
    contributionsReceived: 20000,
    lineItems: [
      { item: 'Bible', amount: 11000 },
      { item: 'Journals', amount: 5000 },
      { item: 'Wrapping, pen and other items', amount: 2400 },
      { item: 'Transportation', amount: 400 },
    ],
    totalExpenditure: 18800,
    remainingBalance: 1200,
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  organizationName: 'Trinity and I',
  tagline: 'The Garden of His Presence.',
  heroHeadline: 'You Do Not Have to Grow Alone.',
  heroSubheadline: 'A place to find God, find community, and grow together.',
  heroIntro:
    "You don't have to have it all figured out to belong here. We are all finding our way to God, and we believe the journey is better when we walk together.",
  whoWeAreHeading: 'Welcome to the Garden of His Presence',
  whoWeAreBody:
    'Trinity and I — meaning the Triune God and the believer in personal communion — is a global online Bible study community founded on 29 January 2026. Our name speaks of intimacy with the Godhead (Father, Son, and Holy Spirit), while "The Garden of His Presence" points back to the unbroken intimacy of the Garden of Eden, walking closely with God in Scripture, prayer, and genuine Christian love.',
  whoWeAreScripture: 'For the Son of man is come to seek and to save that which was lost.',
  whoWeAreScriptureRef: 'Luke 19:10 (KJV)',
  visionStatement:
    'A global spiritual home where seekers encounter Jesus Christ and believers grow in Scripture, prayer, and genuine Christian love—measured in transformed lives rather than noise.',
  missionStatement:
    'To seek and save the lost through the Gospel of Jesus Christ, and to cultivate a vibrant Bible-studying community where believers sharpen one another and express God’s love in tangible service.',
  originStory:
    'Trinity and I began on 29 January 2026 around two sacred truths held in our very name: "Trinity (God) and I" expresses personal intimacy with the Godhead—the Father, Son, and Holy Spirit—while "The Garden of His Presence" calls us back to the intimacy of the Garden of Eden, where we walk openly with God without fear or pretense.\n\nFrom our first gathering, God has steadily grown a family reaching across regions—completing a 161-day journey across 12 books of the New Testament, praying together every Saturday night, honouring life milestones, and carrying compassion into Young People’s Home in Katako, Jos.',
  philosophyText:
    "You don't have to have it all figured out to belong here. We are all finding our way to God, and we believe the journey is better when we walk together.",
  leadershipNote:
    'Community governance, schedule settings, and verification statuses on financial records are maintained transparently by leadership through the Administration portal.',
  founderBio:
    'Trinity and I is stewarded by servant-hearted young believers committed to accountability, open Scripture study, and shared spiritual growth.',
  scriptureReflectionTitle: 'Why We Exist',
  scriptureReflectionVerse: 'Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.',
  scriptureReflectionRef: 'Proverbs 27:17 (KJV)',
  scriptureReflectionNote:
    'Whether it is your first conversation about Jesus or your hundredth chapter in community, nobody walks alone here.',
  memberCount: 185,
  memberCountSource: 'Reference community figure (editable by leadership)',
  foundedDate: '29 January 2026',
  consecutiveStudyDays: 161,
  childrenReached: 26,
  volunteersCount: 12,
  wednesdayTime: '10:00 p.m.',
  saturdayTime: '10:00 p.m.',
  meetingTimezone: 'WAT (UTC+1)',
  gatheringPlatform: 'Online — Joining details are shared in the WhatsApp community',
  gatheringLink: WHATSAPP_COMMUNITY_URL,
  goodnightWording: '[To be confirmed by community leadership]',
  contactEmail: 'trinityandiforall@gmail.com',
  whatsappHandle: '0813 320 3513',
  communityJoinUrl: WHATSAPP_COMMUNITY_URL,
  instagramUrl: 'https://www.instagram.com/trinity_and_i',
  tiktokUrl: 'https://www.tiktok.com/@trinity.and.i',
  substackUrl: 'https://substack.com/@trinityandi',
  youtubeUrl: '',
  twitterUrl: '',
  facebookUrl: '',
  donationDetailsEnabled: false,
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'love-beyond-bars',
    title: 'Love Beyond Bars',
    slug: 'love-beyond-bars',
    category: 'Outreach',
    status: 'Completed',
    summary:
      "A compassionate outreach to Young People's Home, Katako, Jos (Plateau State, Nigeria), prepared through 7 days of fasting and shared by 12 volunteers with 26 children.",
    description:
      "Love Beyond Bars carried Trinity and I (in collaboration with The Favored Lady) beyond our online rooms into Young People's Home in Laranto / Katako, Jos, Plateau State, Nigeria. Following seven consecutive days of corporate prayer and fasting on daily WhatsApp Calls (27 September – 3 October 2026), 12 volunteers spent the day sharing the Gospel, warm meals, snacks, clothing, hygiene and soap-making materials, and sincere fellowship with 26 young residents.",
    reason:
      'Because faith rooted in the Word inevitably reaches for overlooked neighbours—reminding every young person present that God sees them and they are loved.',
    objectives: [
      'Seek God together in 7 consecutive days of prayer and fasting prior to the visit',
      'Share the Gospel clearly with gentleness, warmth, and hope',
      'Provide food, drinks, snacks, clothing, and practical soap-making supplies',
      'Honour and safeguard every young resident’s dignity and privacy',
    ],
    dateLabel: 'Fast: 27 Sept – 3 Oct 2026 · Visit date curated in report',
    location: "Young People's Home, Katako (Laranto), Jos, Plateau State, Nigeria",
    activities: [
      '7 Days to Fast — Daily WhatsApp Call prayer (27 Sept – 3 Oct 2026)',
      'Word of God teaching, conversation, and prayer with residents',
      'Practical care distribution: food, soap-making materials, snacks, and celebration cake',
      'Collaborative fellowship alongside facility caretakers',
    ],
    peopleReached: '26 children reached · 12 volunteers',
    financialSummary:
      '₦122,000 contributions received · ₦114,000 itemised expenditure · ₦8,000 balance (Provisional, awaiting verification).',
    outcomes:
      'Volunteers shared the Gospel warmly with 26 children and partnered with facility leadership to deliver tangible care.',
    reportUrl: '/impact',
    reportTitle: 'View Impact & Financial Report',
    sponsorshipNeeds:
      'Partner with us toward upcoming 2027 physical outreaches and sustainable community projects.',
    featured: true,
    published: true,
    sortOrder: 1,
  },
];

export const DEFAULT_ANNUAL_PLANS: AnnualPlan[] = [
  {
    id: 'the-52-projects-initiative',
    projectName: '01. The 52 Projects Initiative',
    description:
      'Our community-wide rhythm of weekly acts of love, teaching moments, and intentional Gospel service spanning every week of the year.',
    purpose: 'Keep loving God and serving neighbours consistent week in, week out.',
    expectedDate: '2027 · Weekly cadence (Schedule TBA)',
    location: 'Global & Local Chapters',
    objectives: ['Mobilise members to put Scripture into weekly action'],
    estimatedBudget: 'TBA',
    currentFunding: 'TBA',
    sponsorshipNeeds: 'Project sponsors and regional volunteers.',
    status: 'Confirmed',
    year: 2027,
    published: true,
    sortOrder: 1,
  },
  {
    id: 'friendship-fridays',
    projectName: '02. Friendship Fridays',
    description:
      'Dedicated Friday fellowship spaces built around genuine Christian friendship, mutual encouragement, and joyful community across borders.',
    purpose: 'Make sure relationships deepen beyond formal study nights.',
    expectedDate: '2027 · Launch date TBA',
    location: 'Online Community',
    objectives: ['Encourage unhurried Christian friendships across cities'],
    estimatedBudget: 'Community-led',
    currentFunding: 'N/A',
    sponsorshipNeeds: 'Community hosts and conversation stewards.',
    status: 'Confirmed',
    year: 2027,
    published: true,
    sortOrder: 2,
  },
  {
    id: 'physical-outreaches-2027',
    projectName: '03. Physical Outreaches',
    description:
      'Building on Love Beyond Bars in Katako, Jos—extending tangible compassion, prayer, and the Gospel into more homes and communities.',
    purpose: 'Bring practical care and the hope of Jesus to overlooked places.',
    expectedDate: '2027 · Dates & locations TBA',
    location: 'Locations TBA',
    objectives: ['Organise safeguarded, prayer-backed community visits with full accountability'],
    estimatedBudget: 'TBA',
    currentFunding: 'Open to inquiries',
    sponsorshipNeeds: 'Financial support, material donations, and local volunteers.',
    status: 'Planned',
    year: 2027,
    published: true,
    sortOrder: 3,
  },
  {
    id: 'trinity-physical-hangout',
    projectName: '04. Trinity and I Physical Hangout',
    description:
      'Bringing our online family together face-to-face for worship, shared meals, conversations, and joyful community.',
    purpose: 'Strengthen real-world fellowship among online brothers and sisters.',
    expectedDate: '2027 · Date & venue TBA',
    location: 'Venue TBA',
    objectives: ['Host safe, welcoming in-person fellowship'],
    estimatedBudget: 'TBA',
    currentFunding: 'TBA',
    sponsorshipNeeds: 'Event hospitality and venue partners when announced.',
    status: 'Planned',
    year: 2027,
    published: true,
    sortOrder: 4,
  },
  {
    id: 'trinity-conference-symposium',
    projectName: '05. Trinity and I Conference / Symposium',
    description:
      'A purposeful gathering centred on deep biblical teaching, spiritual equipping, and courageous Christian witness.',
    purpose: 'Ground believers in truth for their campuses, workplaces, and callings.',
    expectedDate: '2027 · Date, theme & speakers TBA',
    location: 'Format & Venue TBA',
    objectives: ['Teach sound Scripture and address practical discipleship questions'],
    estimatedBudget: 'TBA',
    currentFunding: 'TBA',
    sponsorshipNeeds: 'Event sponsorship and prayer partners.',
    status: 'Planned',
    year: 2027,
    published: true,
    sortOrder: 5,
  },
  {
    id: 'empowering-people',
    projectName: '06. Empowering People',
    description:
      'Practical skills, encouragement, and holistic support initiatives inspired by our hands-on workshops (such as soap-making at Young People’s Home).',
    purpose: 'Reflect Christ’s care for the whole person—spiritual encouragement paired with practical dignity.',
    expectedDate: 'Long-term framework · Details TBA',
    location: 'To be confirmed',
    objectives: ['Explore sustainable community empowerment partnerships'],
    estimatedBudget: 'TBA',
    currentFunding: 'N/A',
    sponsorshipNeeds: 'Organisational partners and mentors.',
    status: 'Aspiration',
    year: 2027,
    published: true,
    sortOrder: 6,
  },
  {
    id: 'continued-bible-study-growth',
    projectName: '07. Continued Bible Study & Spiritual Growth',
    description:
      'Steadfast Wednesday Bible Study (10:00 p.m. WAT), Saturday Prayer Experience (10:00 p.m. WAT), and new structured Scripture reading plans.',
    purpose: 'Keep the Word of God and prayer at the heartbeat of everything we do.',
    expectedDate: 'Ongoing · Wednesdays & Saturdays at 10:00 p.m.',
    location: 'Online Community',
    objectives: ['Keep daily Scripture engagement open and welcoming worldwide'],
    estimatedBudget: 'Community-supported',
    currentFunding: 'Ongoing',
    sponsorshipNeeds: 'Consistent prayer and active participation.',
    status: 'Confirmed',
    year: 2027,
    published: true,
    sortOrder: 7,
  },
];

export const DEFAULT_ACCOUNTABILITY_RECORDS: AccountabilityRecord[] = [
  {
    id: 'lbb-financial-provisional',
    projectId: 'love-beyond-bars',
    projectTitle: 'Love Beyond Bars Outreach (Katako, Jos)',
    period: '2026 Outreach',
    year: 2026,
    recordType: 'Financial Summary',
    fundsReceived: 122000,
    expenditure: 114000,
    outstandingFunds: 8000,
    currency: 'NGN',
    summary:
      'Contributions: ₦122,000. Itemised expenditure: Food ₦60,000; Soap-making materials ₦25,000; Drinks and snacks ₦14,000; Roll-up banner ₦10,000; Transportation ₦5,000 (Total ₦114,000). Balance: ₦8,000. Status: Provisional, awaiting formal verification (including reconciliation against an earlier recollection of ₦75,000).',
    reportUrl: '',
    verified: false,
    published: true,
  },
  {
    id: 'wedding-celebration-2026',
    projectTitle: 'Community Wedding Celebration Fellowship',
    period: 'Saturday, 12 December 2026',
    year: 2026,
    recordType: 'Financial Summary',
    fundsReceived: 20000,
    expenditure: 18800,
    outstandingFunds: 1200,
    currency: 'NGN',
    summary:
      'Purpose: To honour and bless a community member at their wedding in love and brotherhood. Contributions: ₦20,000. Expenditure: Bible ₦11,000; Journals ₦5,000; Wrapping, pen and other items ₦2,400; Transportation ₦400 (Total ₦18,800). Remaining balance: ₦1,200.',
    reportUrl: '',
    verified: true,
    published: true,
  },
];

export const DEFAULT_READING_PLANS: ReadingPlan[] = [
  {
    id: '161-day-new-testament-journey',
    title: '161 Days in the Word: One Chapter at a Time',
    planType: 'Book Study',
    book: '12 New Testament Books (Romans to 2 Corinthians)',
    duration: '161 Days · 29 January 2026 – 8 July 2026',
    status: 'Completed',
    description:
      '12 books, 128 chapters, 33 reflection and summary days (11 three-day intervals), and an estimated 322 hours of faithful study together.',
    scheduleLines: [
      'Stage 1 | Romans (16 ch), Ephesians (6 ch), James (5 ch), Galatians (6 ch)',
      'Stage 2 | 2 John (1 ch), Mark (16 ch), Philippians (4 ch), Colossians (4 ch)',
      'Stage 3 | Hebrews (13 ch), Acts of the Apostles (28 ch)',
      'Stage 4 | 1 Corinthians (16 ch), 2 Corinthians (13 ch)',
      'Rhythm | 3-day reflection & summary pause after every book except 2 Corinthians',
    ],
    discussionQuestions: [
      'What stood out to you in this chapter?',
      'What does this reveal about the character of God?',
      'Is there a promise to hold onto, a command to obey, or a warning to heed?',
      'How will you live 1% differently in response to this passage today?',
    ],
    published: true,
    sortOrder: 1,
  },
];

export const DEFAULT_RESOURCES: StudyResource[] = [
  {
    id: 'the-garden-of-his-presence',
    title: 'Trinity (God) and I — Intimacy with the Godhead & the Garden of Eden',
    category: 'Spiritual Growth',
    scriptureRef: 'Genesis 2:8 · Genesis 3:8 · 2 Corinthians 13:14 (KJV)',
    author: 'Trinity and I',
    summary:
      'How "The Garden of His Presence" points to the intimacy of Eden, and "Trinity and I" expresses personal communion with the Godhead.',
    content:
      'Every part of our name carries a clear invitation into closeness with God. "Trinity (God) and I" speaks of personal intimacy with the Godhead—knowing the Father in His love, Jesus Christ in His grace, and the Holy Spirit in His living fellowship (2 Corinthians 13:14; 1 John 1:3). Faith is not a distant rulebook; it is a real, personal walk between the Triune God and you.\n\n"The Garden of His Presence" refers directly to the intimacy of the Garden of Eden before sin brought distance—walking with the Lord God in the cool of the day (Genesis 3:8), unhurried, honest, and unashamed. At Trinity and I, we cultivate that Eden-like closeness together through daily Scripture, earnest prayer, and loving community so nobody walks alone.',
    mediaUrl: '',
    publishedDate: 'Core Reflection',
    published: true,
  },
  {
    id: 'philippians-mystery-revealed-notes',
    title: 'Philippians — The Mystery Revealed (Study Notes)',
    category: 'Teaching Notes',
    scriptureRef: 'Philippians 1–4 (KJV)',
    author: 'Trinity and I Bible Study',
    summary:
      'Highlights from our April 2026 study week through Philippians—bringing pen, jotter, Bible, and heart.',
    content:
      'Across four consecutive evenings in April 2026 (7th–11th April at 10:00 p.m.), we walked chapter by chapter through Paul’s letter from prison to the believers in Philippi.\n\nKey takeaway: Christian joy does not deny hardship; it rests in knowing Christ and standing together in one mind and spirit.',
    mediaUrl: '',
    publishedDate: 'April 2026 Study',
    published: true,
  },
  {
    id: 'acts-52-project-highlights',
    title: 'Acts of the Apostles — Courageous Witness (The 52 Project)',
    category: 'Bible Study',
    scriptureRef: 'Acts 7 & Acts 17 (KJV)',
    author: 'Trinity and I Bible Study',
    summary:
      'Reflections from our May 2026 Acts study sessions on steadfast witness and daily examination of Scripture.',
    content:
      'Studying through the 28 chapters of Acts reminded us that the early believers prayed first, searched the Scriptures daily like the Bereans, and carried compassionate care across every boundary.',
    mediaUrl: '',
    publishedDate: 'May 2026 Study',
    published: true,
  },
];
