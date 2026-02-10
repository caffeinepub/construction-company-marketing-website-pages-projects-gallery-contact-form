import { useNavigate } from '@tanstack/react-router';
import Hero from '@/components/home/Hero';
import Section from '@/components/design/Section';
import CardGrid from '@/components/design/CardGrid';
import ServiceCard from '@/components/services/ServiceCard';
import ProjectCard from '@/components/projects/ProjectCard';
import Testimonials from '@/components/home/Testimonials';
import { Button } from '@/components/ui/button';
import { companyContent } from '@/content/companyContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  useDocumentTitle('Home');
  const navigate = useNavigate();

  const featuredServices = companyContent.services.slice(0, 6);
  const featuredProjects = companyContent.projects.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Services Summary */}
      <Section className="bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive construction solutions tailored to your needs
          </p>
        </div>
        <CardGrid>
          {featuredServices.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </CardGrid>
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" onClick={() => navigate({ to: '/services' })}>
            View All Services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See the quality and craftsmanship we bring to every project
          </p>
        </div>
        <CardGrid>
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              summary={project.summary}
              category={project.category}
              image={project.images[0]}
              onClick={() => navigate({ to: '/projects' })}
            />
          ))}
        </CardGrid>
        <div className="text-center mt-12">
          <Button size="lg" onClick={() => navigate({ to: '/projects' })}>
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>
        <Testimonials />
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get in touch with us today for a free consultation and quote. Let's build something amazing together.
          </p>
          <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
            Get Free Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </Section>
    </>
  );
}
