import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import { getBlogPosts, getCourses, getTestimonials } from "@/lib/data";
import GlobalClassroomView from "./GlobalClassroomView";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Global Classroom",
  description: "MOOCs, learner testimonials and blog posts by Prof. Sameer Sahasrabudhe.",
};

export default async function GlobalClassroomPage() {
  const [courses, testimonials, blogPosts] = await Promise.all([
    getCourses(),
    getTestimonials(),
    getBlogPosts(3),
  ]);

  return (
    <SiteShell>
      <GlobalClassroomView courses={courses} testimonials={testimonials} blogPosts={blogPosts} />
    </SiteShell>
  );
}
