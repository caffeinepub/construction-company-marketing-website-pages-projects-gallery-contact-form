import Section from '@/components/design/Section';
import TeamGrid from '@/components/about/TeamGrid';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { companyContent } from '@/content/companyContent';
import { Award, Shield, Users, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  useDocumentTitle('About');

  return (
    <>
      <Section className="bg-muted/30">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">About Us</h1>
          <p className="text-lg text-muted-foreground">
            Building trust and quality structures for over 25 years
          </p>
        </div>
      </Section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-6">Our Story</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-4">
              Founded in 1999, {companyContent.name} has grown from a small family-owned business to one of the region's most trusted construction companies. Our journey began with a simple mission: to deliver exceptional quality and service on every project, no matter the size.
            </p>
            <p className="mb-4">
              Over the past two decades, we've completed hundreds of residential and commercial projects, earning a reputation for reliability, craftsmanship, and integrity. Our team combines traditional building techniques with modern technology to ensure every project meets the highest standards.
            </p>
            <p>
              Today, we continue to serve our community with the same dedication and attention to detail that has defined us from the beginning. Every project is an opportunity to build lasting relationships and create structures that stand the test of time.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Our Values</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Quality First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We never compromise on quality. Every material, every detail, every finish is carefully selected and executed to exceed industry standards.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Safety Priority</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Safety is paramount on every job site. We maintain rigorous safety protocols and ensure all team members are properly trained and equipped.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Client Partnership</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We view every client as a partner. Open communication, transparency, and collaboration are at the heart of how we work.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We strive for excellence in every aspect of our work, from initial consultation to final walkthrough and beyond.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Certifications & Licenses</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold mb-2">Licensed & Insured</h3>
                  <p className="text-sm text-muted-foreground">
                    Fully licensed general contractor with comprehensive liability and workers' compensation insurance.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Industry Certifications</h3>
                  <p className="text-sm text-muted-foreground">
                    OSHA certified, EPA Lead-Safe certified, and members of the National Association of Home Builders.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Quality Standards</h3>
                  <p className="text-sm text-muted-foreground">
                    Adherent to all local building codes and industry best practices for construction excellence.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Warranty Protection</h3>
                  <p className="text-sm text-muted-foreground">
                    All work backed by comprehensive warranties and our commitment to customer satisfaction.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section className="bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Meet Our Team</h2>
          <TeamGrid />
        </div>
      </Section>
    </>
  );
}
