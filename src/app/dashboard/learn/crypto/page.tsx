import { PhaseTrackView } from "../PhaseTrackView";
import { CRYPTO_PHASES } from "../tracksData";

export default function CryptoLearnPage() {
  return (
    <PhaseTrackView
      title="Crypto Course"
      subtitle="Simple 4-phase crypto starter path covering wallets/security, leverage & risk, price structure, and discipline."
      badgeText="Beta · Phases 1–4"
      phases={CRYPTO_PHASES}
    />
  );
}
