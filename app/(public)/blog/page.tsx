import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { getAllBlogPosts } from "@/data/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Automotive tips, maintenance guides, and industry insights from Namsot Auto Repairs.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <PageHeader
        title="Blog & News"
        description="Expert tips and guides to help you maintain your vehicle and stay safe on the road."
      />

      <section className="section-spacing">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {posts.map((post, index) => (
              <FadeIn key={post.slug} delay={index * 0.05}>
                <BlogCard post={post} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
