import { useAppNavigation } from '@/hooks/useAppNavigation';
import { AppLayout } from '@/layouts/AppLayout';
import { LandingPage } from '@/pages/LandingPage';
import { TimelinePage } from '@/pages/TimelinePage';
import { cn } from '@/lib/cn';

export function App() {
  const { currentPage, isTransitioning, navigateTo } = useAppNavigation('landing');

  const handleBeginJourney = () => {
    navigateTo('journey');
  };

  return (
    <AppLayout>
      <div
        className={cn(
          'transition-opacity duration-400',
          isTransitioning ? 'opacity-0' : 'opacity-100',
        )}
      >
        {currentPage === 'landing' && (
          <LandingPage onBeginJourney={handleBeginJourney} />
        )}
        {currentPage === 'journey' && <TimelinePage />}
      </div>
    </AppLayout>
  );
}
