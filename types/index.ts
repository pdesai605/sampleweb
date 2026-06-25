export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  canonical?: string;
  schema?: Record<string, unknown>;
  robots?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  children?: NavItem[];
  order: number;
  visible: boolean;
}

export interface HeroSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  ctaTertiary?: { label: string; href: string };
  order: number;
}

export interface HeroData {
  slides: HeroSlide[];
  headline: string;
  subheadline: string;
  videoUrl?: string;
  backgroundImage?: string;
  particlesEnabled: boolean;
  overlayOpacity: number;
  height: "full" | "large" | "medium";
  animation: "fade" | "slide" | "zoom";
  socialLinks: SocialLink[];
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
}

export interface Statistic {
  id: string;
  number: number;
  label: string;
  icon: string;
  suffix?: string;
  prefix?: string;
  displayText?: string;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  order: number;
  featured: boolean;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  gallery: string[];
  order: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: string;
  tags: string[];
  thumbnail: string;
  banner: string;
  excerpt: string;
  content: string;
  gallery: string[];
  author: string;
  seoTitle: string;
  seoDescription: string;
  metaImage: string;
  published: boolean;
  featured: boolean;
  scheduledDate?: string;
}

export interface GalleryCategory {
  id: string;
  name: string;
  slug: string;
  order: number;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  coverImage: string;
  images: GalleryImage[];
  featured: boolean;
  order: number;
  date: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  order: number;
}

export interface VideoItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  youtubeId: string;
  thumbnail: string;
  duration: string;
  description: string;
  featured: boolean;
  date: string;
  order: number;
}

export interface SpeechItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  thumbnail: string;
  youtubeId?: string;
  description: string;
  content: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  order: number;
}

export interface Quote {
  id: string;
  text: string;
  author?: string;
  image: string;
  order: number;
}

export interface ContactInfo {
  address: string;
  phones: string[];
  emails: string[];
  mapEmbed: string;
  mapLat: number;
  mapLng: number;
  officeHours: string;
  socialLinks: SocialLink[];
}

export interface FooterData {
  logo: string;
  description: string;
  columns: FooterColumn[];
  copyright: string;
  bottomLinks: { label: string; href: string }[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface Settings {
  siteName: string;
  logo: string;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
  borderRadius: string;
  containerWidth: string;
  animationsEnabled: boolean;
  headerStyle: "transparent" | "solid" | "sticky";
  footerStyle: "dark" | "light";
  buttonStyle: "rounded" | "pill" | "square";
  cardStyle: "elevated" | "flat" | "bordered";
  maintenanceMode: boolean;
  cookieMessage: string;
}

export interface AboutData {
  title: string;
  subtitle: string;
  banner: string;
  sections: AboutSection[];
  seo: SEOData;
}

export interface AboutSection {
  id: string;
  title: string;
  content: string;
  image: string;
  order: number;
}

export interface JourneyData {
  title: string;
  subtitle: string;
  content: string;
  image: string;
  milestones: { id: string; title: string; description: string; icon: string }[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  location: string;
  thumbnail: string;
  description: string;
  featured: boolean;
}

export interface MediaFile {
  id: string;
  name: string;
  url: string;
  type: "image" | "video" | "document";
  folder: string;
  tags: string[];
  size: number;
  createdAt: string;
}

export interface MenuData {
  header: NavItem[];
  footer: NavItem[];
}

export interface AnalyticsData {
  visitors: { date: string; count: number }[];
  pageViews: { page: string; views: number }[];
  trafficSources: { source: string; percentage: number }[];
  popularPages: { page: string; views: number }[];
}

export interface UserData {
  id: string;
  username: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  avatar: string;
  lastLogin: string;
}

export interface DevelopmentWork {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  order: number;
  featured: boolean;
}

export interface VisionCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface VisionData {
  title: string;
  subtitle: string;
  cards: VisionCard[];
}

export interface CovidActivity {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface CovidData {
  title: string;
  subtitle: string;
  content: string;
  activities: CovidActivity[];
}

export interface SportsComplexData {
  title: string;
  subtitle: string;
  content: string;
  image: string;
  highlights: { id: string; title: string; description: string }[];
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  link?: string;
  active: boolean;
  order: number;
}

export interface PopupNotice {
  id: string;
  title: string;
  content: string;
  active: boolean;
  startDate?: string;
  endDate?: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  category: string;
  order: number;
}

export interface OfficeLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  mapEmbed?: string;
  order: number;
}

export interface HomepageBanner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link?: string;
  active: boolean;
  order: number;
}

export type DataKey =
  | "hero"
  | "settings"
  | "seo"
  | "footer"
  | "navigation"
  | "statistics"
  | "achievements"
  | "timeline"
  | "news"
  | "gallery"
  | "videos"
  | "speeches"
  | "testimonials"
  | "quotes"
  | "contact"
  | "about"
  | "journey"
  | "faq"
  | "events"
  | "media"
  | "analytics"
  | "users"
  | "development-works"
  | "vision"
  | "covid"
  | "sports-complex"
  | "announcements"
  | "popups"
  | "downloads"
  | "offices"
  | "banners";
