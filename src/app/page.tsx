// Server component — no "use client"
// Interactive sections (nav, hero, philosophy, product) live in PageClient.
// Static sections (founder, contact, footer) are server-rendered.

import PageClient from "./components/PageClient";
import FounderSection from "./components/FounderSection";
import ContactSection from "./components/ContactSection";
import AppDownloadSection from "./components/AppDownloadSection";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <PageClient />
      <FounderSection />
      <ContactSection />
      <AppDownloadSection />
      <SiteFooter />
    </div>
  );
}
