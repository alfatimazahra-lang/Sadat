import { useState, useEffect } from 'preact/hooks';

interface Profile {
  id: string;
  person_code: string;
  full_name: string;
  full_name_ur: string;
  sadat_generation: number;
  branch_id: number;
  age: number;
  gender: 'Male' | 'Female';
  city: string;
  country: string;
  education: string;
  profession: string;
  marital_status: 'Never Married' | 'Divorced' | 'Widowed';
  height: string;
  about: string;
  preferences: {
    age_min: number;
    age_max: number;
    city: string;
    education: string;
    branch: string;
  };
  wali?: {
    name: string;
    relation: string;
    verified: boolean;
  };
  photos: string[];
  is_verified: boolean;
  created_at: string;
}

export default function MatrimonyProfile({ profileId }: { profileId: string }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactMessage, setContactMessage] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      try {
        // Mock data for now - replace with Supabase fetch
        const mockProfile: Profile = {
          id: profileId,
          person_code: 'NSP-100218',
          full_name: 'Syed Zaheen Akhtar (Ravish)',
          full_name_ur: 'سید ذہین اختر (روش)',
          sadat_generation: 40,
          branch_id: 12,
          age: 32,
          gender: 'Male',
          city: 'Lucknow',
          country: 'India',
          education: 'B.Tech Computer Science',
          profession: 'Software Engineer',
          marital_status: 'Never Married',
          height: '5\'10"',
          about: 'Looking for a practicing Shia partner who values family and deen. I work as a software engineer and enjoy reading Islamic history.',
          preferences: {
            age_min: 25,
            age_max: 35,
            city: 'Any',
            education: 'Graduate or above',
            branch: 'Any',
          },
          wali: {
            name: 'Syed Ahmed (Father)',
            relation: 'Father',
            verified: true,
          },
          photos: ['/placeholder1.jpg', '/placeholder2.jpg'],
          is_verified: true,
          created_at: '2024-01-15',
        };
        setProfile(mockProfile);
      } catch (e) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [profileId]);

  const handleContactRequest = async () => {
    // In production: call Supabase to create contact request
    alert('Contact request sent! Wali will be notified for approval.');
    setShowContactModal(false);
  };

  if (loading) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-primary-50">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mx-auto"></div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-primary-50 p-4">
        <div class="max-w-md mx-auto text-center card p-8">
          <h2 class="text-2xl font-bold text-red-600 mb-2">Profile Not Found</h2>
          <p class="text-primary-600 mb-4">This profile could not be loaded.</p>
          <a href="/matrimony" class="btn-primary">Back to Browse</a>
        </div>
      </div>
    );
  }

  const p = profile;
  const currentPhoto = p.photos[photoIndex] || '/placeholder.jpg';

  return (
    <div class="min-h-screen bg-primary-50">
      {/* Header */}
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/matrimony" class="btn-ghost text-sm">← Back to Browse</a>
          <div class="flex items-center gap-3">
            <span class="text-sm text-primary-500">Profile ID: {p.person_code}</span>
            {p.is_verified && <span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">✓ Verified</span>}
          </div>
        </div>
      </header>

      <main class="max-w-4xl mx-auto px-4 py-8">
        <div class="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Photo & Basic Info */}
          <aside class="lg:col-span-1 space-y-6">
            {/* Photo Gallery */}
            <div class="card overflow-hidden">
              <div class="relative h-64 bg-primary-100">
                {p.photos.length > 0 ? (
                  <img 
                    src={p.photos[photoIndex]} 
                    alt={p.full_name} 
                    class="w-full h-full object-cover"
                  />
                ) : (
                  <div class="w-full h-full flex items-center justify-center text-primary-400 text-6xl">
                    👤
                  </div>
                )}
                {p.photos.length > 1 && (
                  <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {p.photos.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPhotoIndex(i)}
                        class={`w-2 h-2 rounded-full transition-colors ${photoIndex === i ? 'bg-primary-600' : 'bg-white/50 hover:bg-white'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Verification Badge */}
            <div class="card p-4">
              <h3 class="font-semibold text-primary-900 mb-3">Verification Status</h3>
              <div class="flex items-center gap-2 text-green-600">
                <span class="text-xl">✓</span>
                <span class="font-medium">Verified Sadat Lineage</span>
              </div>
              <p class="text-sm text-primary-500 mt-2">Sadat Generation: {p.sadat_generation} • Branch: {p.branch_id}</p>
            </div>

            {/* Wali Info */}
            {p.wali && (
              <div class="card p-4 border-l-4 border-primary-600">
                <h3 class="font-semibold text-primary-900 mb-2 flex items-center gap-2">
                  <span class="text-lg">🛡️</span> Wali / Guardian
                </h3>
                <p class="font-medium text-primary-900">{p.wali.name}</p>
                <p class="text-sm text-primary-500">Relation: {p.wali.relation}</p>
                <div class="flex items-center gap-1 mt-2">
                  {p.wali.verified ? (
                    <span class="text-green-600 text-sm flex items-center gap-1">✓ Verified</span>
                  ) : (
                    <span class="text-yellow-600 text-sm flex items-center gap-1">⏳ Pending Verification</span>
                  )}
                </div>
              </div>
            )}

            {/* Contact Button */}
            <button 
              onClick={() => setShowContactModal(true)} 
              class="btn-primary w-full py-3 text-lg"
            >
              💬 Send Contact Request
            </button>

            {/* Report Button */}
            <button class="btn-ghost w-full text-red-600 hover:bg-red-50">
              🛡️ Report Profile
            </button>
          </aside>

          {/* Right Column - Details */}
          <div class="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <header class="card p-6">
              <div class="flex flex-wrap items-center gap-4 mb-4">
                <h1 class="text-3xl font-bold text-primary-900">{p.full_name}</h1>
                <p class="font-urdu text-xl text-primary-600">{p.full_name_ur}</p>
              </div>
              <div class="flex flex-wrap gap-4 text-sm text-primary-600">
                <span class="bg-primary-100 text-primary-800 px-3 py-1 rounded-full">{p.age} years</span>
                <span class="bg-primary-100 text-primary-800 px-3 py-1 rounded-full">{p.gender}</span>
                <span class="bg-primary-100 text-primary-800 px-3 py-1 rounded-full">{p.marital_status}</span>
                <span class="bg-primary-100 text-primary-800 px-3 py-1 rounded-full">{p.height}</span>
                <span class="bg-primary-100 text-primary-800 px-3 py-1 rounded-full">{p.city}, {p.country}</span>
              </div>
            </header>

            {/* About */}
            <section class="card p-6">
              <h2 class="text-lg font-semibold text-primary-900 mb-3 flex items-center gap-2">
                <span class="text-lg">📝</span> About Me
              </h2>
              <p class="text-primary-700 leading-relaxed whitespace-pre-line">{p.about}</p>
            </section>

            {/* Education & Profession */}
            <section class="card p-6">
              <h2 class="text-lg font-semibold text-primary-900 mb-4 flex items-center gap-2">
                <span class="text-lg">🎓</span> Education & Career
              </h2>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <dt class="text-primary-500">Education</dt>
                <dd class="font-medium">{p.education}</dd>
                <dt class="text-primary-500">Profession</dt>
                <dd class="font-medium">{p.profession}</dd>
              </dl>
            </section>

            {/* Preferences */}
            <section class="card p-6">
              <h2 class="text-lg font-semibold text-primary-900 mb-4 flex items-center gap-2">
                <span class="text-lg">💫</span> Partner Preferences
              </h2>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <dt class="text-primary-500">Age Range</dt>
                <dd class="font-medium">{p.preferences.age_min} - {p.preferences.age_max} years</dd>
                <dt class="text-primary-500">Preferred City</dt>
                <dd class="font-medium">{p.preferences.city}</dd>
                <dt class="text-primary-500">Education</dt>
                <dd class="font-medium">{p.preferences.education}</dd>
                <dt class="text-primary-500">Branch</dt>
                <dd class="font-medium">{p.preferences.branch}</dd>
              </dl>
            </section>

            {/* Lineage Info */}
            <section class="card p-6 border-l-4 border-gold-500">
              <h2 class="text-lg font-semibold text-primary-900 mb-3 flex items-center gap-2">
                <span class="text-lg">🌳</span> Lineage Information
              </h2>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Person Code</dt>
                <dd class="font-mono font-medium">{p.person_code}</dd>
                <dt class="text-primary-500">Sadat Generation</dt>
                <dd class="font-medium">{p.sadat_generation}</dd>
                <dt class="text-primary-500">Branch</dt>
                <dd class="font-medium">Branch {p.branch_id}</dd>
                <dt class="text-primary-500">Verified</dt>
                <dd class="font-medium text-green-600">✓ Yes</dd>
                <dt class="text-primary-500">Profile Created</dt>
                <dd class="font-medium">{new Date(p.created_at).toLocaleDateString('en-GB')}</dd>
              </dl>
            </section>

            {/* Actions */}
            <div class="flex gap-4 pt-4 border-t border-primary-100">
              <button class="btn-primary flex-1 py-3" onClick={() => setShowContactModal(true)}>
                💬 Send Contact Request
              </button>
              <button class="btn-outline flex-1 py-3">
                ❤️ Express Interest
              </button>
              <button class="btn-ghost py-3">
                🔖 Save Profile
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Contact Request Modal */}
      {showContactModal && (
        <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div class="bg-white rounded-2xl max-w-md w-full p-6">
            <div class="flex justify-between items-center mb-4">
              <h2 class="text-xl font-bold text-primary-900">Send Contact Request</h2>
              <button onClick={() => setShowContactModal(false)} class="text-primary-400 hover:text-primary-600 text-2xl">×</button>
            </div>
            <p class="text-primary-600 mb-4">Your request will be sent to the Wali for approval.</p>
            <textarea
              value={contactMessage}
              onChange={e => setContactMessage(e.target.value)}
              placeholder="Introduce yourself and mention why you're interested..."
              rows={4}
              class="input mb-4"
            />
            <div class="flex gap-3">
              <button onClick={() => setShowContactModal(false)} class="btn-outline flex-1">Cancel</button>
              <button onClick={handleContactRequest} class="btn-primary flex-1">Send Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
