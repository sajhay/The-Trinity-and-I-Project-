export type ProjectCategory =
  | 'Outreach'
  | 'Bible Study'
  | 'Fellowship'
  | 'Discipleship'
  | 'Community Support';

export type ProjectStatus = 'Upcoming' | 'Ongoing' | 'Completed';

export type PlanStatus =
  | 'Confirmed'
  | 'Planned'
  | 'Aspiration'
  | 'Fundraising'
  | 'In Progress'
  | 'Completed'
  | 'Confirmed to restart'
  | 'Confirmed to begin'
  | 'In development'
  | 'Future';

export type ResourceCategory =
  | 'Bible Study'
  | 'Devotional'
  | 'Scripture Reflection'
  | 'Teaching Notes'
  | 'Community Discussion'
  | 'Spiritual Growth'
  | 'Recording / Video'
  | 'Article';

export type ReadingPlanType = 'Book Study' | 'Topical' | 'Devotional' | 'Series';
export type ReadingPlanStatus = 'Current' | 'Upcoming' | 'Completed';

export type PartnershipCategory =
  | 'Financial support'
  | 'Material donations'
  | 'Volunteering'
  | 'Prayer support'
  | 'Event sponsorship'
  | 'Project partnerships'
  | 'Organisational partnerships'
  | 'Project Sponsorship'
  | 'Financial Partnership'
  | 'Strategic Partnership'
  | 'Financial contributions'
  | 'Sponsorship of projects'
  | 'Material support'
  | 'Prayer partnership'
  | 'Collaboration on community initiatives';

export type InquiryType =
  | 'General Enquiry'
  | 'Bible Study & Joining'
  | 'Partnership Enquiry'
  | 'Media & Press';

export interface SiteSettings {
  organizationName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroIntro: string;
  whoWeAreHeading: string;
  whoWeAreBody: string;
  whoWeAreScripture: string;
  whoWeAreScriptureRef: string;
  visionStatement: string;
  missionStatement: string;
  originStory: string;
  philosophyText: string;
  leadershipNote: string;
  founderBio: string;
  scriptureReflectionTitle: string;
  scriptureReflectionVerse: string;
  scriptureReflectionRef: string;
  scriptureReflectionNote: string;
  memberCount: number;
  memberCountSource: string;
  foundedDate: string;
  consecutiveStudyDays: number;
  childrenReached: number;
  volunteersCount: number;
  wednesdayTime: string;
  saturdayTime: string;
  meetingTimezone: string;
  gatheringPlatform: string;
  gatheringLink: string;
  goodnightWording: string;
  contactEmail: string;
  whatsappHandle: string;
  communityJoinUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  substackUrl: string;
  youtubeUrl: string;
  twitterUrl: string;
  facebookUrl: string;
  donationDetailsEnabled: boolean;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  description: string;
  reason?: string;
  objectives?: string[];
  dateLabel: string;
  location: string;
  activities?: string[];
  peopleReached?: string;
  financialSummary?: string;
  outcomes?: string;
  reportUrl?: string;
  reportTitle?: string;
  sponsorshipNeeds?: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

export interface MediaAsset {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  mediaType: 'image' | 'video';
  projectId?: string;
  section: 'hero' | 'community' | 'outreach' | 'project';
  dateLabel?: string;
  location?: string;
  published: boolean;
}

export interface AnnualPlan {
  id: string;
  projectName: string;
  description: string;
  purpose: string;
  expectedDate: string;
  location: string;
  objectives?: string[];
  estimatedBudget?: string;
  currentFunding?: string;
  sponsorshipNeeds?: string;
  status: PlanStatus;
  year: number;
  published: boolean;
  sortOrder: number;
}

export interface AccountabilityRecord {
  id: string;
  projectId?: string;
  projectTitle: string;
  period: string;
  year: number;
  recordType: 'Financial Summary' | 'Project Report' | 'Testimony';
  fundsReceived?: number;
  expenditure?: number;
  outstandingFunds?: number;
  currency?: string;
  summary: string;
  reportUrl?: string;
  testimonyQuote?: string;
  testimonyAuthor?: string;
  testimonyRole?: string;
  verified: boolean;
  published: boolean;
}

export interface StudyResource {
  id: string;
  title: string;
  category: ResourceCategory;
  scriptureRef: string;
  author?: string;
  summary: string;
  content: string;
  mediaUrl?: string;
  publishedDate: string;
  published: boolean;
}

export interface ReadingPlan {
  id: string;
  title: string;
  planType: ReadingPlanType;
  book: string;
  duration: string;
  status: ReadingPlanStatus;
  description: string;
  scheduleLines?: string[];
  discussionQuestions?: string[];
  coverUrl?: string;
  downloadUrl?: string;
  published: boolean;
  sortOrder: number;
}

export interface PartnershipApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  organisation?: string;
  location: string;
  category: PartnershipCategory;
  interests?: string[];
  projectOfInterest: string;
  supportType: string;
  proposedContribution?: string;
  message: string;
  consent: boolean;
  status: 'New' | 'Reviewed' | 'Contacted' | 'Active' | 'Archived';
  createdAt?: unknown;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  inquiryType: InquiryType;
  subject: string;
  message: string;
  status: 'Unread' | 'Read' | 'Replied';
  createdAt?: unknown;
}

export interface JoinInterest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  howHeard: string;
  hopingToFind?: string;
  consent: boolean;
  status: 'New' | 'Welcomed' | 'Archived';
  createdAt?: unknown;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  source: 'newsletter' | '2027-notify' | 'reading-plans' | 'connect';
  topic?: string;
  consent: boolean;
  createdAt?: unknown;
}

export const FIELD_LIMITS = {
  title: 200,
  shortText: 300,
  summary: 600,
  mediumText: 1500,
  longText: 5000,
  articleContent: 15000,
  url: 500,
  email: 200,
  phone: 50,
} as const;
