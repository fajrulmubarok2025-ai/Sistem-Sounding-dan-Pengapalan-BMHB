import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-center gap-2 bg-amber-600/95 text-white text-xs font-medium px-3 py-1.5 shadow-md backdrop-blur-sm"
      style={{paddingTop: 'max(0.375rem, env(safe-area-inset-top))'}}
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Mode offline — Aplikasi tetap bisa dipakai & data tersimpan di HP</span>
    </div>
  );
}
