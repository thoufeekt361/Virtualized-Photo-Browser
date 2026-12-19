import { useEffect } from 'react';

interface KeyboardNavigationOptions {
  enabled: boolean;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function useKeyboardNavigation({
  enabled,
  onClose,
  onPrevious,
  onNext,
}: KeyboardNavigationOptions) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrevious();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onClose, onNext, onPrevious]);
}