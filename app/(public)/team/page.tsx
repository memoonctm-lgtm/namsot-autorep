import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { getAllTeamMembers } from "@/data/team";
import { TeamCard } from "@/components/team/TeamCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { BookingCTASection } from "@/components/sections/BookingCTASection";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the skilled technicians and staff behind Namsot Auto Repairs.",
};

export default function TeamPage() {
  const members = getAllTeamMembers();

  return (
    <>
      <PageHeader
        title="Our Team"
        description="Skilled professionals dedicated to quality workmanship and exceptional customer service."
      />

      <section className="section-spacing">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member, index) => (
              <FadeIn key={member.id} delay={index * 0.05}>
                <TeamCard member={member} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <BookingCTASection />
    </>
  );
}
