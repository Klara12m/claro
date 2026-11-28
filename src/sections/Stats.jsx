import Decor from '../components/Decor';
import './Stats.css';

const CARDS = [
  { boja: 'plava', broj: '4.8', zvjezdica: true, opis: 'Prosječna ocjena korisnika' },
  { boja: 'zuta', broj: '100+', opis: 'Iskusnih predavača' },
  { boja: 'crvena', broj: '150k+', opis: 'Recenzija predavača s 5 zvjezdica' },
];

function Card({ c }) {
  return (
    <div className={`stat-card stat-card--${c.boja}`}>
      <div className="stat-card__content">
        <p className="stat-card__num">{c.broj}{c.zvjezdica && <span className="stat-card__star">☆</span>}</p>
        <p className="stat-card__label">{c.opis}</p>
      </div>
    </div>
  );
}

/**
 * Statistika – "stats animation" iz Figme:
 * kartice su složene u špil, a na hover se poravnaju u red (Smart animate 300 ms).
 */
export default function Stats() {
  return (
    <section className="stats" aria-label="Claro u brojkama">
      <Decor section="stats" />
      <div className="stats__deck">
        {CARDS.map((c) => <Card key={c.boja} c={c} />)}
      </div>
      <ul className="stats__mobile">
        {CARDS.map((c) => <li key={c.boja}><Card c={c} /></li>)}
      </ul>
    </section>
  );
}
