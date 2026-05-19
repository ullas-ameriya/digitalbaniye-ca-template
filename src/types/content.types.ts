export interface CTAConfig {
  label: string;
  href?: string;
}

export interface HeroMediaItem {
  type: "image" | "video";

  src: string;

  poster?: string;
}

export interface HeroConfig {
  title: string;

  subtitle?: string;

  description?: string;

  media: HeroMediaItem[];

  autoplay?: boolean;

  intervalMs?: number;

  cta?: CTAConfig;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
}

export interface TestimonialItem {
  name: string;
  role?: string;
  quote: string;
}

export interface ContactConfig {
  title: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
  mapEmbedUrl?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  href: string;
}

export interface FooterConfig {
  description?: string;

  links?: FooterLink[];

  socials?: SocialLink[];

  copyright?: string;
}

export interface StatItem {
  label: string;

  value: string;
}

export interface SplitContentConfig {
  title: string;

  description: string;

  image: string;

  reverse?: boolean;
}

export interface GalleryItem {
  image: string;

  title?: string;
}

export interface EmbeddedMediaItem {
  title?: string;

  embedUrl: string;
}

export interface PublicationItem {
  title: string;

  subtitle?: string;

  image: string;

  href?: string;
}

export interface FAQItem {
  question: string;

  answer: string;
}

export interface AuthorityItem {
  name: string;
}