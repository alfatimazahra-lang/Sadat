import { useState, useEffect } from 'preact/hooks';

interface Props {
  surah: number;
  surahName: string;
  surahNameAr: string;
  totalAyahs: number;
  type: string;
}

export default function QuranReader({ surah, surahName, surahNameAr, totalAyahs, type }: Props) {
  const [ayah, setAyah] = useState(1);
  const [arabic, setArabic] = useState('');
  const [translationEn, setTranslationEn] = useState('');
  const [translationUr, setTranslationUr] = useState('');
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState(28);

  useEffect(() => {
    async function loadAyah() {
      setLoading(true);
      try {
        // Load from static JSON: /data/quran/{surah}.json
        const res = await fetch(`/data/quran/${surah}.json`);
        if (res.ok) {
          const data = await res.json();
          const ayahData = data.ayahs?.find((a: any) => a.number === ayah);
          if (ayahData) {
            setArabic(ayahData.arabic || '');
            setTranslationEn(ayahData.translation_en || '');
            setTranslationUr(ayahData.translation_ur || '');
          }
        }
      } catch (e) {
        console.error('Failed to load ayah:', e);
      } finally {
        setLoading(false);
      }
    }
    loadAyah();
  }, [surah, ayah]);

  const prevAyah = () => setAyah(a => Math.max(1, a - 1));
  const nextAyah = () => setAyah(a => Math.min(totalAyahs, a + 1));

  return (
    <div class="prose max-w-3xl mx-auto p-6" dir="rtl">
      {/* Top Navigation */}
      <nav class="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-secondary-50 rounded-xl" dir="ltr">
        <div class="flex items-center gap-2">
          <label class="text-sm text-primary-600">Surah:</label>
          <select 
            value={surah} 
            onChange={e => window.location.href = `/quran/${e.target.value}`} 
            class="border border-primary-200 rounded-lg px-2 py-1 text-sm bg-white"
          >
            <option value={1}>1. Al-Fatiha</option>
            <option value={2}>2. Al-Baqarah</option>
            <option value={3}>3. Aal-Imran</option>
            {/* Add all surahs */}
          </select>
        </div>
        <div class="flex items-center gap-2">
          <button onClick={prevAyah} disabled={ayah === 1} class="btn-outline text-sm">← Prev</button>
          <input 
            type="number" 
            value={ayah} 
            onChange={e => setAyah(Math.min(Math.max(1, parseInt(e.target.value) || 1), 286))} 
            min={1} 
            max={totalAyahs} 
            class="border border-primary-200 rounded-lg px-2 py-1 text-sm w-20 text-center" 
          />
          <span class="text-primary-600">/ {totalAyahs}</span>
          <button onClick={nextAyah} disabled={ayah >= totalAyahs} class="btn-outline text-sm">Next →</button>
        </div>
        <div class="flex items-center gap-2">
          <button onClick={() => setFontSize(s => Math.max(16, s - 2))} class="btn-ghost text-sm">A-</button>
          <button onClick={() => setFontSize(s => Math.min(48, s + 2))} class="btn-ghost text-sm">A+</button>
          <span class="text-sm text-primary-600">Type: {type}</span>
        </div>
      </nav>

      {loading ? (
        <div class="text-center py-12">Loading...</div>
      ) : (
        <article class="space-y-8">
          {/* Surah Header */}
          <header class="text-center border-b border-primary-100 pb-6">
            <h1 class="text-3xl font-arabic text-primary-900 mb-2">{surahNameAr}</h1>
            <p class="text-primary-600">{surahName} • Ayah {ayah} of {totalAyahs} • {type}</p>
          </header>

          {/* Arabic Text */}
          <div class="font-arabic leading-loose text-primary-900 bg-gold-50 p-8 rounded-xl text-center" style={{ fontSize: `${fontSize}px` }}>
            {arabic || 'Loading...'}
          </div>

          {/* English Translation */}
          <div class="border-t border-primary-100 pt-6">
            <h3 class="font-semibold text-primary-900 mb-3">Translation (English - Pickthall)</h3>
            <p class="text-secondary-700 leading-relaxed">{translationEn || 'Translation not available'}</p>
          </div>

          {/* Urdu Translation */}
          <div class="border-t border-primary-100 pt-6">
            <h3 class="font-semibold text-primary-900 mb-3">Tarjuma (Urdu)</h3>
            <p class="font-urdu text-secondary-700 leading-relaxed" style={{ fontSize: '1.1rem' }}>{translationUr || 'Tarjuma available nahi'}</p>
          </div>

          {/* Navigation */}
          <nav class="flex justify-between border-t border-primary-100 pt-6" dir="ltr">
            <button onClick={prevAyah} disabled={ayah === 1} class="btn-outline">← Previous Ayah</button>
            <button onClick={nextAyah} disabled={ayah >= totalAyahs} class="btn-outline">Next Ayah →</button>
          </nav>
        </article>
      )}
    </div>
  );
}
