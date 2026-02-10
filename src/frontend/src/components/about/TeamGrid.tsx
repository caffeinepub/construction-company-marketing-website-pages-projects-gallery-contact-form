import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import CardGrid from '@/components/design/CardGrid';
import { companyContent } from '@/content/companyContent';

export default function TeamGrid() {
  return (
    <CardGrid>
      {companyContent.team.map((member, index) => (
        <Card key={index} className="text-center">
          <CardHeader>
            <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl font-bold text-primary">
                {member.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <CardTitle>{member.name}</CardTitle>
            <CardDescription>{member.role}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{member.bio}</p>
          </CardContent>
        </Card>
      ))}
    </CardGrid>
  );
}
