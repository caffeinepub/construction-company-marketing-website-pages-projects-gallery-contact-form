import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ContactSubmission } from '@/backend';
import { Mail, Phone, Calendar, Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface SubmissionDetailProps {
  submission: ContactSubmission;
}

export default function SubmissionDetail({ submission }: SubmissionDetailProps) {
  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const serviceTypeLabels: Record<string, string> = {
    webDevelopment: 'Residential Construction',
    digitalMarketing: 'Commercial Construction',
    seoOptimization: 'Renovation & Remodeling',
    consulting: 'Project Consultation',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">{submission.name}</CardTitle>
        <CardDescription>Submission ID: {submission.id.toString()}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>Email</span>
            </div>
            <p className="text-sm">{submission.email}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>Phone</span>
            </div>
            <p className="text-sm">{submission.phone}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              <span>Service Requested</span>
            </div>
            <Badge variant="secondary">
              {serviceTypeLabels[submission.serviceRequested] || submission.serviceRequested}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>Submitted</span>
            </div>
            <p className="text-sm">{formatDate(submission.timestamp)}</p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium">Project Details</h3>
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <p className="text-sm whitespace-pre-wrap">{submission.message}</p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
