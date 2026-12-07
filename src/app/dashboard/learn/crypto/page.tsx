import { PhaseTrackView } from "../PhaseTrackView";
import { CRYPTO_PHASES } from "../crypto-curriculum";

export default function CryptoLearnPage() {
  return (
    <PhaseTrackView
      title="Crypto Beginner Class"
      subtitle="A structured introduction to cryptocurrency, blockchain technology, wallets, exchanges, crypto markets and responsible participation."
      badgeText="COMING SOON · 4 PHASES"
      phases={CRYPTO_PHASES}
      basePath="/dashboard/learn/crypto"
    />
  );
}
