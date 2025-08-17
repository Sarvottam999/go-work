import {
  FAQ,
  Featured,
  FinancialFuture,
  FinancilaFreedom,
  HeroSection,
  IntroSection,
  JoinSection,
  OffersSection,
} from '@/components';

export default function Home() {
  return (
    <main>
      <HeroSection />
      {/* <Featured /> */}
      <section id="about">

      <FinancilaFreedom />
      </section>

      <section id="feature">
      <OffersSection />

      </section>
      <FinancialFuture />

      {/* <IntroSection /> */}
      {/* <JoinSection /> */}
      <section id="faq">
      <FAQ />
      </section>
    </main>
  );
}
