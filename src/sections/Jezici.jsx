import Decor from '../components/Decor';
import { LANGUAGES } from '../data/programs';
import { useSectionNav } from '../useSectionNav';
import './Jezici.css';

export default function Jezici() {
  const { toLoading } = useSectionNav();
  return (
    <section className="jezici" id="jezici">
      <Decor section="jezici" />
      <div className="container jezici__inner">
        <h2 className="heading-1">Koje jezike nudimo?</h2>
        <ul className="jezici__list">
          {LANGUAGES.map((l) => (
            <li key={l.id}>
              <a className="jezik" href="/ucitavanje" onClick={toLoading}>
                <img className="jezik__flag" src={l.zastava} width="223" height="223" alt="" />
                <span className="jezik__name">{l.naziv}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
