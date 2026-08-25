'use client';

import * as React from 'react';
import { Button } from '../ui/button';
import { getConsent, isAnalyticsConfigured, setConsent } from '@/lib/analytics/consent';

export function CookieConsent() {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    if (isAnalyticsConfigured() && getConsent() === 'unset') {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    setConsent(true);
    setShow(false);
  };

  const handleDecline = () => {
    setConsent(false);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 md:max-w-md">
      <div className="animate-in border border-border-inverse bg-[var(--bg-inverse-deep)] p-6 text-text-inverse slide-in-from-bottom-5">
        <h4 className="mb-2 font-display font-semibold">Penggunaan cookie</h4>
        <p className="mb-6 text-sm text-text-inverse-secondary">
          Kami menggunakan cookie untuk meningkatkan pengalaman Anda dan menganalisis trafik situs.
          Dengan melanjutkan, Anda menyetujui penggunaan cookie kami.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="primary" size="sm" onClick={handleAccept} className="w-full sm:w-auto">
            Terima
          </Button>
          <Button variant="secondary" size="sm" onClick={handleDecline} className="w-full border-border-inverse text-text-inverse hover:bg-[var(--navy-800)] sm:w-auto">
            Tolak
          </Button>
        </div>
      </div>
    </div>
  );
}


