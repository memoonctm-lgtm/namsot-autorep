import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { getAllGalleryItems } from "@/data/gallery";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View our shop, services, and automotive repair work at Namsot Auto Repairs.",
};

export default function GalleryPage() {
  const items = getAllGalleryItems();

  return (
    <>
      <PageHeader
        title="Gallery"
        description="A look inside our shop and the quality work we deliver every day."
      />

      <section className="section-spacing">
        <Container>
          <FadeIn>
            <GalleryGrid items={items} />
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
