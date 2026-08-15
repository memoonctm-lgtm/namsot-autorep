import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { getAllFAQItems } from "@/data/faq";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { FadeIn } from "@/components/motion/FadeIn";
import { BookingCTASection } from "@/components/sections/BookingCTASection";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about automotive repair and our services.",
};

export default function FAQPage() {
  const items = getAllFAQItems();

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Answers to common questions about our services, scheduling, and vehicle maintenance."
      />

      <section className="section-spacing">
        <Container size="md">
          <FadeIn>
            <FAQAccordion items={items} />
          </FadeIn>
        </Container>
      </section>

      <BookingCTASection />
    </>
  );
}
