import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · Delivered by Zay (DBZ)`
      : 'Delivered by Zay (DBZ) | International Shipping from Nigeria';
  }, [title]);
}
