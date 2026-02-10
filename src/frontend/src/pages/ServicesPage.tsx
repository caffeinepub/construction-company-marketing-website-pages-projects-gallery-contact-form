import Section from '@/components/design/Section';
import ServicesGrid from '@/components/services/ServicesGrid';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { companyContent } from '@/content/companyContent';
import { CheckCircle2 } from 'lucide-react';

export default function ServicesPage() {
  useDocumentTitle('Services');

  return (
    <>
      <Section className="bg-muted/30">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">Our Services</h1>
          <p className="text-lg text-muted-foreground">
            From concept to completion, we provide comprehensive construction services to bring your vision to life.
          </p>
        </div>
      </Section>

      <Section>
        <ServicesGrid />
      </Section>

      <Section className="bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Our Process</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '1', title: 'Consultation', desc: 'We discuss your vision and requirements' },
              { step: '2', title: 'Planning', desc: 'Detailed project planning and design' },
              { step: '3', title: 'Execution', desc: 'Professional construction with quality materials' },
              { step: '4', title: 'Completion', desc: 'Final inspection and handover' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Why Choose Us</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              'Over 25 years of construction experience',
              'Licensed and fully insured',
              'Quality craftsmanship guaranteed',
              'On-time project completion',
              'Transparent pricing with no hidden fees',
              'Dedicated project management',
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
