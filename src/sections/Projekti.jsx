import Button from '../components/Button';
import { useSectionNav } from '../useSectionNav';
import './Projekti.css';

export default function Projekti() {
  const { toLoading } = useSectionNav();
  return (
    <section className="projekti" id="projekti">
      <div className="projekti__panel">
        <img className="projekti__uzorak" src="/assets/illu/projekti-uzorak.svg" width="558" height="452" alt="" aria-hidden="true" />
        <img className="projekti__dot" src="/assets/illu/projekti-arc.svg" width="16" height="16" alt="" aria-hidden="true" />
        <div className="container projekti__content">
          <div className="projekti__copy">
            <h2 className="heading-1">Projekti i suradnje</h2>
            <div className="tekst projekti__text">
              <p>Claro je neprofitna edukacijska inicijativa koja se financira kroz partnerstva, projekte i institucionalnu podršku.</p>
              <p>Osnovni programi dostupni su besplatno, dok se održivost osigurava kroz suradnje i projektne potpore. Kroz rad s obrazovnim i kulturnim institucijama, Claro potiče razvoj digitalnih kompetencija, cjeloživotno učenje i jezičnu pismenost.</p>
            </div>
          </div>
          <Button href="/ucitavanje" onClick={toLoading}>Pogledaj više →</Button>
        </div>
      </div>
    </section>
  );
}
