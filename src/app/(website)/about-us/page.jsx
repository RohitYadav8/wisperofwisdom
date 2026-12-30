import "./about.css";

import { AboutBanner } from "../../../features/about/about-banner";
import { AboutBookInfo } from "../../../features/about/about-book-info";
import { AboutCommunity } from "../../../features/about/about-community";
import { AboutIntro } from "../../../features/about/about-intro";
import { AboutStats } from "../../../features/about/about-stats";
import { AboutTestimonials } from "../../../features/about/about-testimonials";
import { HomeShell } from "../../../features/home/home-shell";

/* Section order matches the live site's About Us page. */
export default function AboutPage() {
  return (
    <HomeShell>
      <div className="lux-about">
        <AboutBanner />
        <AboutIntro />
        <AboutBookInfo />
        <AboutTestimonials />
        <AboutCommunity />
        <AboutStats />
      </div>
    </HomeShell>
  );
}
