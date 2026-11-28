import { useState, useRef } from 'preact/hooks';

interface FormData {
  // Personal
  full_name: string;
  full_name_ur: string;
  gender: 'Male' | 'Female';
  date_of_birth: string;
  age: number;
  height: string;
  city: string;
  country: string;
  branch_id: string;
  sadat_generation: number;
  
  // Education & Career
  education: string;
  profession: string;
  income: string;
  
  // Family
  father_name: string;
  mother_name: string;
  siblings: number;
  family_type: 'Joint' | 'Nuclear';
  
  // Religious
  sect: string;
  prayers: string;
  fasting: string;
  
  // Preferences
  pref_age_min: number;
  pref_age_max: number;
  pref_city: string;
  pref_education: string;
  pref_branch: string;
  pref_profession: string;
  
  // Wali
  wali_name: string;
  wali_relation: string;
  wali_phone: string;
  wali_email: string;
  
  // Photos
  photos: File[];
  
  // Notes
  about: string;
}

export default function MatrimonyCreate() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Partial<FormData>>({
    gender: 'Male',
    country: 'India',
    family_type: 'Joint',
    sect: 'Shia Ithna Ashari',
    prayers: 'Regular',
    fasting: 'Regular',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const STEPS = [
    { key: 'personal', title: 'Personal Details', icon: '👤' },
    { key: 'education', title: 'Education & Career', icon: '🎓' },
    { key: 'family', title: 'Family Background', icon: '👨‍👩‍👧‍👦' },
    { key: 'religious', title: 'Religious Practice', icon: '🤲' },
    { key: 'preferences', title: 'Partner Preferences', icon: '💫' },
    { key: 'wali', title: 'Wali / Guardian', icon: '🛡️' },
    { key: 'photos', title: 'Photos', icon: '📸' },
    { key: 'review', title: 'Review & Submit', icon: '✅' },
  ];

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};
    const d = formData;

    switch (step) {
      case 0:
        if (!d.full_name?.trim()) newErrors.full_name = 'Full name required';
        if (!d.full_name_ur?.trim()) newErrors.full_name_ur = 'Urdu name required';
        if (!d.gender) newErrors.gender = 'Gender required';
        if (!d.date_of_birth) newErrors.date_of_birth = 'Date of birth required';
        if (!d.city?.trim()) newErrors.city = 'City required';
        if (!d.branch_id) newErrors.branch_id = 'Branch required';
        break;
      case 1:
        if (!d.education?.trim()) newErrors.education = 'Education required';
        if (!d.profession?.trim()) newErrors.profession = 'Profession required';
        break;
      case 2:
        if (!d.father_name?.trim()) newErrors.father_name = 'Father name required';
        if (!d.mother_name?.trim()) newErrors.mother_name = 'Mother name required';
        break;
      case 3:
        if (!d.sect?.trim()) newErrors.sect = 'Sect required';
        break;
      case 4:
        if (!d.pref_age_min) newErrors.pref_age_min = 'Min age required';
        if (!d.pref_age_max) newErrors.pref_age_max = 'Max age required';
        break;
      case 5:
        if (!d.wali_name?.trim()) newErrors.wali_name = 'Wali name required';
        if (!d.wali_relation?.trim()) newErrors.wali_relation = 'Wali relation required';
        break;
      case 6:
        if (!d.photos?.length) newErrors.photos = 'At least one photo required';
        break;
      case 7:
        if (!d.about?.trim()) newErrors.about = 'Please add a brief introduction';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    if (!validateStep()) return;
    
    setSubmitting(true);
    try {
      await new Promise(r => setTimeout(r, 1500));
      alert('Profile created successfully! It will be reviewed by our team.');
      setSubmitted(true);
    } catch (e) {
      alert('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const next = () => validateStep() && setStep(s => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep(s => Math.max(s - 1, 0));

  const updateField = (field: string, value: any) => {
    setFormData(d => ({ ...d, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(d => ({ ...d, photos: [...(d.photos || []), ...files] }));
  };

  const removeFile = (index: number) => {
    setFormData(d => ({ ...d, photos: d.photos?.filter((_, i) => i !== index) }));
  };

  if (formData.submitted) {
    return (
      <div class="min-h-screen bg-primary-50 flex items-center justify-center p-4">
        <div class="max-w-md mx-auto text-center card p-12">
          <div class="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
            <span class="text-4xl">✓</span>
          </div>
          <h2 class="text-2xl font-bold text-green-600 mb-3">Profile Created Successfully!</h2>
          <p class="text-primary-600 mb-6">Your profile has been submitted for review. You will be notified once approved.</p>
          <button onClick={() => window.location.href = '/matrimony'} class="btn-primary">Back to Matrimony</button>
        </div>
      </div>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div class="min-h-screen bg-primary-50">
      <div class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-3xl mx-auto px-4 py-4">
          <div class="flex items-center justify-between mb-3">
            <div class="flex-1 h-2 bg-primary-100 rounded-full overflow-hidden">
              <div class="h-full bg-primary-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
            <span class="text-sm text-primary-500 ml-4">{Math.round(progress)}%</span>
          </div>
          <div class="flex justify-between">
            {STEPS.map((s, i) => (
              <div key={s.key} class={`flex flex-col items-center ${i === step ? 'text-primary-600' : 'text-primary-400'}`}>
                <div class={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-medium transition-colors ${
                  i < step ? 'bg-primary-600 text-white' : 
                  i === step ? 'bg-primary-100 text-primary-600' : 
                  'bg-primary-50 text-primary-300'
                }`}>
                  {i < step ? '✓' : s.icon}
                </div>
                <span class="text-xs mt-1 text-center">{s.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} class="max-w-3xl mx-auto px-4 py-8">
        {/* Step 0: Personal Details */}
        {step === 0 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Personal Details</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Full Name (English) *</label>
                <input type="text" value={formData.full_name || ''} onChange={e => updateField('full_name', e.target.value)} placeholder="Syed Ali Raza" class="input" required />
                {errors.full_name && <p class="text-sm text-red-600 mt-1">{errors.full_name}</p>}
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Full Name (Urdu) *</label>
                <input type="text" value={formData.full_name_ur || ''} onChange={e => updateField('full_name_ur', e.target.value)} placeholder="سید علی رضا" class="input font-urdu" required />
                {errors.full_name_ur && <p class="text-sm text-red-600 mt-1">{errors.full_name_ur}</p>}
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Gender *</label>
                <select value={formData.gender || 'Male'} onChange={e => updateField('gender', e.target.value)} class="input">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Date of Birth *</label>
                <input type="date" value={formData.date_of_birth || ''} onChange={e => updateField('date_of_birth', e.target.value)} class="input" required />
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Age</label>
                <input type="number" value={formData.age || ''} onChange={e => updateField('age', parseInt(e.target.value) || 0)} class="input" min="18" max="100" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Height</label>
                <input type="text" value={formData.height || ''} onChange={e => updateField('height', e.target.value)} placeholder="5'10\"" class="input" />
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">City *</label>
                <input type="text" value={formData.city || ''} onChange={e => updateField('city', e.target.value)} placeholder="Lucknow" class="input" required />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Country *</label>
                <select value={formData.country || 'India'} onChange={e => updateField('country', e.target.value)} class="input">
                  <option value="India">India</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="USA">USA</option>
                  <option value="UK">United Kingdom</option>
                  <option value="UAE">UAE</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Branch *</label>
                <select value={formData.branch_id || ''} onChange={e => updateField('branch_id', e.target.value)} class="input" required>
                  <option value="">Select Branch</option>
                  <option value="1">Branch 1 - Aulaad-e-Naseeruddin</option>
                  <option value="12">Branch 12 - Sadat Makki</option>
                  <option value="15">Branch 15 - Zayd al-Shahid</option>
                  <option value="other">Other</option>
                </select>
                {errors.branch_id && <p class="text-sm text-red-600 mt-1">{errors.branch_id}</p>}
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Sadat Generation</label>
                <input type="number" value={formData.sadat_generation || ''} onChange={e => updateField('sadat_generation', parseInt(e.target.value) || 0)} class="input" min="1" max="100" />
              </div>
            </div>
          </fieldset>
        )}

        {/* Step 1: Education & Career */}
        {step === 1 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Education & Career</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Education *</label>
                <select value={formData.education || ''} onChange={e => updateField('education', e.target.value)} class="input" required>
                  <option value="">Select Education</option>
                  <option value="High School">High School</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Bachelor's">Bachelor's Degree</option>
                  <option value="Master's">Master's Degree</option>
                  <option value="PhD">PhD</option>
                  <option value="Professional">Professional (CA, MBBS, Engineering, etc.)</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Profession *</label>
                <input type="text" value={formData.profession || ''} onChange={e => updateField('profession', e.target.value)} placeholder="Software Engineer" class="input" required />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-primary-700 mb-1">Income (Annual)</label>
              <select value={formData.income || ''} onChange={e => updateField('income', e.target.value)} class="input">
                <option value="">Select Range</option>
                <option value="< 5 Lakh">Below 5 Lakh</option>
                <option value="5-10 Lakh">5 - 10 Lakh</option>
                <option value="10-20 Lakh">10 - 20 Lakh</option>
                <option value="20-50 Lakh">20 - 50 Lakh</option>
                <option value="50 Lakh - 1 Crore">50 Lakh - 1 Crore</option>
                <option value="> 1 Crore">Above 1 Crore</option>
                <option value="Not Disclosed">Prefer not to disclose</option>
              </select>
            </div>
          </fieldset>
        )}

        {/* Step 2: Family Background */}
        {step === 2 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Family Background</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Father's Name *</label>
                <input type="text" value={formData.father_name || ''} onChange={e => updateField('father_name', e.target.value)} placeholder="Syed Ahmed" class="input" required />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Mother's Name *</label>
                <input type="text" value={formData.mother_name || ''} onChange={e => updateField('mother_name', e.target.value)} placeholder="Syeda Fatima" class="input" required />
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Number of Siblings</label>
                <input type="number" value={formData.siblings || ''} onChange={e => updateField('siblings', parseInt(e.target.value) || 0)} class="input" min="0" max="20" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Family Type *</label>
                <select value={formData.family_type || 'Joint'} onChange={e => updateField('family_type', e.target.value)} class="input">
                  <option value="Joint">Joint Family</option>
                  <option value="Nuclear">Nuclear Family</option>
                </select>
              </div>
            </div>
          </fieldset>
        )}

        {/* Step 3: Religious Practice */}
        {step === 3 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Religious Practice</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Sect *</label>
                <select value={formData.sect || 'Shia Ithna Ashari'} onChange={e => updateField('sect', e.target.value)} class="input" required>
                  <option value="Shia Ithna Ashari">Shia Ithna Ashari</option>
                  <option value="Shia Ismaili">Shia Ismaili</option>
                  <option value="Shia Zaidi">Shia Zaidi</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Prayers *</label>
                <select value={formData.prayers || 'Regular'} onChange={e => updateField('prayers', e.target.value)} class="input" required>
                  <option value="Regular">Regular (5 times daily)</option>
                  <option value="Mostly Regular">Mostly Regular</option>
                  <option value="Irregular">Irregular</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-primary-700 mb-1">Fasting *</label>
              <select value={formData.fasting || 'Regular'} onChange={e => updateField('fasting', e.target.value)} class="input" required>
                <option value="Regular">Regular (All Ramadan fasts)</option>
                <option value="Mostly Regular">Mostly Regular</option>
                <option value="Irregular">Irregular</option>
              </select>
            </div>
          </fieldset>
        )}

        {/* Step 4: Partner Preferences */}
        {step === 4 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Partner Preferences</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Age Range (Min) *</label>
                <input type="number" value={formData.pref_age_min || ''} onChange={e => updateField('pref_age_min', parseInt(e.target.value) || 0)} class="input" min="18" max="60" required />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Age Range (Max) *</label>
                <input type="number" value={formData.pref_age_max || ''} onChange={e => updateField('pref_age_max', parseInt(e.target.value) || 0)} class="input" min="18" max="60" required />
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Preferred City</label>
                <input type="text" value={formData.pref_city || ''} onChange={e => updateField('pref_city', e.target.value)} placeholder="Any" class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Preferred Education</label>
                <select value={formData.pref_education || ''} onChange={e => updateField('pref_education', e.target.value)} class="input">
                  <option value="">Any</option>
                  <option value="Graduate or above">Graduate or above</option>
                  <option value="Post Graduate">Post Graduate</option>
                  <option value="Professional">Professional Degree</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Preferred Branch</label>
                <select value={formData.pref_branch || ''} onChange={e => updateField('pref_branch', e.target.value)} class="input">
                  <option value="">Any Branch</option>
                  <option value="1">Branch 1</option>
                  <option value="12">Branch 12</option>
                  <option value="15">Branch 15</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Preferred Profession</label>
                <input type="text" value={formData.pref_profession || ''} onChange={e => updateField('pref_profession', e.target.value)} placeholder="Any" class="input" />
              </div>
            </div>
          </fieldset>
        )}

        {/* Step 5: Wali / Guardian */}
        {step === 5 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Wali / Guardian Information</legend>
            <div class="p-4 bg-yellow-50 border border-yellow-200 rounded-xl mb-6">
              <p class="text-yellow-800"><strong>Important:</strong> For female profiles, Wali (guardian) approval is mandatory. Please provide accurate contact details.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Wali Name *</label>
                <input type="text" value={formData.wali_name || ''} onChange={e => updateField('wali_name', e.target.value)} placeholder="Syed Ahmed" class="input" required />
                {errors.wali_name && <p class="text-sm text-red-600 mt-1">{errors.wali_name}</p>}
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Relation *</label>
                <select value={formData.wali_relation || ''} onChange={e => updateField('wali_relation', e.target.value)} class="input" required>
                  <option value="">Select Relation</option>
                  <option value="Father">Father</option>
                  <option value="Brother">Brother</option>
                  <option value="Uncle">Uncle</option>
                  <option value="Grandfather">Grandfather</option>
                  <option value="Other">Other</option>
                </select>
                {errors.wali_relation && <p class="text-sm text-red-600 mt-1">{errors.wali_relation}</p>}
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Phone Number *</label>
                <input type="tel" value={formData.wali_phone || ''} onChange={e => updateField('wali_phone', e.target.value)} placeholder="+91 98765 43210" class="input" required />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Email *</label>
                <input type="email" value={formData.wali_email || ''} onChange={e => updateField('wali_email', e.target.value)} placeholder="wali@example.com" class="input" required />
              </div>
            </div>
          </fieldset>
        )}

        {/* Step 6: Photos */}
        {step === 6 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Profile Photos</legend>
            <div class="p-6 border-2 border-dashed border-primary-200 rounded-xl text-center hover:border-primary-400 transition-colors">
              <input 
                type="file" 
                ref={fileInputRef}
                multiple 
                accept="image/*"
                onChange={handleFileChange}
                class="hidden"
                id="photo-upload"
              />
              <label htmlFor="photo-upload" class="cursor-pointer">
                <span class="text-4xl mb-3 block">📸</span>
                <p class="text-primary-700 font-medium">Click or drag photos here</p>
                <p class="text-sm text-primary-500">JPG, PNG (Max 5MB each, max 4 photos)</p>
              </label>
            </div>
            {formData.photos && formData.photos.length > 0 && (
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {formData.photos.map((file: File, i: number) => (
                  <div key={i} class="relative aspect-square rounded-lg overflow-hidden border border-primary-100">
                    <img src={URL.createObjectURL(file)} alt={`Photo ${i+1}`} class="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeFile(i)} class="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs">×</button>
                  </div>
                ))}
              </div>
            )}
            {errors.photos && <p class="text-sm text-red-600">{errors.photos}</p>}
          </fieldset>
        )}

        {/* Step 7: Review & Submit */}
        {step === 7 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Review & Submit</legend>
            
            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Personal Details</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Name</dt>
                <dd class="font-medium">{formData.full_name}</dd>
                <dt class="text-primary-500">Urdu Name</dt>
                <dd class="font-medium font-urdu">{formData.full_name_ur}</dd>
                <dt class="text-primary-500">Gender</dt>
                <dd>{formData.gender}</dd>
                <dt class="text-primary-500">Age</dt>
                <dd>{formData.age}</dd>
                <dt class="text-primary-500">City</dt>
                <dd>{formData.city}, {formData.country}</dd>
                <dt class="text-primary-500">Branch</dt>
                <dd>Branch {formData.branch_id}</dd>
              </dl>
            </div>

            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Education & Career</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Education</dt>
                <dd class="font-medium">{formData.education}</dd>
                <dt class="text-primary-500">Profession</dt>
                <dd class="font-medium">{formData.profession}</dd>
                <dt class="text-primary-500">Income</dt>
                <dd>{formData.income || 'Not disclosed'}</dd>
              </dl>
            </div>

            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Family & Religious</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Father</dt>
                <dd class="font-medium">{formData.father_name}</dd>
                <dt class="text-primary-500">Mother</dt>
                <dd class="font-medium">{formData.mother_name}</dd>
                <dt class="text-primary-500">Sect</dt>
                <dd>{formData.sect}</dd>
                <dt class="text-primary-500">Prayers</dt>
                <dd>{formData.prayers}</dd>
              </dl>
            </div>

            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Wali Information</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Name</dt>
                <dd class="font-medium">{formData.wali_name}</dd>
                <dt class="text-primary-500">Relation</dt>
                <dd>{formData.wali_relation}</dd>
                <dt class="text-primary-500">Phone</dt>
                <dd>{formData.wali_phone}</dd>
                <dt class="text-primary-500">Email</dt>
                <dd>{formData.wali_email}</dd>
              </dl>
            </div>

            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Partner Preferences</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Age Range</dt>
                <dd>{formData.pref_age_min} - {formData.pref_age_max}</dd>
                <dt class="text-primary-500">City</dt>
                <dd>{formData.pref_city || 'Any'}</dd>
                <dt class="text-primary-500">Education</dt>
                <dd>{formData.pref_education || 'Any'}</dd>
                <dt class="text-primary-500">Branch</dt>
                <dd>{formData.pref_branch || 'Any'}</dd>
              </dl>
            </div>

            <div>
              <label class="block text-sm font-medium text-primary-700 mb-1">About Me *</label>
              <textarea 
                value={formData.about || ''} 
                onChange={e => updateField('about', e.target.value)} 
                rows={4} 
                placeholder="Tell potential matches about yourself..." 
                class="input" 
                required 
              />
              {errors.about && <p class="text-sm text-red-600 mt-1">{errors.about}</p>}
            </div>

            <div class="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <span class="text-xl">⚠️</span>
              <div>
                <p class="font-medium text-yellow-800">Important Declaration</p>
                <p class="text-sm text-yellow-700">I declare that all information provided is true and accurate. I understand that false information may lead to profile rejection or removal.</p>
              </div>
            </div>
          </fieldset>
        )}

        {/* Navigation Buttons */}
        <div class="flex justify-between mt-8 pt-6 border-t border-primary-100">
          <button type="button" onClick={prev} disabled={step === 0} class="btn-outline">
            ← Previous
          </button>
          <div class="flex gap-3 ml-auto">
            {step < STEPS.length - 1 ? (
              <button type="button" onClick={next} class="btn-primary">
                Next →
              </button>
            ) : (
              <button type="submit" disabled={submitting} class="btn-primary">
                {submitting ? 'Submitting...' : 'Submit for Review'}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
