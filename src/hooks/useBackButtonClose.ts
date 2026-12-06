import { useEffect, useRef } from 'react';

let nextOverlayId = 1;
const openOverlayStack: number[] = [];

/**
 * Intercepts the browser/Android Back button while a modal or drawer is open,
 * closing only the topmost overlay instead of exiting the app.
 */
export function useBackButtonClose(isOpen: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const id = nextOverlayId++;
    let closedByPopState = false;

    const prevState =
      window.history.state && typeof window.history.state === 'object'
        ? window.history.state
        : {};

    openOverlayStack.push(id);
    window.history.pushState({ ...prevState, __overlayId: id }, '', window.location.href);

    const handlePopState = () => {
      const isTopmost = openOverlayStack[openOverlayStack.length - 1] === id;
      const currentId = window.history.state?.__overlayId;
      if (isTopmost && currentId !== id) {
        closedByPopState = true;
        openOverlayStack.pop();
        onCloseRef.current();
      }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      const idx = openOverlayStack.indexOf(id);
      if (idx !== -1) openOverlayStack.splice(idx, 1);

      if (!closedByPopState && window.history.state?.__overlayId === id) {
        window.history.back();
      }
    };
  }, [isOpen]);
}
