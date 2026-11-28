import { useState, useEffect } from 'preact/hooks';

export default function MatrimonyEdit() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load existing profile from localStorage or Supabase
    setTimeout(() => {
      setProfile({
        full_name: 'Syed Zaheen Akhtar',
        full_name_ur: 'سید ذہین اختر',
        gender: 'Male',
        date_of_birth: '1992-05-15',
        age: 32,
        height: "5'10\"",
        city: 'Lucknow',
        country: 'India',
        branch_id: '12',
        sadat_generation: 40,
        education: "Bachelor's",
        profession: 'Software Engineer',
        income: '10-20 Lakh',
        father_name: 'Syed Ahmed',
        mother_name: 'Syeda Fatima',
        siblings: 2,
        family_type: 'Joint',
        sect: 'Shia Ithna Ashari',
        prayers: 'Regular',
        fasting: 'Regular',
        pref_age_min: 25,
        pref_age_max: 35,
        pref_city: 'Any',
        pref_education: 'Graduate or above',
        pref_branch: 'Any',
        pref_profession: 'Any',
        wali_name: 'Syed Ahmed',
        wali_relation: 'Father',
        wali_phone: '+91 98765 43210',
        wali_email: 'ahmed@email.com',
        about: 'Looking for a practicing Shia partner who values family and deen.',
      });
      setLoading(false);
    }, 300);
  }, []);

  const [formData, setFormData] = useState<any>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedState, setSavedState] = useState(false);

  useEffect(() => {
    if (profile) setFormData({ ...profile });
  }, [profile]);

  const updateField = (field: string, value: any) => {
    setFormData(d => ({ ...d, [field]: value }));
  };

  const handleSave = async (e: Event) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaved(true);
    setSaving(false);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <div class="min-h-screen flex items-center justify-center"><div class="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div></div>;

  return (
    <div class="min-h-screen bg-primary-50">
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/matrimony" class="btn-ghost text-sm">← Back</a>
          <h1 class="text-xl font-bold text-primary-900">Edit Profile</h1>
          <button onClick={handleSave} disabled={saving} class="btn-primary">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </header>
      <main class="max-w-3xl mx-auto px-4 py-8">
        {savedState && (
          <div class="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-800">
            ✓ Changes saved successfully!
          </div>
        )}

        <form class="space-y-8 max-w-2xl mx-auto">
          <section class="card p-6">
            <h2 class="text-lg font-semibold text-primary-900 mb-6 flex items-center gap-2">
              <span class="text-lg">👤</span> Personal Details
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Full Name (English)</label>
                <input type="text" value={formData.full_name} onChange={e => setFormData(d => ({...d, full_name: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Full Name (Urdu)</label>
                <input type="text" value={formData.full_name_ur} onChange={e => setFormData(d => ({...d, full_name_ur: e.target.value}))} class="input font-urdu" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Gender</label>
                <select value={formData.gender} onChange={e => setFormData(d => ({...d, gender: e.target.value}))} class="input">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Date of Birth</label>
                <input type="date" value={formData.date_of_birth} onChange={e => setFormData(d => ({...d, date_of_birth: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Height</label>
                <input type="text" value={formData.height} onChange={e => setFormData(d => ({...d, height: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">City</label>
                <input type="text" value={formData.city} onChange={e => setFormData(d => ({...d, city: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Country</label>
                <select value={formData.country} onChange={e => setFormData(d => ({...d, country: e.target.value}))} class="input">
                  <option value="India">India</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="USA">USA</option>
                  <option value="UK">United Kingdom</option>
                  <option value="UAE">UAE</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Branch</label>
                <select value={formData.branch_id} onChange={e => setFormData(d => ({...d, branch_id: e.target.value}))} class="input">
                  <option value="1">Branch 1</option>
                  <option value="12">Branch 12</option>
                  <option value="15">Branch 15</option>
                </select>
              </div>
            </div>
          </section>

          <section class="card p-6">
            <h2 class="text-lg font-semibold text-primary-900 mb-6 flex items-center gap-2">
              <span class="text-lg">🎓</span> Education & Career
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Education</label>
                <select value={formData.education} onChange={e => setFormData(d => ({...d, education: e.target.value}))} class="input">
                  <option value="High School">High School</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Bachelor's">Bachelor's Degree</option>
                  <option value="Master's">Master's Degree</option>
                  <option value="PhD">PhD</option>
                  <option value="Professional">Professional</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Profession</label>
                <input type="text" value={formData.profession} onChange={e => setFormData(d => ({...d, profession: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Income</label>
                <select value={formData.income} onChange={e => setFormData(d => ({...d, income: e.target.value}))} class="input">
                  <option value="< 5 Lakh">Below 5 Lakh</option>
                  <option value="5-10 Lakh">5 - 10 Lakh</option>
                  <option value="10-20 Lakh">10 - 20 Lakh</option>
                  <option value="20-50 Lakh">20 - 50 Lakh</option>
                  <option value="50 Lakh - 1 Crore">50 Lakh - 1 Crore</option>
                  <option value="> 1 Crore">Above 1 Crore</option>
                  <option value="Not Disclosed">Prefer not to disclose</option>
                </select>
              </div>
            </div>
          </section>

          <section class="card p-6">
            <h2 class="text-lg font-semibold text-primary-900 mb-6 flex items-center gap-2">
              <span class="text-lg">🤲</span> Religious Practice
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Sect</label>
                <select value={formData.sect} onChange={e => setFormData(d => ({...d, sect: e.target.value}))} class="input">
                  <option value="Shia Ithna Ashari">Shia Ithna Ashari</option>
                  <option value="Shia Ismaili">Shia Ismaili</option>
                  <option value="Shia Zaidi">Shia Zaidi</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Prayers</label>
                <select value={formData.prayers} onChange={e => setFormData(d => ({...d, prayers: e.target.value}))} class="input">
                  <option value="Regular">Regular (5 times daily)</option>
                  <option value="Mostly Regular">Mostly Regular</option>
                  <option value="Irregular">Irregular</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Fasting</label>
                <select value={formData.fasting} onChange={e => setFormData(d => ({...d, fasting: e.target.value}))} class="input">
                  <option value="Regular">Regular</option>
                  <option value="Mostly Regular">Mostly Regular</option>
                  <option value="Irregular">Irregular</option>
                </select>
              </div>
            </div>
          </section>

          <section class="card p-6">
            <h2 class="text-lg font-semibold text-primary-900 mb-6 flex items-center gap-2">
              <span class="text-lg">💫</span> Partner Preferences
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Age Range (Min)</label>
                <input type="number" value={formData.pref_age_min} onChange={e => setFormData(d => ({...d, pref_age_min: parseInt(e.target.value) || 0}))} class="input" min="18" max="60" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Age Range (Max)</label>
                <input type="number" value={formData.pref_age_max} onChange={e => setFormData(d => ({...d, pref_age_max: parseInt(e.target.value) || 0}))} class="input" min="18" max="60" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Preferred City</label>
                <input type="text" value={formData.pref_city} onChange={e => setFormData(d => ({...d, pref_city: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Preferred Education</label>
                <select value={formData.pref_education} onChange={e => setFormData(d => ({...d, pref_education: e.target.value}))} class="input">
                  <option value="Any">Any</option>
                  <option value="Graduate or above">Graduate or above</option>
                  <option value="Post Graduate">Post Graduate</option>
                </select>
              </div>
            </div>
          </section>

          <section class="card p-6">
            <h2 class="text-lg font-semibold text-primary-900 mb-6 flex items-center gap-2">
              <span class="text-lg">🛡️</span> Wali / Guardian
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Wali Name</label>
                <input type="text" value={formData.wali_name} onChange={e => setFormData(d => ({...d, wali_name: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Relation</label>
                <select value={formData.wali_relation} onChange={e => setFormData(d => ({...d, wali_relation: e.target.value}))} class="input">
                  <option value="Father">Father</option>
                  <option value="Brother">Brother</option>
                  <option value="Uncle">Uncle</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Phone</label>
                <input type="tel" value={formData.wali_phone} onChange={e => setFormData(d => ({...d, wali_phone: e.target.value}))} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Email</label>
                <input type="email" value={formData.wali_email} onChange={e => setFormData(d => ({...d, wali_email: e.target.value}))} class="input" />
              </div>
            </div>
          </section>

          <section class="card p-6">
            <h2 class="text-lg font-semibold text-primary-900 mb-4">About Me</h2>
            <textarea value={formData.about} onChange={e => setFormData(d => ({...d, about: e.target.value}))} rows={4} class="input" placeholder="Tell potential matches about yourself..." />
          </section>

          <div class="flex justify-end gap-3">
            <button type="button" onClick={() => window.location.href = '/matrimony'} class="btn-outline">Cancel</button>
            <button type="button" class="btn-primary" onClick={async () => { /* save logic */ }}>
              Save Changes
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
