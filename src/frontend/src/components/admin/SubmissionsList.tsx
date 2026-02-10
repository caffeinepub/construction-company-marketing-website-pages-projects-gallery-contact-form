import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ContactSubmission } from '@/backend';
import { Mail, Phone, Calendar } from 'lucide-react';

interface SubmissionsListProps {
  submissions: ContactSubmission[];
  selectedId: bigint | null;
  onSelect: (id: bigint) => void;
}

export default function SubmissionsList({ submissions, selectedId, onSelect }: SubmissionsListProps) {
  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (submissions.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No submissions yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {submissions.map((submission) => (
        <Card
          key={submission.id.toString()}
          className={`cursor-pointer transition-all hover:shadow-md ${
            selectedId?.toString() === submission.id.toString() ? 'ring-2 ring-primary' : ''
          }`}
          onClick={() => onSelect(submission.id)}
        >
          <CardHeader>
            <CardTitle className="text-lg">{submission.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>{submission.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>{submission.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(submission.timestamp)}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
