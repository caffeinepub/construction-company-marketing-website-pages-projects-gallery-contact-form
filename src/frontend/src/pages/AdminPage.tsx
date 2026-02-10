import { useState } from 'react';
import Section from '@/components/design/Section';
import AdminGuard from '@/components/admin/AdminGuard';
import SubmissionsList from '@/components/admin/SubmissionsList';
import SubmissionDetail from '@/components/admin/SubmissionDetail';
import LoginButton from '@/components/auth/LoginButton';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useListContactSubmissions, useGetContactSubmission } from '@/hooks/useAdminContactSubmissions';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';

function AdminContent() {
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const { data: submissions, isLoading, isError, error } = useListContactSubmissions();
  const { data: selectedSubmission } = useGetContactSubmission(selectedId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          {error?.message || 'Failed to load submissions. Please try again.'}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <h2 className="text-2xl font-bold mb-6">Contact Submissions</h2>
        <SubmissionsList
          submissions={submissions || []}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>

      <div>
        {selectedSubmission ? (
          <>
            <h2 className="text-2xl font-bold mb-6">Submission Details</h2>
            <SubmissionDetail submission={selectedSubmission} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">Select a submission to view details</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminPage() {
  useDocumentTitle('Admin');

  return (
    <AdminGuard>
      <Section className="bg-muted/30">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Admin Panel</h1>
            <p className="text-muted-foreground">Manage contact form submissions</p>
          </div>
          <LoginButton />
        </div>
      </Section>

      <Section>
        <AdminContent />
      </Section>
    </AdminGuard>
  );
}
