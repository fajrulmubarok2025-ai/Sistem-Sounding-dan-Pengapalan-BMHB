/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {OfflineIndicator} from './components/OfflineIndicator';

const BMHB_APP_URL = '/assets/aistudio/Sounding_BMHB_e073ee6a.html?v=25.3';

export default function App() {
  return (
    <div className="relative w-full h-[100dvh] bg-[#07252a] overflow-hidden">
      <OfflineIndicator />

      {/* Main BMHB Sounding Application (100% original logic, calibration & cloud sync preserved) */}
      <iframe
        src={BMHB_APP_URL}
        title="Sistem Sounding & Stoper Tangki - Bumiharjo Bulking Station"
        className="w-full h-full border-0 block bg-[#eef4f3]"
        allow="clipboard-write; clipboard-read; autoplay"
      />
    </div>
  );
}
