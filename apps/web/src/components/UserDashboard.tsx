import { useState, useEffect } from 'preact/hooks';

interface User {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  role: 'user' | 'admin' | 'verifier';
  created_at: string;
}

interface Submission {
  id: string;
  person_name: string;
  status: 'Pending Review' | 'Approved' | 'Rejected' | 'Needs Changes';
  created_at: string;
  reviewed_at?: string;
}

interface Certificate {
  id: string;
  person_name: string;
  certificate_id: string;
  status: 'Generated' | 'Verified' | 'Revoked';
  issued_at: string;
}

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState<User | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with Supabase auth + queries
    setTimeout(() => {
      setUser({
        id: '1',
        full_name: 'Syed Zaheen Akhtar',
        email: 'zaheen@example.com',
        role: 'user',
        created_at: '2024-01-15',
      });
      setSubmissions([
        { id: '1', person_name: 'Syed Ali Raza', status: 'Approved', created_at: '2024-01-20', reviewed_at: '2024-01-25' },
        { id: '2', person_name: 'Syeda Fatima', status: 'Pending Review', created_at: '2024-02-10' },
        { id: '3', person_name: 'Syed Hassan', status: 'Needs Changes', created_at: '2024-02-15', reviewed_at: '2024-02-18' },
      ]);
      setCertificates([
        { id: '1', person_name: 'Syed Ali Raza', certificate_id: 'SL-2024-001234', status: 'Verified', issued_at: '2024-01-26' },
        { id: '2', person_name: 'Syed Zaheen Akhtar', certificate_id: 'SL-2024-001235', status: 'Generated', issued_at: '2024-02-01' },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const tabs = [
    { key: 'overview', label: 'Overview', icon: '🏠' },
    { key: 'submissions', label: 'Submissions', icon: '📝' },
    { key: 'certificates', label: 'Certificates', icon: '📜' },
    { key: 'matrimony', label: 'Matrimony', icon: '💍' },
    { key: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  if (loading) {
    return <div class="min-h-screen flex items-center justify-center"><div class="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;
  }

  return (
    <div class="min-h-screen bg-primary-50">
      {/* Header */}
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 class="text-xl font-bold text-primary-900">My Dashboard</h1>
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-lg">
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            <span class="text-sm text-primary-600">{user?.full_name}</span>
          </div>
        </div>
      </header>

      <div class="max-w-7xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <nav class="flex flex-wrap gap-2 mb-8 border-b border-primary-100 pb-4" role="tablist">
          {tabs.map(tab => (
            <button
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              class={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-primary-600 text-white'
                  : 'text-primary-600 hover:bg-primary-50'
              }`}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </nav>

        {/* Tab Panels */}
        {activeTab === 'overview' && (
          <div class="space-y-6" role="tabpanel">
            {/* Stats Cards */}
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="card p-6">
                <p class="text-sm text-primary-500 mb-1">Total Submissions</p>
                <p class="text-3xl font-bold text-primary-900">3</p>
              </div>
              <div class="card p-6">
                <p class="text-sm text-primary-500 mb-1">Approved</p>
                <p class="text-3xl font-bold text-green-600">1</p>
              </div>
              <div class="card p-6">
                <p class="text-sm text-primary-500 mb-1">Pending</p>
                <p class="text-3xl font-bold text-yellow-600">1</p>
              </div>
              <div class="card p-6">
                <p class="text-sm text-primary-500 mb-1">Certificates</p>
                <p class="text-3xl font-bold text-primary-900">2</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div class="card">
              <div class="p-6 border-b border-primary-100">
                <h2 class="text-lg font-semibold text-primary-900">Recent Activity</h2>
              </div>
              <div class="divide-y divide-primary-100">
                {[
                  { action: 'Submitted new record', target: 'Syed Ali Raza', time: '2 days ago', type: 'submission' },
                  { action: 'Certificate generated', target: 'Syed Ali Raza', time: '5 days ago', type: 'certificate' },
                  { action: 'Matrimony profile created', target: 'Own profile', time: '1 week ago', type: 'matrimony' },
                  { action: 'Contact request sent', target: 'Syeda Fatima', time: '2 weeks ago', type: 'matrimony' },
                ].map((activity, i) => (
                  <div key={i} class="p-6 flex items-center gap-4 hover:bg-primary-50">
                    <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                      {activity.type === 'submission' && '📝'}
                      {activity.type === 'certificate' && '📜'}
                      {activity.type === 'matrimony' && '💍'}
                    </div>
                    <div class="flex-1">
                      <p class="font-medium text-primary-900">{activity.action}</p>
                      <p class="text-sm text-primary-500">{activity.target}</p>
                    </div>
                    <span class="text-sm text-primary-400">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div class="card p-6">
              <h2 class="text-lg font-semibold text-primary-900 mb-4">Quick Actions</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <a href="/submit" class="card p-4 text-center hover:bg-primary-50">
                  <span class="text-2xl mb-2 block">📝</span>
                  <p class="font-medium text-primary-900">Submit Record</p>
                  <p class="text-sm text-primary-500">Add new lineage entry</p>
                </a>
                <a href="/certificate/generate" class="card p-4 text-center hover:bg-primary-50">
                  <span class="text-2xl mb-2 block">📜</span>
                  <p class="font-medium text-primary-900">Generate Certificate</p>
                  <p class="text-sm text-primary-500">Get Shajra certificate</p>
                </a>
                <a href="/matrimony" class="card p-4 text-center hover:bg-primary-50">
                  <span class="text-2xl mb-2 block">💍</span>
                  <p class="font-medium text-primary-900">Matrimony</p>
                  <p class="text-sm text-primary-500">Find your match</p>
                </a>
                <a href="/toolkit" class="card p-4 text-center hover:bg-primary-50">
                  <span class="text-2xl mb-2 block">🛠️</span>
                  <p class="font-medium text-primary-900">Toolkit</p>
                  <p class="text-sm text-primary-500">Tasbeeh, Qibla, Duas</p>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'submissions' && (
          <div role="tabpanel">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-xl font-semibold text-primary-900">My Submissions</h2>
              <a href="/submit" class="btn-primary">New Submission</a>
            </div>
            <div class="card overflow-hidden">
              <table class="w-full">
                <thead class="bg-primary-50">
                  <tr class="text-left text-sm text-primary-500">
                    <th class="p-4">Person</th>
                    <th class="p-4">Status</th>
                    <th class="p-4">Submitted</th>
                    <th class="p-4">Reviewed</th>
                    <th class="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-primary-100">
                  {submissions.map(s => (
                    <tr key={s.id} class="hover:bg-primary-50">
                      <td class="p-4 font-medium text-primary-900">{s.person_name}</td>
                      <td class="p-4">
                        <span class={`px-3 py-1 rounded-full text-xs font-medium ${
                          s.status === 'Approved' ? 'bg-green-100 text-green-800' :
                          s.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800' :
                          s.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                      <td class="p-4 text-primary-600">{new Date(s.created_at).toLocaleDateString('en-GB')}</td>
                      <td class="p-4 text-primary-600">{s.reviewed_at ? new Date(s.reviewed_at).toLocaleDateString('en-GB') : '—'}</td>
                      <td class="p-4">
                        <a href={`/submit/${s.id}`} class="btn-ghost text-sm">View</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'certificates' && (
          <div role="tabpanel">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-xl font-semibold text-primary-900">My Certificates</h2>
              <a href="/certificate/generate" class="btn-primary">Generate New</a>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map(c => (
                <div key={c.id} class="card p-6 hover:bg-primary-50">
                  <div class="flex items-start justify-between mb-4">
                    <div>
                      <h3 class="font-semibold text-primary-900">{c.person_name}</h3>
                      <p class="text-sm text-primary-500 font-mono">{c.certificate_id}</p>
                    </div>
                    <span class={`px-3 py-1 rounded-full text-xs font-medium ${
                      c.status === 'Verified' ? 'bg-green-100 text-green-800' :
                      c.status === 'Generated' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {c.status}
                    </span>
                  </div>
                  <p class="text-sm text-primary-600 mb-4">Issued: {new Date(c.issued_at).toLocaleDateString('en-GB')}</p>
                  <div class="flex gap-3">
                    <a href={`/certificate/verify/${c.certificate_id}`} class="btn-primary text-sm flex-1">Verify</a>
                    <a href={`/certificate/preview/${c.certificate_id}`} class="btn-outline text-sm flex-1">Preview</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'matrimony' && (
          <div role="tabpanel">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-xl font-semibold text-primary-900">Matrimony</h2>
              <a href="/matrimony/create" class="btn-primary">Create Profile</a>
            </div>
            <div class="card p-6 text-center">
              <span class="text-4xl mb-3 block">💍</span>
              <h3 class="text-lg font-semibold text-primary-900 mb-2">Your Matrimony Profile</h3>
              <p class="text-primary-600 mb-4">Create your profile to find verified Sadat matches.</p>
              <a href="/matrimony/create" class="btn-primary">Create Profile</a>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div role="tabpanel">
            <div class="max-w-2xl mx-auto space-y-8">
              <section class="card p-6">
                <h2 class="text-lg font-semibold text-primary-900 mb-6">Profile Settings</h2>
                <form class="space-y-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-primary-700 mb-1">Full Name</label>
                      <input type="text" defaultValue={user?.full_name} class="input" />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-primary-700 mb-1">Email</label>
                      <input type="email" defaultValue={user?.email} class="input" />
                    </div>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-primary-700 mb-1">Avatar</label>
                    <input type="file" accept="image/*" class="input" />
                  </div>
                  <button type="submit" class="btn-primary">Save Changes</button>
                </form>
              </section>

              <section class="card p-6 border-l-4 border-red-500">
                <h2 class="text-lg font-semibold text-red-600 mb-4">Danger Zone</h2>
                <p class="text-primary-600 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                <button class="btn-outline text-red-600 border-red-300 hover:bg-red-50">Delete Account</button>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
