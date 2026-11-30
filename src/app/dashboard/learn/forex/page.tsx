import { PhaseTrackView } from "../PhaseTrackView";
import { FOREX_PHASES } from "../tracksData";

export default function ForexLearnPage() {
  return (
    <PhaseTrackView
      title="Forex Course"
      subtitle="A structured learning path from Forex foundations to trading mechanics, market analysis, risk management, and building your own trading process."
      badgeText="Beta · 4 Phases"
      phases={FOREX_PHASES}
    />
  );
}
