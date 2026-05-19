
import type {
  HeroConfig,
  ServiceItem,
  TestimonialItem,
  ContactConfig,
  FooterConfig,
  StatItem,
  SplitContentConfig,
  GalleryItem,
  EmbeddedMediaItem,
} from "@/types/content.types";

interface DemoConfig {
  hero: HeroConfig;

  services: ServiceItem[];

  testimonials: TestimonialItem[];

  contact: ContactConfig;

  footer: FooterConfig;
  
  stats: StatItem[];

  about: SplitContentConfig;

  gallery: GalleryItem[];

  mediaEmbeds: EmbeddedMediaItem[];
}

export const demoConfig: DemoConfig = {
  hero: {
    title:
      "Professional Websites Engine",

    subtitle:
      "Digital Baniye",

    description:
      "Reusable infrastructure for modern professional websites.",

    media: [
      {
        type: "image",
        src:
          "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
      },
    ],

    autoplay: true,

    intervalMs: 5000,

    cta: {
      label: "Book Appointment",
    },
  },

  services: [
    {
      title: "Professional UI",
      description:
        "Reusable component infrastructure.",
    },
    {
      title: "SEO Ready",
      description:
        "Structured metadata and optimization.",
    },
    {
      title: "Lead Generation",
      description:
        "Forms, CTAs and conversion flows.",
    },
  ],

  testimonials: [
    {
      name: "John Doe",
      role: "Founder",
      quote:
        "Amazing reusable architecture.",
    },
    {
      name: "Jane Smith",
      role: "Consultant",
      quote:
        "Very scalable engine setup.",
    },
  ],

  contact: {
    title: "Contact Us",
    description:
      "Get in touch with us today.",
    phone: "+91 9999999999",
    email: "hello@example.com",
    address: "Jaipur, Rajasthan",
  },

  footer: {
    description:
      "Reusable website infrastructure.",

    links: [
      {
        label: "Home",
        href: "#",
      },
    ],

    socials: [
      {
        platform: "LinkedIn",
        href: "#",
      },
    ],

    copyright:
      "© 2026 Digital Baniye",
  },
  stats: [
    {
      value: "25+",
      label: "Years Experience",
    },
    {
      value: "500+",
      label: "Seminars Delivered",
    },
    {
      value: "10K+",
      label: "Clients Served",
    },
    {
      value: "100%",
      label: "Professional Commitment",
    },
  ],
  about: {
    title:
      "About Digital Baniye Engine",

    description:
      "A scalable reusable infrastructure for building premium professional websites across industries.",

    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978",
  },

  gallery: [
    {
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72",
    },
  ],

  mediaEmbeds: [
    {
      title:
        "Professional Seminar",

      embedUrl:
        "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      title:
        "Client Insights",

      embedUrl:
        "https://www.youtube.com/embed/tgbNymZ7vqY",
    },
  ],
};