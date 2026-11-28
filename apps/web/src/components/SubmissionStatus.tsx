import { useState, useEffect } from 'preact/hooks';

interface Submission {
  id: string;
  person_name: string;
  person_code: string;
  status: 'Pending Review' | 'Approved' | 'Rejected' | 'Needs Changes';
  created_at: string;
  reviewed_at?: string;
  reviewer?: string;
  review_notes?: string;
  documents: Array<{ name: string; type: string; size: string }>;
}

export default function SubmissionStatus({ submissionId }: { submissionId: string }) {
  const [submission, setSubmission] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setSubmission({
        id: submissionId,
        person_name: 'Syed Ali Raza',
        person_code: 'NSP-001234',
        status: 'Approved',
        created_at: '2024-01-20',
        reviewed_at: '2024-01-25',
        reviewer: 'Admin User',
        review_notes: 'All documents verified. Lineage matches Branch 1 records.',
        documents: [
          { name: 'birth_certificate.pdf', type: 'Birth Certificate', size: '245 KB' },
          { name: 'family_tree.jpg', type: 'Family Tree Document', size: '1.2 MB' },
          { name: 'marriage_certificate.pdf', type: 'Marriage Certificate', size: '312 KB' },
        ],
      });
      setLoading(false);
    }, 300);
  }, [submissionId]);

  if (loading) return <div class="min-h-screen flex items-center justify-center"><div class="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;
  if (error || !submission) return <div class="min-h-screen flex items-center justify-center p-4"><div class="max-w-md mx-auto text-center card p-8"><h2 class="text-2xl font-bold text-red-600 mb-2">Submission Not Found</h2><p class="text-primary-600 mb-4">This submission could not be loaded.</p><a href="/submit/drafts" class="btn-primary">Back to Drafts</a></div></div>;

  const s = submission;

  return (
    <div class="min-h-screen bg-primary-50">
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/submit/drafts" class="btn-ghost text-sm">← Back</a>
          <h1 class="text-xl font-bold text-primary-900">Submission Status</h1>
        </div>
      </header>
      <main class="max-w-3xl mx-auto px-4 py-8">
        <header class="mb-8">
          <h1 class="text-2xl font-bold text-primary-900 mb-2">{submission.person_name}</h1>
          <p class="text-primary-600 font-mono">{submission.person_code}</p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="card p-6 text-center">
            <p class="text-sm text-primary-500 mb-1">Status</p>
            <span class={`text-2xl font-bold px-4 py-2 rounded-full ${s.status === 'Approved' ? 'bg-green-100 text-green-800' : s.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800' : s.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
              {s.status}
            </span>
          </div>
          <div class="card p-6 text-center">
            <p class="text-sm text-primary-500 mb-1">Submitted</p>
            <p class="text-2xl font-bold text-primary-900">{new Date(s.created_at).toLocaleDateString('en-GB')}</p>
          </div>
          <div class="card p-6 text-center">
            <p class="text-sm text-primary-500 mb-1">Reviewed</p>
            <p class="text-2xl font-bold text-primary-900">{s.reviewed_at ? new Date(s.reviewed_at).toLocaleDateString('en-GB') : '—'}</p>
          </div>
        </div>

        {s.review_notes && (
          <div class="card p-6 mb-8 border-l-4 border-green-500">
            <h3 class="font-semibold text-green-600 mb-2 flex items-center gap-2"><span>✅</span> Review Notes</h3>
            <p class="text-primary-700">{s.review_notes}</p>
            <p class="text-sm text-primary-500 mt-2">Reviewed by: {s.reviewer}</p>
          </div>
        )}

        <section class="card">
          <div class="p-6 border-b border-primary-100">
            <h2 class="text-lg font-semibold text-primary-900">Documents</h2>
          </div>
          <div class="divide-y divide-primary-100">
            {s.documents.map((doc: any, i: number) => (
              <div key={i} class="p-6 flex items-center justify-between hover:bg-primary-50">
                <div class="flex items-center gap-3">
                  <span class="text-2xl">📄</span>
                  <div>
                    <p class="font-medium text-primary-900">{doc.name}</p>
                    <p class="text-sm text-primary-500">{doc.type} • {doc.size}</p>
                  </div>
                </div>
                <button class="btn-ghost text-sm">View</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
