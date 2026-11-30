import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { Footer } from "@/components/footer";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/data/projects";
import { AuroraBackground } from "@/components/aurora-background";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function Projects() {
  return (
    <AuroraBackground>
      <PageTitle
        title="Portfolio"
        subtitle="A collection of my internship work, startup ideas, and side projects. Click inside for a detailed case study of each project, from ideation to launch."
      />
      {/* Leave out `content`: a component can't be sent to the client. */}
      <ProjectList
        projects={projects.map(({ slug, title, description, image, link, tools }) => ({
          slug,
          title,
          description,
          image,
          link,
          tools,
        }))}
      />
      <Footer />
    </AuroraBackground>
  );
}
