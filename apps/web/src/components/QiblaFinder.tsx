import { useState, useEffect } from 'preact/hooks';

export default function QiblaFinder() {
  const [heading, setHeading] = useState<number | null>(null);
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [permission, setPermission] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [error, setError] = useState<string | null>(null);
  const [compassSupported, setCompassSupported] = useState(false);

  // Kaaba coordinates
  const KAABA_LAT = 21.4225;
  const KAABA_LON = 39.8262;

  useEffect(() => {
    // Check for DeviceOrientationEvent support
    if (typeof DeviceOrientationEvent !== 'undefined') {
      setCompassSupported(true);
      // Request permission for iOS 13+
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        setPermission('prompt');
      } else {
        setPermission('granted');
      }
    }
  }, []);

  const requestPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        setPermission(permission);
        if (permission === 'granted') {
          startCompass();
        }
      } catch (e) {
        setError('Permission denied');
      }
    } else {
      startCompass();
    }
  };

  const startCompass = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        calculateHeading(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => setError('Location access denied'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );

    // Listen for device orientation
    window.addEventListener('deviceorientationabsolute', handleOrientation);
  };

  const handleOrientation = (event: DeviceOrientationEvent) => {
    if (event.webkitCompassHeading !== undefined) {
      // iOS
      setHeading(event.webkitCompassHeading);
    } else if (event.alpha !== null) {
      // Android - alpha is rotation around z-axis (0 = North)
      // For absolute orientation, alpha is the compass heading
      const heading = event.absolute ? event.alpha : 360 - event.alpha;
      setHeading(heading);
    }
  };

  const calculateHeading = (lat: number, lon: number) => {
    const dLon = (KAABA_LON - lon) * Math.PI / 180;
    const lat1 = lat * Math.PI / 180;
    const lat2 = KAABA_LAT * Math.PI / 180;
    
    const y = Math.sin(dLon) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
    
    let bearing = Math.atan2(y, x) * 180 / Math.PI;
    if (bearing < 0) bearing += 360;
    
    // This is the calculated Qibla direction from user's location
    // We store it to compare with device heading
    // The user should point their phone to this heading
  };

  useEffect(() => {
    if (permission === 'granted' && compassSupported) {
      startCompass();
    }
    return () => {
      window.removeEventListener('deviceorientationabsolute', () => {});
    };
  }, [permission, compassSupported]);

  // Calculate Qibla direction from current location
  const qiblaDirection = location ? calculateQiblaDirection(location.lat, location.lon) : null;

  function calculateQiblaDirection(lat: number, lon: number): number {
    const dLon = (KAABA_LON - lon) * Math.PI / 180;
    const lat1 = lat * Math.PI / 180;
    const lat2 = KAABA_LAT * Math.PI / 180;
    
    const y = Math.sin(KAABA_LON - lon) * Math.cos(KAABA_LAT * Math.PI / 180);
    const x = Math.cos(lat * Math.PI / 180) * Math.sin(KAABA_LAT * Math.PI / 180) - 
              Math.sin(lat * Math.PI / 180) * Math.cos(KAABA_LAT * Math.PI / 180) * Math.cos((KAABA_LON - lon) * Math.PI / 180);
    
    let bearing = Math.atan2(y, x) * 180 / Math.PI;
    return (bearing + 360) % 360;
  }

  const getDirectionName = (deg: number) => {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return dirs[Math.round(deg / 45) % 8];
  };

  const diff = heading !== null && qiblaDirection !== null 
    ? Math.abs(heading - qiblaDirection) 
    : null;
  const aligned = diff !== null && diff < 5 || diff > 355;

  return (
    <div class="min-h-screen bg-primary-50 flex flex-col">
      <header class="bg-white border-b border-primary-100 sticky top-0 z-50 p-4">
        <div class="max-w-md mx-auto flex items-center justify-between">
          <h1 class="text-xl font-bold text-primary-900">Qibla Finder</h1>
          <span class="text-sm text-primary-500">🧭</span>
        </div>
      </header>

      <main class="flex-1 max-w-md mx-auto w-full px-4 py-8 flex flex-col items-center">
        {/* Status Card */}
        <div class="w-full card p-6 mb-6">
          <h2 class="text-lg font-semibold text-primary-900 mb-4 text-center">Qibla Direction</h2>
          
          {error && (
            <div class="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 mb-4">
              {error}
            </div>
          )}

          {location && (
            <div class="mb-4 p-4 bg-primary-50 rounded-xl">
              <p class="text-sm text-primary-500">Your Location</p>
              <p class="font-mono text-primary-900">{location.lat.toFixed(4)}, {location.lon.toFixed(4)}</p>
            </div>
          )}

          <div class="relative w-64 h-64 mx-auto mb-6">
            <svg class="w-full h-full transform -rotate-90">
              <circle cx="120" cy="120" r="110" fill="none" stroke="#E0DCCC" strokeWidth="8" />
              <circle cx="120" cy="120" r="110" fill="none" stroke="#8B6B4A" strokeWidth="8" strokeLinecap="round" strokeDasharray="691.15" strokeDashoffset="691.15" />
              {/* Qibla direction indicator */}
              {qiblaDirection !== null && (
                <line
                  x1="120" y1="120"
                  x2={120 + 100 * Math.cos((qiblaDirection - 90) * Math.PI / 180)}
                  y2={120 + 100 * Math.sin((qiblaDirection - 90) * Math.PI / 180)}
                  stroke="#C62828" strokeWidth="4" strokeLinecap="round"
                />
              }
              {/* Device heading indicator */}
              {heading !== null && (
                <line
                  x1="120" y1="120"
                  x2={120 + 105 * Math.cos((heading - 90) * Math.PI / 180)}
                  y2={120 + 105 * Math.sin((heading - 90) * Math.PI / 180)}
                  stroke="#2E7D32" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray="10,5"
                />
              )}
              <circle cx="120" cy="120" r="8" fill="#8B6B4A" />
            </svg>
            
            {/* Center labels */}
            <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div class="text-3xl font-bold text-primary-900">
                {heading !== null ? `${Math.round(heading)}°` : '—'}
              </div>
              <div class="text-primary-500 text-sm">Device Heading</div>
              {qiblaDirection !== null && (
                <div class="text-xs text-red-600 mt-1">Qibla: {Math.round(qiblaDirection)}° ({getDirectionName(qiblaDirection)})</div>
              )}
            </div>
          </div>

          {/* Alignment Status */}
          <div class={`p-4 rounded-xl text-center ${aligned ? 'bg-green-50 border border-green-200' : 'bg-primary-50 border border-primary-100'}`}>
            {aligned ? (
              <>
                <div class="text-3xl mb-2">✅</div>
                <p class="text-green-700 font-semibold">Aligned with Qibla!</p>
                <p class="text-sm text-primary-500 mt-1">Keep your phone steady</p>
              </>
            ) : (
              <>
                <div class="text-3xl mb-2">🧭</div>
                <p class="text-primary-700 font-semibold">Rotate to face Qibla</p>
                <p class="text-sm text-primary-500 mt-1">
                  Qibla: {qiblaDirection !== null ? `${Math.round(qiblaDirection)}° (${getDirectionName(qiblaDirection)})` : 'Locating...'}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Permission / Setup */}
        {permission === 'prompt' && compassSupported && (
          <div class="w-full card p-6 mb-6 bg-yellow-50 border-yellow-200">
            <h3 class="font-semibold text-yellow-800 mb-2">Permission Required</h3>
            <p class="text-yellow-700 mb-4">Please allow motion & orientation access to use the compass.</p>
            <button onClick={requestPermission} class="btn-primary w-full">Allow Compass Access</button>
          </div>
        )}

        {!compassSupported && (
          <div class="w-full card p-6 mb-6 bg-red-50 border-red-200">
            <h3 class="font-semibold text-red-800 mb-2">Compass Not Supported</h3>
            <p class="text-red-700">Your device doesn't support compass orientation. Use manual calculation below.</p>
          </div>
        )}

        {/* Manual Calculation Fallback */}
        <div class="w-full card p-6">
          <h3 class="font-semibold text-primary-900 mb-4">Manual Qibla Calculator</h3>
          <p class="text-primary-600 mb-4">Enter your city to get Qibla direction</p>
          <div class="flex gap-2 mb-4">
            <input type="text" placeholder="Enter city (e.g., Lucknow, Karachi, London)" class="input flex-1" />
            <button class="btn-primary">Calculate</button>
          </div>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div class="p-3 bg-primary-50 rounded-lg">
              <p class="text-primary-500">Kaaba Coordinates</p>
              <p class="font-mono text-primary-900">21.4225° N, 39.8262° E</p>
            </div>
            <div class="p-3 bg-primary-50 rounded-lg">
              <p class="text-primary-500">Method</p>
              <p class="font-medium text-primary-900">Great Circle (Shortest Path)</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
