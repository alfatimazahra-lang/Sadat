import { useState, useEffect } from 'preact/hooks';

const HIJRI_MONTHS = [
  'Muharram', 'Safar', 'Rabi\' al-Awwal', 'Rabi\' al-Thani',
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Sha\'ban',
  'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
];

const HIJRI_MONTHS_AR = [
  'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
  'جمادى الأولى', 'جمادى الثانية', 'رجب', 'شعبان',
  'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];

const SPECIAL_DAYS = {
  '1-1': { name: 'Islamic New Year', nameAr: 'رأس السنة الهجرية', type: 'event' },
  '1-10': { name: 'Ashura', nameAr: 'عاشوراء', type: 'fast' },
  '3-12': { name: 'Mawlid an-Nabi', nameAr: 'المولد النبوي', type: 'event' },
  '7-27': { name: 'Isra & Mi\'raj', nameAr: 'الإسراء والمعراج', type: 'event' },
  '8-15': { name: 'Mid-Sha\'ban', nameAr: 'نصف شعبان', type: 'event' },
  '9-1': { name: 'Ramadan Begins', nameAr: 'بدء رمضان', type: 'fast' },
  '9-27': { name: 'Laylat al-Qadr', nameAr: 'ليلة القدر', type: 'event' },
  '10-1': { name: 'Eid al-Fitr', nameAr: 'عيد الفطر', type: 'eid' },
  '12-10': { name: 'Eid al-Adha', nameAr: 'عيد الأضحى', type: 'eid' },
  '12-18': { name: 'Eid al-Ghadir', nameAr: 'عيد الغدير', type: 'event' },
};

function gregorianToHijri(date: Date) {
  // Simplified conversion - in production use a proper library like hijri-js
  const epoch = new Date('622-07-16'); // Hijri epoch
  const diff = date.getTime() - epoch.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  const hijriYear = Math.floor((days * 30) / 10631) + 1;
  const dayOfYear = days - Math.floor((hijriYear - 1) * 10631 / 30);
  const hijriMonth = Math.ceil(dayOfYear / 29.5);
  const hijriDay = dayOfYear % 29.5 || 29.5;
  
  return {
    day: Math.ceil(hijriDay),
    month: Math.min(Math.max(hijriMonth, 1), 12),
    year: Math.max(hijriYear, 1)
  };
}

export default function IslamicCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [hijriDate, setHijriDate] = useState<{ day: number; month: number; year: number } | null>(null);
  const [events, setEvents] = useState<Record<string, any>>({});

  useEffect(() => {
    const hijri = gregorianToHijri(currentDate);
    setHijriDate(hijri);
    
    // Load events for current month
    const monthEvents: Record<string, any> = {};
    Object.entries(SPECIAL_DAYS).forEach(([key, event]) => {
      const [month, day] = key.split('-').map(Number);
      if (month === hijri.month) {
        monthEvents[day] = event;
      }
    });
    setEvents(monthEvents);
  }, [currentDate]);

  const prevMonth = () => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  const today = () => setCurrentDate(new Date());

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && 
           today.getMonth() === currentDate.getMonth() && 
           today.getFullYear() === currentDate.getFullYear();
  };

  const isSelected = (day: number) => {
    return selectedDate?.getDate() === day &&
           selectedDate?.getMonth() === currentDate.getMonth() &&
           selectedDate?.getFullYear() === currentDate.getFullYear();
  };

  const hasEvent = (day: number) => {
    return events[day] !== undefined;
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const hijriMonthName = HIJRI_MONTHS[hijriDate?.month - 1] || '';
  const hijriMonthNameAr = HIJRI_MONTHS_AR[hijriDate?.month - 1] || '';

  return (
    <div class="min-h-screen bg-primary-50 flex flex-col">
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50">
        <div class="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <h1 class="text-xl font-bold text-primary-900">Islamic Calendar</h1>
          <span class="text-sm text-primary-500">📅</span>
        </div>
      </header>

      <main class="flex-1 max-w-md mx-auto w-full px-4 py-6">
        {/* Header with Hijri Date */}
        <div class="card p-6 mb-6 text-center">
          <div class="flex items-center justify-between mb-2">
            <button onClick={prevMonth} class="btn-ghost">←</button>
            <div>
              <p class="text-xl font-bold text-primary-900">{monthName}</p>
              <p class="font-arabic text-lg text-primary-600">{hijriMonthNameAr}</p>
              <p class="text-primary-500">{hijriMonthName} {hijriDate?.year} AH</p>
            </div>
            <button onClick={nextMonth} class="btn-ghost">→</button>
          </div>
          <div class="flex justify-center gap-4 text-sm">
            <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full">
              {hijriDate?.day} {HIJRI_MONTHS_AR[hijriDate?.month - 1]} {hijriDate?.year} AH
            </span>
            <button onClick={today} class="btn-ghost text-sm">Today</button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div class="card p-4">
          {/* Week Headers */}
          <div class="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} class="text-center text-xs font-medium text-primary-500 py-2">{d}</div>
            ))}
          </div>
          
          {/* Days Grid */}
          <div class="grid grid-cols-7 gap-1">
            {/* Empty cells before first day */}
            {Array.from({ length: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay() }).map((_, i) => (
              <div key={`empty-${i}`} class="aspect-square" />
            ))}
            
            {/* Days */}
            {Array.from({ length: getDaysInMonth(currentDate) }, (_, i) => {
              const day = i + 1;
              const event = events[day];
              const todayFlag = isToday(day);
              const selectedFlag = isSelected(day);
              const hasEventFlag = hasEvent(day);
              
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                  class={`aspect-square flex flex-col items-center justify-center rounded-lg transition-colors ${
                    todayFlag ? 'bg-primary-600 text-white' :
                    selectedFlag ? 'bg-primary-100 text-primary-900 ring-2 ring-primary-600' :
                    'hover:bg-primary-50 text-primary-900'
                  }`}
                >
                  <span class="font-medium">{day}</span>
                  {event && (
                    <span class={`text-xs px-1 rounded ${event.type === 'eid' ? 'bg-green-100 text-green-800' : event.type === 'fast' ? 'bg-yellow-100 text-yellow-800' : 'bg-primary-100 text-primary-700'}`}>
                      {event.nameAr}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details */}
        {selectedDate && (
          <div class="card p-4 mt-4 animate-fade-in">
            <h3 class="font-semibold text-primary-900 mb-2">
              {selectedDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
            </h3>
            <p class="text-primary-500 font-urdu mb-2">
              {gregorianToHijri(selectedDate).day} {HIJRI_MONTHS_AR[gregorianToHijri(selectedDate).month - 1]} {gregorianToHijri(selectedDate).year} AH
            </p>
            {events[selectedDate.getDate()] && (
              <div class="mt-2 p-2 bg-primary-50 rounded-lg">
                <p class="font-semibold text-primary-900">{events[selectedDate.getDate()].name}</p>
                <p class="font-urdu text-sm">{events[selectedDate.getDate()].nameAr}</p>
                <p class="text-xs text-primary-500">Type: {events[selectedDate.getDate()].type}</p>
              </div>
            )}
          </div>
        )}

        {/* Upcoming Events */}
        <div class="card p-4 mt-4">
          <h3 class="font-semibold text-primary-900 mb-3">Upcoming Events</h3>
          <div class="space-y-2">
            {Object.entries(SPECIAL_DAYS).slice(0, 5).map(([key, event]) => (
              <div key={key} class="flex items-center justify-between p-2 bg-primary-50 rounded-lg">
                <div>
                  <p class="font-medium text-primary-900">{event.name}</p>
                  <p class="font-urdu text-sm text-primary-600">{event.nameAr}</p>
                </div>
                <span class={`px-2 py-1 rounded text-xs font-medium ${event.type === 'eid' ? 'bg-green-100 text-green-800' : event.type === 'fast' ? 'bg-yellow-100 text-yellow-800' : 'bg-primary-100 text-primary-700'}`}>
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
