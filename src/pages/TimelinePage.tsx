import { Timeline, TimelineBackground } from '@/components/timeline';
import { useTimelineNavigation } from '@/hooks/useTimelineNavigation';
import { cn } from '@/lib/cn';

interface TimelinePageProps {
  className?: string;
}

export function TimelinePage({ className }: TimelinePageProps) {
  const navigation = useTimelineNavigation();

  return (
    <>
      <TimelineBackground selectedYear={navigation.selectedYear} />
      <div
        className={cn('relative page-enter', className)}
        style={{ zIndex: 'var(--z-content)' }}
      >
        <Timeline {...navigation} />
      </div>
    </>
  );
}
