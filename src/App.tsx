// import {
//   useState,
// } from "react";

import { Navbar } from "@/components/layout/Navbar";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

import { SEO } from "@/components/common/SEO";
import { FadeIn } from "@/components/common/FadeIn";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { FloatingCallButton } from "@/components/common/FloatingCallButton";

import { templateConfig } from "./config/template.config";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ContactSection } from "./components/sections/ContactSection";

import {
  Toaster,
} from "sonner";

import { TestimonialsSection } from "./components/sections/TestimonialsSection";
import { Footer } from "./components/layout/Footer";

import { StatsSection } from "@/components/sections/StatsSection";
import { SplitContentSection } from "@/components/sections/SplitContentSection";
import { MediaGallerySection } from "@/components/sections/MediaGallerySection";
import { EmbeddedMediaSection } from "@/components/sections/EmbeddedMediaSection";
import { useAutoModal } from "@/hooks/useAutoModal";

import { AuthorityStripSection } from "@/components/sections/AuthorityStripSection";

import { PublicationsSection } from "@/components/sections/PublicationsSection";

import { FAQSection } from "@/components/sections/FAQSection";

import { CTASection } from "@/components/sections/CTASection";

const navItems = [
  {
    label: "Home",
    href: "#",
  },
  {
    label: "Services",
    href: "#",
  },
  {
    label: "About",
    href: "#",
  },
  {
    label: "Contact",
    href: "#",
  },
];

function App() {
  const {
    open,
    setOpen,
    closeModal,
  } = useAutoModal(12000);

  return (
    <>
      <SEO
        title="Digital Baniye CA Template"
        description="Reusable website CA Template"
      />

      <Navbar
        logo="CA Template"
        logoImage="logo.jpeg"
        items={navItems}
        onCtaClick={() =>
          setOpen(true)
        }
      />

      <main>
        <HeroSection
          config={templateConfig.hero}
          onCTA={() => setOpen(true)}
        />
        <Section>          
          <StatsSection
            items={templateConfig.stats}
          />

          <AuthorityStripSection
            items={
              templateConfig.authorityStrip
            }
          />

          <SplitContentSection
            config={templateConfig.about}
          />

          <ServicesSection
            title="Our Services"
            items={templateConfig.services}
          />

          <PublicationsSection
            items={
              templateConfig.publications
            }
          />

          <MediaGallerySection
            title="Gallery"
            items={templateConfig.gallery}
          />

          <EmbeddedMediaSection
            title="Featured Videos"
            items={
              templateConfig.mediaEmbeds
            }
          />

          <TestimonialsSection
            title="What Our Clients Say"
            items={
              templateConfig.testimonials
            }
          />

          <FAQSection
            items={templateConfig.faq}
          />

          <CTASection
            title="Need Expert GST & Tax Guidance?"
            description="Schedule a consultation with Arpit Haldia for professional GST, taxation and compliance advisory."
            buttonLabel="Book Consultation"
            onClick={() => setOpen(true)}
          />

          <ContactSection
            config={templateConfig.contact}
          />
          <Container>
            <FadeIn>
              <Card className="space-y-6 p-8">
                <h1
                  className="
                    text-4xl
                    font-bold
                  "
                >
                  Digital Baniye CA Template
                </h1>

                <p
                  className="
                    text-(--color-muted)
                  "
                >
                  Reusable infrastructure
                  for professional
                  websites.
                </p>

                <Input placeholder="Your name" />

                <Textarea placeholder="Your message" />

                <div
                  className="
                    flex
                    gap-4
                  "
                >
                  <Button
                    onClick={() =>
                      setOpen(true)
                    }
                  >
                    Open Modal
                  </Button>

                  <Button variant="outline">
                    Secondary Action
                  </Button>
                </div>
              </Card>
            </FadeIn>            
            </Container>            
        </Section>
        <Footer config={templateConfig.footer} />
      </main>

      <FloatingWhatsApp phone="919999999999" />

      <FloatingCallButton phone="+919999999999" />

      <Modal
        open={open}
        onClose={closeModal}
        title="Book Appointment"
      >
        <div className="space-y-4">
          <Input placeholder="Full Name" />

          <Input placeholder="Phone Number" />

          <Textarea placeholder="Message" />

          <Button fullWidth>
            Submit
          </Button>
        </div>
      </Modal>

      <Toaster />
    </>
  );
}

export default App;