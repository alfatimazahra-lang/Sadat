import { useState, useEffect } from 'preact/hooks';

interface Draft {
  id: string;
  person_name: string;
  person_code: string;
  step: number;
  updated_at: string;
  status: 'Draft' | 'Submitted';
}

export default function SubmitDrafts() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with Supabase query
    setTimeout(() => {
      setDrafts([
        { id: '1', person_name: 'Syed Ali Raza', person_code: 'NSP-001234', step: 3, updated_at: '2024-01-20', status: 'Draft' },
        { id: '2', person_name: 'Syeda Fatima', person_code: 'NSP-001235', step: 1, updated_at: '2024-02-10', status: 'Draft' },
        { id: '3', person_name: 'Syed Hassan', person_code: 'NSP-001236', step: 4, updated_at: '2024-02-15', status: 'Submitted' },
      ]);
      setLoading(false);
    }, 300);
  }, []);

  if (loading) return <div class="min-h-screen flex items-center justify-center"><div class="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;

  return (
    <div class="min-h-screen bg-primary-50">
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 class="text-xl font-bold text-primary-900">My Drafts</h1>
          <a href="/submit" class="btn-primary">New Submission</a>
        </div>
      </header>
      <main class="max-w-3xl mx-auto px-4 py-8">
        {drafts.length === 0 ? (
          <div class="card p-12 text-center">
            <span class="text-4xl mb-4 block">📝</span>
            <h2 class="text-xl font-bold text-primary-900 mb-2">No Drafts Yet</h2>
            <p class="text-primary-600 mb-6">Start your first submission draft.</p>
            <a href="/submit" class="btn-primary">Start New Submission</a>
          </div>
        ) : (
          <div class="space-y-4">
            {drafts.map(draft => (
              <article key={draft.id} class="card p-6 hover:bg-primary-50">
                <div class="flex items-center justify-between">
                  <div>
                    <h3 class="font-semibold text-primary-900">{draft.person_name}</h3>
                    <p class="text-sm text-primary-500 font-mono">{draft.person_code}</p>
                  </div>
                  <div class="flex items-center gap-4">
                    <span class={`px-3 py-1 rounded-full text-xs font-medium ${draft.status === 'Submitted' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {draft.status}
                    </span>
                    <span class="text-sm text-primary-500">Step {draft.step}/4</span>
                    <span class="text-sm text-primary-400">Updated: {new Date(draft.updated_at).toLocaleDateString('en-GB')}</span>
                    <a href={`/submit`} class="btn-primary text-sm">
                      {draft.status === 'Submitted' ? 'View' : 'Continue'}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
