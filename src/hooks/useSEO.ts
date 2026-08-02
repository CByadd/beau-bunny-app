import { useEffect } from 'react';

/**
 * Lightweight hook to update document.title and meta description on route change.
 * Complements the static <title> in index.html for SPA navigation.
 */
export function useSEO(title: string, description?: string): void {
  useEffect(() => {
    document.title = title;

    if (description) {
      const el = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (el) {
        el.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
