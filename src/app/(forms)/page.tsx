import Header from '@root/components/header/Header';
import Hero from '@root/components/hero/Hero';
import Portfolio from '@root/components/portfolio/Portfolio';
import Packages from '@root/components/packages/Packages';
import About from '@root/components/about/About';
import Booking from '@root/components/booking/Booking';
import Footer from '@root/components/footer/Footer';

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Portfolio />
        <Packages />
        <About />
        <Booking />
      </main>

      <Footer />
    </>
  );
}