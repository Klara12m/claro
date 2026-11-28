import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import ONama from '../sections/ONama';
import Jezici from '../sections/Jezici';
import Programi from '../sections/Programi';
import Projekti from '../sections/Projekti';
import Stats from '../sections/Stats';
import Faq from '../sections/Faq';
import Bottom from '../sections/Bottom';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ONama />
        <Jezici />
        <Programi />
        <Projekti />
        <Stats />
        <Faq />
        <Bottom />
      </main>
      <Footer />
    </>
  );
}
