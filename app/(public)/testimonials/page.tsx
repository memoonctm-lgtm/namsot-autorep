import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { getAllTestimonials } from "@/data/testimonials";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { BookingCTASection } from "@/components/sections/BookingCTASection";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what our customers say about Namsot Auto Repairs.",
};

export default function TestimonialsPage() {
  const testimonials = getAllTestimonials();

  return (
    <>
      <PageHeader
        title="Customer Testimonials"
        description="Real reviews from drivers who trust us with their vehicles."
      />

      <section className="section-spacing">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.id} delay={index * 0.03}>
                <TestimonialCard testimonial={testimonial} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <BookingCTASection />
    </>
  );
}
