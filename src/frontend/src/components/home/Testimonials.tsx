import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { companyContent } from '@/content/companyContent';
import CardGrid from '@/components/design/CardGrid';

export default function Testimonials() {
  return (
    <CardGrid>
      {companyContent.testimonials.map((testimonial, index) => (
        <Card key={index} className="h-full">
          <CardContent className="pt-6">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
            <div>
              <p className="font-semibold">{testimonial.author}</p>
              <p className="text-sm text-muted-foreground">{testimonial.project}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </CardGrid>
  );
}
