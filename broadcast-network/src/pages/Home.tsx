import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { Benefits } from '../components/Benefits';
import { Features } from '../components/Features';
import { Steps } from '../components/Steps';
import { CallToAction } from '../components/CallToAction';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        <Hero />
        <Benefits />
        <Features />
        <Steps />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
