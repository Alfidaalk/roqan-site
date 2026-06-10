import Header from './components/Header';
import Hero from './components/Hero';
import Proof from './components/Proof';
import Features from './components/Features';
import Quote from './components/Quote';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="site" data-mood="editorial" data-accent="warm">
      <Header />
      <Hero />
      <Proof />
      <Features />
      <Quote />
      <CTA />
      <Footer />
    </div>
  );
}
