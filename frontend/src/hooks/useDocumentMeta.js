import { useEffect } from 'react';

/**
 * Sets document.title and the meta description tag. Stands in for a
 * proper SSR head-management solution, which the production deployment
 * phase can introduce without changing how pages call this hook.
 */
export function useDocumentMeta(title, description) {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = `${title} | NEWSROOM`;

    let metaTag = document.querySelector('meta[name="description"]');
    let createdTag = false;
    if (description) {
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute('name', 'description');
        document.head.appendChild(metaTag);
        createdTag = true;
      }
      metaTag.setAttribute('content', description);
    }

    return () => {
      document.title = previousTitle;
      if (createdTag && metaTag) metaTag.remove();
    };
  }, [title, description]);
}
