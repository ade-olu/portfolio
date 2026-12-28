import { findProject } from "~/data/projects";

// The project a page is about, with its page title and share preview set from it
export function useProjectPage(slug: ProjectSlug) {
  const project = findProject(slug);
  usePageSeo({
    title: project.title,
    description: project.description,
    image: slug,
  });
  return project;
}
