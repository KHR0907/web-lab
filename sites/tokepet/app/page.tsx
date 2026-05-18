import { StickyNav } from '@/components/nav/StickyNav';
import { Hero } from '@/components/hero/Hero';
import { LogoStrip } from '@/components/social/LogoStrip';
import { FeatureGrid } from '@/components/features/FeatureGrid';
import { PricingTable } from '@/components/pricing/PricingTable';
import { FAQ } from '@/components/faq/FAQ';
import { Footer } from '@/components/footer/Footer';

export default function Page() {
  return (
    <>
      <StickyNav />
      <main id="main">
        <Hero />
        <LogoStrip />
        <FeatureGrid />
        <PricingTable />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
