import { useState } from 'react';
import Section from '@/components/design/Section';
import CardGrid from '@/components/design/CardGrid';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectDetailDialog from '@/components/projects/ProjectDetailDialog';
import ProjectsFilter from '@/components/projects/ProjectsFilter';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { companyContent } from '@/content/companyContent';

export default function ProjectsPage() {
  useDocumentTitle('Projects');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof companyContent.projects[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const categories = ['All', ...Array.from(new Set(companyContent.projects.map((p) => p.category)))];

  const filteredProjects =
    activeCategory === 'All'
      ? companyContent.projects
      : companyContent.projects.filter((p) => p.category === activeCategory);

  const handleProjectClick = (project: typeof companyContent.projects[0]) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  return (
    <>
      <Section className="bg-muted/30">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">Our Projects</h1>
          <p className="text-lg text-muted-foreground">
            Explore our portfolio of completed projects showcasing our commitment to quality and excellence.
          </p>
        </div>
      </Section>

      <Section>
        <div className="mb-8">
          <ProjectsFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        <CardGrid>
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              summary={project.summary}
              category={project.category}
              image={project.images[0]}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </CardGrid>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No projects found in this category.</p>
          </div>
        )}
      </Section>

      <ProjectDetailDialog
        project={selectedProject}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
