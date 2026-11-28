import { useState, useEffect } from 'preact/hooks';

interface CertificateData {
  valid: boolean;
  person_name?: string;
  person_code?: string;
  person_name_ur?: string;
  sadat_generation?: number;
  branch_name?: string;
  issued_date?: string;
  issuer?: string;
  certificate_id?: string;
  error?: string;
}

export default function CertificateVerify({ token }: { token: string }) {
  const [data, setData] = useState<CertificateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function verify() {
      setLoading(true);
      try {
        const res = await fetch(`/api/certificate/verify/${token}`);
        if (res.ok) {
          const result = await res.json();
          setData(result);
        } else {
          const err = await res.json();
          setError(err.message || 'Certificate not found');
        }
      } catch (e) {
        setError('Verification failed. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    verify();
  }, [token]);

  // Generate QR code after data loads
  useEffect(() => {
    if (data?.certificate_id && qrRef.current) {
      // Simple QR code generation using a library or API
      // For now, show placeholder
    }
  }, [data]);

  if (loading) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-primary-50">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mx-auto mb-4"></div>
          <p class="text-primary-600">Verifying certificate...</p>
        </div>
      </div>
    );
  }

  if (error || !data?.valid) {
    return (
      <div class="min-h-screen flex items-center justify-center bg-primary-50 p-4">
        <div class="max-w-md mx-auto text-center card p-8">
          <div class="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <span class="text-3xl">✗</span>
          </div>
          <h2 class="text-2xl font-bold text-red-600 mb-2">Invalid Certificate</h2>
          <p class="text-primary-600 mb-4">{error || 'This certificate could not be verified.'}</p>
          <p class="text-sm text-primary-500">Please check the certificate ID and try again.</p>
          <a href="/certificate/generate" class="btn-primary mt-4 inline-block">Generate New Certificate</a>
        </div>
      </div>
    );
  }

  const cert = data!;

  return (
    <div class="min-h-screen bg-primary-50 py-12 px-4">
      <div class="max-w-3xl mx-auto">
        <article class="card p-8 relative overflow-hidden">
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
            <span class="text-6xl font-bold text-primary-200 rotate-[-15deg]">SADAT LINEAGE</span>
          </div>

          <header class="text-center mb-8 relative z-10">
            <div class="flex items-center justify-center gap-2 mb-4">
              <span class="text-3xl">📜</span>
              <h1 class="text-3xl font-bold text-primary-900">Certificate of Lineage</h1>
            </div>
            <p class="text-primary-600">Shajra-e-Nasab Verification</p>
          </header>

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

            <div class="p-4 bg-white rounded-xl border border-primary-100">
              <p class="text-sm text-primary-500">Issuer</p>
              <p class="font-medium text-primary-900">{cert.issuer || 'SADAT LINEAGE Trust'}</p>
            </div>
          </div>

          <div class="mt-8 text-center relative z-10">
            <div class="inline-block p-4 bg-white rounded-xl border border-primary-100">
              <div id="qrcode" class="w-32 h-32 mx-auto"></div>
              <p class="mt-2 text-sm text-primary-500">Scan to verify</p>
              <p class="text-xs text-primary-400 font-mono mt-1">SL-{cert.certificate_id}</p>
            </div>
          </div>

          <footer class="mt-8 pt-6 border-t border-primary-100 text-center relative z-10">
            <p class="text-sm text-primary-500 mb-1">Authorized Signatory</p>
            <p class="font-medium text-primary-900">SADAT LINEAGE Trust</p>
            <p class="text-xs text-primary-400 mt-2">Verify online at: sadat-lineage.org/certificate/verify/{cert.certificate_id}</p>
          </footer>
        </article>

        <div class="mt-6 flex gap-4 justify-center">
          <a href="/certificate/generate" class="btn-primary">Generate New Certificate</a>
        </div>
      </div>
    </div>
  );
}
