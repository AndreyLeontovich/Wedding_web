
import Header from '../../components/header/Header';
import Hero from '../../components/hero/Hero';
import Portfolio from '../../components/portfolio/Portfolio';
import Packages from '../../components/packages/Packages';
import About from '../../components/about/About';
import Booking from '../../components/booking/Booking';
import Footer from '../../components/footer/Footer';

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
