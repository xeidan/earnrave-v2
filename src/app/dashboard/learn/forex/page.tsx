import { PhaseTrackView } from "../PhaseTrackView";
import { FOREX_PHASES, FOREX_RESOURCES } from "../forex-curriculum";

export default function ForexLearnPage() {
  return (
    <PhaseTrackView
      title="Forex Beginner Class"
      subtitle="Start with the foundations. Learn how currencies are exchanged, how trades work, how to understand the market and how to manage risk."
      badgeText="BEGINNER · 4 PHASES"
      phases={FOREX_PHASES}
      basePath="/dashboard/learn/forex"
      resources={FOREX_RESOURCES}
    />
  );
}
