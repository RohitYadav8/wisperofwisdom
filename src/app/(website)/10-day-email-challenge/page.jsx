import { HomeShell } from "../../../features/home/home-shell";
import { ChallengeHero } from "../../../features/challenge/challenge-hero";
import { WhyJoin } from "../../../features/challenge/why-join";
import { HowItWorks } from "../../../features/challenge/how-it-works";
import { JourneyCta } from "../../../features/challenge/journey-cta";
import { ChallengeForm } from "../../../features/challenge/challenge-form";

export default function TenDayEmailChallengePage() {
  return (
    <HomeShell>
      {/* .lux-product gives the same blue-to-purple buttons and focus outlines as the product page */}
      <div className="lux-product">
        <ChallengeHero />
        <WhyJoin />
        <HowItWorks />
        <JourneyCta />
        <ChallengeForm />
      </div>
    </HomeShell>
  );
}
