import { PhaseTrackView } from "../PhaseTrackView";
import { FOREX_PHASES } from "../tracksData";

export default function ForexLearnPage() {
  return (
    <PhaseTrackView
      title="Forex Course"
      subtitle="Simple 4-phase forex path from market basics and pairs to sessions, pips/lots, analysis, and your trading plan."
      badgeText="Beta · Phases 1–4"
      phases={FOREX_PHASES}
    />
  );
}
