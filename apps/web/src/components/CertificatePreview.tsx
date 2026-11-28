import { useState, useEffect } from 'preact/hooks';

interface CertificateData {
  person_name: string;
  person_code: string;
  person_name_ur: string;
  sadat_generation: number;
  branch_name: string;
  issued_date: string;
  certificate_id: string;
  lineage: Array<{ name: string; generation: number }>;
  issuer: string;
  qr_data: string;
}

export default function CertificatePreview({ token }: { token: string }) {
  const [data, setData] = useState<CertificateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCert() {
      setLoading(true);
      try {
        // Mock data - replace with API call
        const mockData: CertificateData = {
          person_name: 'Syed Zaheen Akhtar',
          person_code: 'NSP-100218',
          person_name_ur: 'سید ذہین اختر',
          sadat_generation: 40,
          branch_name: 'Sadat Makki (Branch 12)',
          issued_date: '15 Shawwal 1446 AH / 2025-04-15',
          certificate_id: 'SL-2025-001234',
          lineage: [
            { name: 'Imam Ali (as)', generation: 1 },
            { name: 'Imam Hussain (as)', generation: 2 },
            { name: 'Imam Zain-ul-Abidin (as)', generation: 3 },
            { name: 'Imam Baqir (as)', generation: 4 },
            { name: 'Imam Jafar al-Sadiq (as)', generation: 5 },
            { name: 'Imam Musa al-Kazim (as)', generation: 6 },
            { name: 'Imam Ali al-Ridha (as)', generation: 7 },
            { name: 'Imam Muhammad al-Jawad (as)', generation: 8 },
            { name: 'Imam Ali al-Hadi (as)', generation: 9 },
            { name: 'Imam Hasan al-Askari (as)', generation: 10 },
            { name: 'Imam Mahdi (atfs)', generation: 11 },
            // ... more generations
            { name: 'Syed Zaheen Akhtar', generation: 40 },
          ],
          issuer: 'SADAT LINEAGE Trust',
          qr_data: 'SL-2025-001234',
        };
        setData(mockData);
      } catch (e) {
        setError('Failed to load certificate');
      } finally {
        setLoading(false);
      }
    }
    fetchCert();
  }, [token]);

  const downloadPDF = async () => {
    // In production: use pdf-lib to generate PDF
    alert('PDF download feature coming soon!');
  };

  if (loading) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-primary-50">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mx-auto"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-primary-50 p-4">
        <div class="max-w-md mx-auto text-center card p-8">
          <h2 class="text-2xl font-bold text-red-600 mb-2">Certificate Not Found</h2>
          <p class="text-primary-600 mb-4">This certificate could not be loaded.</p>
          <a href="/certificate/generate" class="btn-primary">Generate New</a>
        </div>
      </div>
    );
  }

  const cert = data!;

  return (
    <div class="min-h-screen bg-primary-50 py-8 px-4">
      <div class="max-w-2xl mx-auto">
        {/* Certificate Card - Exact preview of PDF */}
        <article class="card p-8 relative overflow-hidden bg-white" style={{ maxWidth: '700px' }}>
          {/* Watermark */}
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
            <span class="text-7xl font-bold text-primary-200 rotate-[-15deg]">SADAT LINEAGE</span>
          </div>

          {/* Header */}
          <header class="text-center mb-8 relative z-10">
            <div class="flex items-center justify-center gap-2 mb-4">
              <span class="text-3xl">📜</span>
              <h1 class="text-3xl font-bold text-primary-900">Certificate of Lineage</h1>
            </div>
            <p class="text-primary-600">Shajra-e-Nasab Verification</p>
          </header>

          {/* Certificate Body */}
          <div class="space-y-6 relative z-10">
            <div class="p-6 bg-primary-50 rounded-xl border border-primary-100">
              <p class="text-primary-700 mb-4">This certifies that</p>
              <h2 class="text-2xl font-bold text-primary-900 mb-2">{cert.person_name}</h2>
              <p class="font-urdu text-xl text-primary-600 mb-2">{cert.person_name_ur}</p>
              <p class="text-primary-600">Person Code: <span class="font-mono font-medium">{cert.person_code}</span></p>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="p-4 bg-white rounded-xl border border-primary-100">
                <p class="text-sm text-primary-500">Sadat Generation</p>
                <p class="text-2xl font-bold text-primary-900">{cert.sadat_generation}</p>
              </div>
              <div class="p-4 bg-white rounded-xl border border-primary-100">
                <p class="text-sm text-primary-500">Branch</p>
                <p class="font-medium text-primary-900">{cert.branch_name}</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="p-4 bg-white rounded-xl border border-primary-100">
                <p class="text-sm text-primary-500">Issued Date</p>
                <p class="font-medium text-primary-900">{cert.issued_date}</p>
              </div>
              <div class="p-4 bg-white rounded-xl border border-primary-100">
                <p class="text-sm text-primary-500">Certificate ID</p>
                <p class="font-mono text-sm text-primary-700">{cert.certificate_id}</p>
              </div>
            </div>

            {/* Lineage Chain */}
            <div class="p-4 bg-white rounded-xl border border-primary-100">
              <p class="text-sm text-primary-500 mb-3">Lineage Chain (Imam Ali to Present)</p>
              <div class="space-y-1 max-h-60 overflow-y-auto">
                {cert.lineage.map((ancestor, i) => (
                  <div key={i} class="flex items-center justify-between py-1 px-2 border-b border-primary-50 last:border-0">
                    <span class="text-sm text-primary-700">{i + 1}. {ancestor.name}</span>
                    <span class="text-xs text-primary-500 font-mono">Gen {ancestor.generation}</span>
                  </div>
                ))}
              </div>
            </div>

            <div class="p-4 bg-white rounded-xl border border-primary-100">
              <p class="text-sm text-primary-500">Issuer</p>
              <p class="font-medium text-primary-900">{cert.issuer}</p>
            </div>
          </div>

          {/* QR Code */}
          <div class="mt-8 text-center relative z-10">
            <div class="inline-block p-4 bg-white rounded-xl border border-primary-100">
              <div id="qrcode" class="w-32 h-32 mx-auto"></div>
              <p class="mt-2 text-sm text-primary-500">Scan to verify</p>
              <p class="text-xs text-primary-400 font-mono mt-1">SL-{cert.certificate_id}</p>
            </div>
          </div>

          {/* Footer */}
          <footer class="mt-8 pt-6 border-t border-primary-100 text-center relative z-10">
            <p class="text-sm text-primary-500 mb-1">Authorized Signatory</p>
            <p class="font-medium text-primary-900">{cert.issuer}</p>
            <p class="text-xs text-primary-400 mt-2">Verify online: sadat-lineage.org/certificate/verify/{cert.certificate_id}</p>
          </footer>
        </article>

        {/* Actions */}
        <div class="mt-6 flex gap-4 justify-center">
          <button onClick={downloadPDF} class="btn-primary">
            🖨 Download PDF
          </button>
          <a href="/certificate/verify/{cert.certificate_id}" class="btn-outline">
            Verify Online
          </a>
          <a href="/certificate/generate" class="btn-ghost">
            Generate New
          </a>
        </div>
      </div>
    </div>
  );
}
