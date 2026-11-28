import { useState, useRef } from 'preact/hooks';

const STEPS = [
  { key: 'person', title: 'Person Details', icon: '👤' },
  { key: 'relations', title: 'Relations', icon: '🔗' },
  { key: 'documents', title: 'Documents', icon: '📄' },
  { key: 'review', title: 'Review & Submit', icon: '✅' },
];

interface FormData {
  // Person
  full_name: string;
  full_name_ur: string;
  full_name_ar: string;
  gender: 'Male' | 'Female';
  life_status: 'Alive' | 'Deceased' | 'Martyr';
  birth_year: string;
  birth_date: string;
  birth_date_hijri: string;
  birth_place: string;
  lineage_en: string;
  lineage_ur: string;
  
  // Relations
  father_name: string;
  father_id: string;
  mother_name: string;
  mother_id: string;
  spouse_name: string;
  spouse_id: string;
  
  // Documents
  documents: File[];
  document_types: string[];
  
  // Meta
  branch_id: string;
  notes: string;
}

export default function SubmitForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Partial<FormData>>({
    gender: 'Male',
    life_status: 'Alive',
    documents: [],
    document_types: [],
    branch_id: '1',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};
    const data = formData;

    switch (step) {
      case 0: // Person Details
        if (!data.full_name?.trim()) newErrors.full_name = 'Full name is required';
        if (!data.full_name_ur?.trim()) newErrors.full_name_ur = 'Urdu name is required';
        if (!data.gender) newErrors.gender = 'Gender is required';
        if (!data.life_status) newErrors.life_status = 'Life status is required';
        if (!data.birth_year?.trim()) newErrors.birth_year = 'Birth year is required';
        if (!data.birth_place?.trim()) newErrors.birth_place = 'Birth place is required';
        break;
      case 1: // Relations
        if (!data.father_name?.trim()) newErrors.father_name = 'Father name is required';
        if (!data.mother_name?.trim()) newErrors.mother_name = 'Mother name is required';
        break;
      case 2: // Documents
        if (data.documents?.length === 0) newErrors.documents = 'At least one document is required';
        break;
      case 3: // Review
        if (!data.notes?.trim()) newErrors.notes = 'Please add any additional notes';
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
      // In production: upload to Supabase
      // const formData = new FormData();
      // Object.entries(formData).forEach(([key, value]) => formData.append(key, value));
      // await supabase.from('submissions').insert({...});
      
      await new Promise(r => setTimeout(r, 1500)); // Simulate
      setSubmitted(true);
    } catch (e) {
      alert('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const next = () => {
    if (validateStep()) setStep(s => Math.min(s + 1, STEPS.length - 1));
  };

  const prev = () => setStep(s => Math.max(s - 1, 0));

  const updateField = (field: string, value: any) => {
    setFormData(d => ({ ...d, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(d => ({ ...d, documents: [...(d.documents || []), ...files] }));
  };

  const removeFile = (index: number) => {
    setFormData(d => ({ ...d, documents: d.documents?.filter((_, i) => i !== index) }));
  };

  if (formData.submitted) {
    return (
      <div class="min-h-screen bg-primary-50 flex items-center justify-center p-4">
        <div class="max-w-md mx-auto text-center card p-12">
          <div class="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
            <span class="text-4xl">✓</span>
          </div>
          <h2 class="text-2xl font-bold text-green-600 mb-3">Submission Successful!</h2>
          <p class="text-primary-600 mb-6">Your record has been submitted for verification. You will receive a notification once reviewed.</p>
          <div class="text-sm text-primary-500 mb-6">
            <p>Reference ID: SUB-{Date.now().toString().slice(-6)}</p>
            <p>Status: Pending Review</p>
          </div>
          <button onClick={() => window.location.reload()} class="btn-primary">Submit Another</button>
        </div>
      </div>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div class="min-h-screen bg-primary-50">
      {/* Progress Bar */}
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
        {/* Step 0: Person Details */}
        {step === 0 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Person Details</legend>
            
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
                <label class="block text-sm font-medium text-primary-700 mb-1">Full Name (Arabic)</label>
                <input type="text" value={formData.full_name_ar || ''} onChange={e => updateField('full_name_ar', e.target.value)} placeholder="سيد علي رضا" class="input font-arabic" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Gender *</label>
                <select value={formData.gender || 'Male'} onChange={e => updateField('gender', e.target.value)} class="input">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Life Status *</label>
                <select value={formData.life_status || 'Alive'} onChange={e => updateField('life_status', e.target.value)} class="input">
                  <option value="Alive">Alive</option>
                  <option value="Deceased">Deceased</option>
                  <option value="Martyr">Martyr</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Birth Year *</label>
                <input type="number" value={formData.birth_year || ''} onChange={e => updateField('birth_year', e.target.value)} placeholder="1990" class="input" min="1000" max={new Date().getFullYear()} />
                {errors.birth_year && <p class="text-sm text-red-600 mt-1">{errors.birth_year}</p>}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Birth Date (Gregorian)</label>
                <input type="date" value={formData.birth_date || ''} onChange={e => updateField('birth_date', e.target.value)} class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Birth Date (Hijri)</label>
                <input type="text" value={formData.birth_date_hijri || ''} onChange={e => updateField('birth_date_hijri', e.target.value)} placeholder="1 Ramadan 1410" class="input" />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-primary-700 mb-1">Birth Place *</label>
              <input type="text" value={formData.birth_place || ''} onChange={e => updateField('birth_place', e.target.value)} placeholder="Nanauta, Saharanpur, UP" class="input" required />
              {errors.birth_place && <p class="text-sm text-red-600 mt-1">{errors.birth_place}</p>}
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Lineage (English)</label>
                <textarea value={formData.lineage_en || ''} onChange={e => updateField('lineage_en', e.target.value)} rows={3} placeholder="Son of Syed Ahmed, grandson of Syed Mahmood..." class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Lineage (Urdu)</label>
                <textarea value={formData.lineage_ur || ''} onChange={e => updateField('lineage_ur', e.target.value)} rows={3} placeholder="سید احمد کے بیٹے، سید محمود کے پوتے..." class="input font-urdu" />
              </div>
            </div>
          </fieldset>
        }

        {/* Step 1: Relations */}
        {step === 1 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Relations</legend>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Father Name *</label>
                <input type="text" value={formData.father_name || ''} onChange={e => updateField('father_name', e.target.value)} placeholder="Syed Ahmed" class="input" required />
                {errors.father_name && <p class="text-sm text-red-600 mt-1">{errors.father_name}</p>}
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Father Person Code (if known)</label>
                <input type="text" value={formData.father_id || ''} onChange={e => updateField('father_id', e.target.value)} placeholder="NSP-000123" class="input" />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Mother Name *</label>
                <input type="text" value={formData.mother_name || ''} onChange={e => updateField('mother_name', e.target.value)} placeholder="Syeda Fatima" class="input" required />
                {errors.mother_name && <p class="text-sm text-red-600 mt-1">{errors.mother_name}</p>}
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Mother Person Code (if known)</label>
                <input type="text" value={formData.mother_id || ''} onChange={e => updateField('mother_id', e.target.value)} placeholder="NSP-000456" class="input" />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Spouse Name</label>
                <input type="text" value={formData.spouse_name || ''} onChange={e => updateField('spouse_name', e.target.value)} placeholder="Syeda Aisha" class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-primary-700 mb-1">Spouse Person Code (if known)</label>
                <input type="text" value={formData.spouse_id || ''} onChange={e => updateField('spouse_id', e.target.value)} placeholder="NSP-000789" class="input" />
              </div>
            </div>
          </fieldset>
        }

        {/* Step 2: Documents */}
        {step === 2 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Supporting Documents</legend>
            
            <div class="p-6 border-2 border-dashed border-primary-200 rounded-xl text-center hover:border-primary-400 transition-colors">
              <input 
                type="file" 
                ref={fileInputRef}
                multiple 
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileChange}
                class="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" class="cursor-pointer">
                <span class="text-4xl mb-3 block">📎</span>
                <p class="text-primary-700 font-medium">Click or drag documents here</p>
                <p class="text-sm text-primary-500">PDF, JPG, PNG, DOC (Max 10MB each)</p>
              </label>
            </div>

            {formData.documents && formData.documents.length > 0 && (
              <div class="space-y-3">
                <h4 class="font-medium text-primary-900">Uploaded Documents ({formData.documents.length})</h4>
                {formData.documents.map((file: File, i: number) => (
                  <div key={i} class="flex items-center justify-between p-4 bg-white rounded-xl border border-primary-100">
                    <div class="flex items-center gap-3">
                      <span class="text-2xl">📄</span>
                      <div>
                        <p class="font-medium text-primary-900">{file.name}</p>
                        <p class="text-sm text-primary-500">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <select value="" onChange={e => { /* update document_types[i] */ }} class="input w-48">
                      <option value="">Select Type</option>
                      <option value="birth_certificate">Birth Certificate</option>
                      <option value="death_certificate">Death Certificate</option>
                      <option value="marriage_certificate">Marriage Certificate</option>
                      <option value="family_tree">Family Tree Document</option>
                      <option value="other">Other</option>
                    </select>
                    <button type="button" onClick={() => removeFile(i)} class="text-red-500 hover:text-red-700">Remove</button>
                  </div>
                ))}
              </div>
            )}
          </fieldset>
        }

        {/* Step 3: Review & Submit */}
        {step === 3 && (
          <fieldset class="space-y-6">
            <legend class="text-xl font-semibold text-primary-900 mb-4">Review & Submit</legend>
            
            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Person Details</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Name</dt>
                <dd class="font-medium">{formData.full_name}</dd>
                <dt class="text-primary-500">Urdu Name</dt>
                <dd class="font-medium font-urdu">{formData.full_name_ur}</dd>
                <dt class="text-primary-500">Gender</dt>
                <dd>{formData.gender}</dd>
                <dt class="text-primary-500">Life Status</dt>
                <dd>{formData.life_status}</dd>
                <dt class="text-primary-500">Birth Year</dt>
                <dd>{formData.birth_year}</dd>
                <dt class="text-primary-500">Birth Place</dt>
                <dd>{formData.birth_place}</dd>
              </dl>
            </div>

            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Relations</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <dt class="text-primary-500">Father</dt>
                <dd class="font-medium">{formData.father_name}</dd>
                <dt class="text-primary-500">Mother</dt>
                <dd class="font-medium">{formData.mother_name}</dd>
                <dt class="text-primary-500">Spouse</dt>
                <dd class="font-medium">{formData.spouse_name || 'Not provided'}</dd>
              </dl>
            </div>

            <div class="card p-6">
              <h3 class="font-semibold text-primary-900 mb-4">Documents ({formData.documents?.length || 0})</h3>
              {formData.documents?.map((f: File, i: number) => (
                <p key={i} class="text-sm text-primary-600 flex items-center gap-2">
                  📄 {f.name}
                </p>
              ))}
            </div>

            <div>
              <label class="block text-sm font-medium text-primary-700 mb-1">Additional Notes *</label>
              <textarea 
                value={formData.notes || ''} 
                onChange={e => updateField('notes', e.target.value)} 
                rows={4} 
                placeholder="Any additional information, sources, or comments..." 
                class="input" 
                required 
              />
              {errors.notes && <p class="text-sm text-red-600 mt-1">{errors.notes}</p>}
            </div>

            <div class="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <span class="text-xl">⚠️</span>
              <div>
                <p class="font-medium text-yellow-800">Important</p>
                <p class="text-sm text-yellow-700">By submitting, you confirm the information is accurate. Submissions are reviewed by administrators before being added to the lineage.</p>
              </div>
            </div>
          </fieldset>
        }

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
