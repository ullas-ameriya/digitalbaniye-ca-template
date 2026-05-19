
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
  AuthorityItem,
  PublicationItem,
  FAQItem,
} from "@/types/content.types";

interface TemplateConfig {
  hero: HeroConfig;

  services: ServiceItem[];

  testimonials: TestimonialItem[];

  contact: ContactConfig;

  footer: FooterConfig;
  
  stats: StatItem[];

  about: SplitContentConfig;

  gallery: GalleryItem[];

  mediaEmbeds: EmbeddedMediaItem[];

  authorityStrip: AuthorityItem[];

  publications: PublicationItem[];

  faq: FAQItem[];
}

export const templateConfig: TemplateConfig = {
  hero: {
    title:
      "CA Website Template",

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
      "© 2026 Digital Baniye CA Template. All rights reserved.",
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
      "About Digital Baniye CA Template",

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

  authorityStrip: [
    {name: "FCA"},
    {name: "CS" },
    {name: "CWA"},
    {name: "LL.B." },
    {name: "Ph.D." },
    {name: "DISA(ICAI)" },
    {name: "DIRM" },
  ],

  publications: [
    {
      title: "GST Made Easy",

      subtitle:
        "Taxmann Publication",

      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da",
    },

    {
      title:
        "GST Law and Practice",

      subtitle:
        "Taxmann Publication",

      image:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    },

    {
      title:
        "How to Reply to Notices on ITC in GST",

      subtitle:
        "Professional GST Reference",

      image:
        "https://images.unsplash.com/photo-1516979187457-637abb4f9353",
    },
  ],

  faq: [
    {
      question:
        "Do you handle GST litigation matters?",

      answer:
        "Yes. We provide expert representation and litigation support for GST-related matters including notices, appeals and tribunal representation.",
    },

    {
      question:
        "Do you provide advisory services for businesses?",

      answer:
        "Yes. We assist businesses with compliance strategy, tax planning and corporate advisory.",
    },

    {
      question:
        "Can consultations be scheduled online?",

      answer:
        "Yes. Consultations can be scheduled both online and offline.",
    },
  ],
};