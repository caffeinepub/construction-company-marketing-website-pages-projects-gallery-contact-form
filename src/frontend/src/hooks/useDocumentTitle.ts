import { useEffect } from 'react';
import { companyContent } from '@/content/companyContent';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    const fullTitle = title === 'Home' 
      ? companyContent.name 
      : `${title} | ${companyContent.name}`;
    document.title = fullTitle;
  }, [title]);
}
