import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '../context/LenisContext';

export const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation();
  const lenisRef = useLenis();

  useEffect(() => {
    const lenis = lenisRef?.current;

    if (hash) {
      let attempts = 0;
      let timerId = null;

      const scrollToHash = () => {
        const target = document.querySelector(hash);
        if (target) {
          if (lenis) {
            lenis.scrollTo(target, { offset: -96, duration: 0.9 });
          } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }
        if (attempts < 10) {
          attempts += 1;
          timerId = setTimeout(scrollToHash, 60);
        }
      };

      timerId = setTimeout(scrollToHash, 30);
      return () => {
        if (timerId) clearTimeout(timerId);
      };
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    return undefined;
  }, [pathname, search, hash, lenisRef]);

  return null;
};
