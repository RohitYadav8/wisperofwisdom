import { HomeShell } from "../../../features/home/home-shell";
import { Backdrop } from "../../../features/home/latest-reviews";
import { container } from "../../../components/lux/ui";
import { ContactHero } from "../../../features/contact/contact-hero";
import { ContactInfo } from "../../../features/contact/contact-info";
import { ContactForm } from "../../../features/contact/contact-form";
import { LiveArea } from "../../../components/lux/live-area";
import { LondonLocator } from "../../../features/contact/london-locator";

export default function ContactPage() {
  return (
    <HomeShell>
      <div className="lux-product">
        <ContactHero />

        <LiveArea className="relative">
          <Backdrop />
          <div className={`${container} grid items-start gap-8 py-16 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-10 lg:py-24`}>
            <div className="grid min-w-0 gap-5">
              <LondonLocator />
              <ContactInfo />
            </div>
            <ContactForm />
          </div>
        </LiveArea>
      </div>
    </HomeShell>
  );
}
