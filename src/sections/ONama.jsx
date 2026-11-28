import Button from '../components/Button';
import Decor from '../components/Decor';
import { useSectionNav } from '../useSectionNav';
import './ONama.css';

export default function ONama() {
  const { toLoading } = useSectionNav();
  return (
    <section className="onama" id="o-nama">
      <Decor section="onama" />
      <div className="container onama__inner">
        <div className="onama__text">
          <h2 className="heading-1">Znanje dostupno svima</h2>
          <div className="tekst onama__copy">
            <p>Claro je besplatna digitalna platforma za učenje stranih jezika, stvorena kako bi obrazovanje bilo dostupno svima, bez financijskih i geografskih ograničenja.</p>
            <p>Kroz strukturirane online programe pomaže korisnicima razviti jezične i komunikacijske vještine u fleksibilnom okruženju te potiče cjeloživotno učenje i profesionalni razvoj.</p>
          </div>
          <Button href="/ucitavanje" onClick={toLoading}>Pogledaj više →</Button>
        </div>
        <img className="onama__illu" src="/assets/illu/o-nama.svg" width="647" height="731" alt="Ilustracija: djevojka uči za računalom" />
      </div>
    </section>
  );
}
