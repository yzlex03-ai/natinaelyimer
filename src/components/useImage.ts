import { useRef, useState, useEffect } from 'react';

// A prerendered image can finish loading before React attaches its error listener.
export function useImage() {
  const [missing, setMissing] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (ref.current?.complete && !ref.current.naturalWidth) setMissing(true);
  }, []);
  return { missing, imageProps: { ref, onError: () => setMissing(true) } };
}
