import { LandingBackground, LandingHero } from '@/components/landing';

interface LandingPageProps {
  onBeginJourney: () => void;
}

export function LandingPage({ onBeginJourney }: LandingPageProps) {
  return (
    <>
      <LandingBackground />
      <div className="relative" style={{ zIndex: 'var(--z-content)' }}>
        <LandingHero onBeginJourney={onBeginJourney} />
      </div>
    </>
  );
}
