import { HomeShell } from "../../../features/home/home-shell";
import { JournalHero } from "../../../features/journal/journal-hero";
import { DontMissOut, InsideJournal, MoreThanPages, ReadersLove } from "../../../features/journal/journal-sections";
import { JournalForm } from "../../../features/journal/journal-form";

/* Section order matches the live site's Journal page. */
export default function JournalPage() {
  return (
    <HomeShell>
      {/* .lux-product gives the same blue-to-purple buttons and focus outlines as the product page */}
      <div className="lux-product">
        <JournalHero />
        <MoreThanPages />
        <InsideJournal />
        <ReadersLove />
        <JournalForm />
        <DontMissOut />
      </div>
    </HomeShell>
  );
}
