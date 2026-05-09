'use client';

import { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Card, CardContent } from '@/components/ui/card';

export default function TestPage() {
  const [scannedValue, setScannedValue] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      'reader',
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
      },
      false
    );

    const onScanSuccess = (decodedText: string) => {
      setScannedValue(decodedText);
      setError(null);
      console.log(`Barcode scanned: ${decodedText}`);
    };

    const onScanError = (error: any) => {
      console.warn(`Scan error: ${error}`);
    };

    scanner.render(onScanSuccess, onScanError);

    return () => {
      scanner.clear();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Barcode Scanner</h1>
              <p className="text-gray-600">Point your camera at a barcode or QR code to scan</p>
            </div>

            <div className="bg-gray-100 rounded-lg overflow-hidden">
              <div id="reader" style={{ width: '100%' }} />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                <p className="font-semibold">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            )}

            {scannedValue && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-2">Scan Successful</p>
                <p className="font-mono text-lg font-bold text-green-800 break-all">{scannedValue}</p>
                <button
                  onClick={() => setScannedValue(null)}
                  className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                >
                  Clear Result
                </button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
