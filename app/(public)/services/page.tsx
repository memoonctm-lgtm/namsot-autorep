import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { getAllServices } from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { BookingCTASection } from "@/components/sections/BookingCTASection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Complete automotive repair and maintenance services — oil changes, brakes, diagnostics, tires, and more.",
};

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <>
      <PageHeader
        title="Our Services"
        description="Professional automotive repair and maintenance for every need. Quality parts, skilled technicians, and honest recommendations."
      />

      <section className="section-spacing">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service.slug} delay={index * 0.03}>
                <ServiceCard service={service} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <BookingCTASection />
    </>
  );
}
