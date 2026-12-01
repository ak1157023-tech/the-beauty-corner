import { useEffect } from 'react';

const BRAND = 'The Beauty Corner';

// Sets the browser tab title and the search-engine description for the current page.
export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND}` : `${BRAND} | Elegance in Every Detail`;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}
