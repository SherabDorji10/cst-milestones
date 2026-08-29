import { useCallback, useState } from 'react';
import type { AppPage } from '@/data/site';

interface UseAppNavigationReturn {
  currentPage: AppPage;
  isTransitioning: boolean;
  navigateTo: (page: AppPage) => void;
}

export function useAppNavigation(
  initialPage: AppPage = 'landing',
): UseAppNavigationReturn {
  const [currentPage, setCurrentPage] = useState<AppPage>(initialPage);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateTo = useCallback((page: AppPage) => {
    if (page === currentPage) return;

    setIsTransitioning(true);

    window.setTimeout(() => {
      setCurrentPage(page);
      setIsTransitioning(false);
    }, 400);
  }, [currentPage]);

  return { currentPage, isTransitioning, navigateTo };
}
