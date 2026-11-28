import Button from '../components/Button';
import Decor from '../components/Decor';
import { useSectionNav } from '../useSectionNav';
import './Hero.css';

export default function Hero() {
  const { toLoading } = useSectionNav();
  return (
    <section className="hero" id="pocetak">
      <Decor section="hero" />
      <div className="container hero__inner">
        <h1 className="heading-big hero__title">Uči jezike besplatno. Bilo gdje. Bilo kada.</h1>
        <div className="hero__buttons">
          <Button to="/registracija" className="hero__primary">Registriraj se</Button>
          <Button variant="secondary" href="/ucitavanje" onClick={toLoading}>Istraži programe →</Button>
        </div>
      </div>
      <img className="hero__mobile-illu" src="/assets/illu/o-nama.svg" width="647" height="731" alt="" />
    </section>
  );
}
