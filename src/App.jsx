import Navbar    from './components/Navbar';
import Hero      from './components/Hero';
import Marquee   from './components/Marquee';
import Programs  from './components/Programs';
import Stats     from './components/Stats';
import Trainers  from './components/Trainers';
import About     from './components/About';
import Pricing   from './components/Pricing';
import JoinCTA   from './components/JoinCTA';
import Contact   from './components/Contact';
import Footer    from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Programs />
        <Stats />
        <Trainers />
        <About />
        <Pricing />
        <JoinCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
