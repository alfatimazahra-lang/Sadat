import { useState } from 'preact/hooks';

const DUAS_CATEGORIES = [
  {
    name: 'Morning & Evening',
    icon: '🌅',
    duas: [
      { id: 1, name: 'Morning Adhkar', arabic: 'أصبحنا وأصبح الملك لله', transliteration: 'Asbahna wa asbahal-mulku lillah', translation: 'We have entered the morning and the dominion belongs to Allah', source: 'Hisn al-Muslim' },
      { id: 2, name: 'Evening Adhkar', arabic: 'أمسينا وأمسى الملك لله', transliteration: 'Amsayna wa amsal-mulku lillah', translation: 'We have entered the evening and the dominion belongs to Allah', source: 'Hisn al-Muslim' },
    ]
  },
  {
    name: 'Daily Protection',
    icon: '🛡️',
    duas: [
      { id: 3, name: 'Ayat al-Kursi', arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', transliteration: 'Allahu la ilaha illa huwa al-hayyul-qayyum', translation: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence', source: 'Quran 2:255' },
      { id: 4, name: 'Last 2 Verses of Al-Baqarah', arabic: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ', transliteration: 'Amanar-rasulu bima unzila ilayhi', translation: 'The Messenger has believed in what was revealed to him', source: 'Quran 2:285-286' },
      { id: 5, name: 'Surah Al-Ikhlas, Al-Falaq, An-Nas', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', transliteration: 'Qul huwa Allahu ahad', translation: 'Say, He is Allah, [who is] One', source: 'Quran 112, 113, 114' },
    ]
  },
  {
    name: 'For Needs & Difficulties',
    icon: '🤲',
    duas: [
      { id: 6, name: 'Dua for Anxiety', arabic: 'اللهم إني أعوذ بك من الهم والحزن', transliteration: 'Allahumma inni a\'udhu bika min al-hammi wal-huzn', translation: 'O Allah, I seek refuge in You from anxiety and sorrow', source: 'Sahih Bukhari' },
      { id: 7, name: 'Dua for Rizq', arabic: 'اللهم ارزقني رزقًا واسعًا حلالًا طيبًا', transliteration: 'Allahumma arzuqni rizqan wasi\'an halalan tayyiban', translation: 'O Allah, grant me abundant, lawful, and pure sustenance', source: 'Hisn al-Muslim' },
      { id: 8, name: 'Dua for Parents', arabic: 'رب ارحمهما كما ربياني صغيرًا', transliteration: 'Rabbirhamhuma kama rabbayani sagheera', translation: 'My Lord, have mercy upon them as they brought me up when I was small', source: 'Quran 17:24' },
    ]
  },
  {
    name: 'Ziyarat',
    icon: '🕋',
    duas: [
      { id: 9, name: 'Ziyarat Ashura', arabic: 'السلام عليك يا أبا عبدالله', transliteration: 'As-salamu alayka ya Aba Abdullah', translation: 'Peace be upon you, O Aba Abdullah', source: 'Mafatih al-Jinan' },
      { id: 10, name: 'Ziyarat Jamiah Kabirah', arabic: 'السلام على الأولياء', transliteration: 'As-salamu ala al-awliya', translation: 'Peace be upon the saints', source: 'Mafatih al-Jinan' },
    ]
  },
];

export default function DuasList() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [fontSize, setFontSize] = useState(18);

  const filteredDuas = DUAS_CATEGORIES[activeCategory]?.duas.filter(dua =>
    dua.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dua.translation.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div class="min-h-screen bg-primary-50 flex flex-col">
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 class="text-xl font-bold text-primary-900">Duas & Ziyarat</h1>
          <span class="text-sm text-primary-500">🤲</span>
        </div>
      </header>

      <main class="flex-1 max-w-3xl mx-auto w-full px-4 py-6">
        {/* Category Tabs */}
        <div class="flex flex-wrap gap-2 mb-6" role="tablist">
          {DUAS_CATEGORIES.map((cat, i) => (
            <button
              role="tab"
              aria-selected={activeCategory === i}
              onClick={() => setActiveCategory(i)}
              class={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === i
                  ? 'bg-primary-600 text-white'
                  : 'text-primary-600 hover:bg-primary-50'
              }`}
            >
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>

        {/* Search */}
        <div class="mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search duas..."
            class="input"
            placeholder="Search duas..."
          />
        </div>

        {/* Font Size Controls */}
        <div class="flex items-center gap-2 mb-4 p-3 bg-primary-50 rounded-xl">
          <span class="text-sm text-primary-600">Font Size:</span>
          <button onClick={() => setFontSize(s => Math.max(14, s - 2))} class="btn-ghost text-sm">A-</button>
          <button onClick={() => setFontSize(s => Math.min(28, s + 2))} class="btn-ghost text-sm">A+</button>
          <span class="text-sm text-primary-500 ml-2">{fontSize}px</span>
        </div>

        {/* Duas List */}
        <div class="space-y-4" dir="rtl">
          {filteredDuas.map(dua => (
            <article key={dua.id} class="card p-6 hover:bg-primary-50">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <h3 class="text-lg font-semibold text-primary-900">{dua.name}</h3>
                  <p class="text-sm text-primary-500">Source: {dua.source}</p>
                </div>
                <span class="text-2xl">{DUAS_CATEGORIES[activeCategory]?.icon}</span>
              </div>

              <div class="font-arabic text-xl leading-loose text-primary-900 bg-gold-50 p-4 rounded-xl mb-4" style={{ fontSize: `${fontSize}px` }}>
                {dua.arabic}
              </div>

              <div class="space-y-2">
                <div class="font-urdu text-primary-700" style={{ fontSize: `${fontSize - 2}px` }}>
                  {dua.transliteration}
                </div>
                <div class="text-primary-600 border-t border-primary-100 pt-2">
                  {dua.translation}
                </div>
              </div>

              <div class="flex gap-2 mt-4 pt-4 border-t border-primary-100" dir="ltr">
                <button class="btn-ghost text-sm">📋 Copy</button>
                <button class="btn-ghost text-sm">🔖 Bookmark</button>
                <button class="btn-ghost text-sm">🔊 Audio</button>
              </div>
            </article>
          ))}
          
          {filteredDuas.length === 0 && (
            <div class="text-center py-12 text-primary-500">
              No duas found matching your search.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
