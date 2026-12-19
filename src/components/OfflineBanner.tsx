import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

interface OfflineBannerProps {
  message: string;
}

export function OfflineBanner({ message }: OfflineBannerProps) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="w-full bg-[#172554] text-[#F5EFE0] px-4 py-2 text-xs font-medium flex items-center justify-center gap-2 no-print"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#D7B978] shrink-0" />
      <span>{message}</span>
    </div>
  );
}
