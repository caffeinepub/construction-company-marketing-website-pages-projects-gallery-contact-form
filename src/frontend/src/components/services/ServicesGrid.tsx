import ServiceCard from './ServiceCard';
import CardGrid from '@/components/design/CardGrid';
import { companyContent } from '@/content/companyContent';

export default function ServicesGrid() {
  return (
    <CardGrid>
      {companyContent.services.map((service, index) => (
        <ServiceCard
          key={index}
          title={service.title}
          description={service.description}
          icon={service.icon}
        />
      ))}
    </CardGrid>
  );
}
