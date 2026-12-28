/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {OfflineIndicator} from './components/OfflineIndicator';

const BMHB_APP_URL = '/assets/aistudio/Sounding_BMHB_e073ee6a.html?v=26.2';

export default function App() {
  return (
    <div className="relative flex flex-col w-full h-[100dvh] bg-[#07252a] overflow-hidden pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)]">
      <OfflineIndicator />

      {/* Main BMHB Sounding Application (100% original logic, calibration & cloud sync preserved) */}
      <iframe
        src={BMHB_APP_URL}
        title="Sistem Sounding & Stoper Tangki - Bumiharjo Bulking Station"
        className="flex-1 min-h-0 w-full border-0 block bg-[#eef4f3]"
        allow="clipboard-write; clipboard-read; autoplay"
      />
    </div>
  );
}
