import { useEffect, useRef, useState } from 'react';
import { PROGRAMS, FILTERS } from '../data/programs';
import { useSectionNav } from '../useSectionNav';
import './Programi.css';

function ProgramCard({ p, onClick }) {
  return (
    <a href="/ucitavanje" onClick={onClick} className={`program-card program-card--${p.boja}`}>
      <div className="program-card__img">
        <img src={`/assets/cards/${p.id}.svg`} width="345" height="389" alt="" />
      </div>
      <div className="program-card__body">
        <span className="program-card__cat">{p.kategorija}</span>
        <h3 className="heading-2 program-card__title">{p.naslov}</h3>
        <p className="program-card__desc">{p.opis}</p>
      </div>
    </a>
  );
}

export default function Programi() {
  const trackRef = useRef(null);
  const { toLoading } = useSectionNav();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [page, setPage] = useState(0);

  const list = active ? PROGRAMS.filter((p) => p.filter === active || p.kategorija === active) : PROGRAMS;

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild;
    if (card) setPage(Math.round(el.scrollLeft / (card.offsetWidth + 24)));
  };

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    update();
  }, [active]);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0) : 400;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const dots = Math.min(3, list.length);

  return (
    <section className="programi" id="programi">
      <div className="container programi__inner">
        <div className="programi__top">
          <h2 className="heading-1">Programi</h2>
          <button className={`programi__filter-btn ${filtersOpen ? 'is-active' : ''}`} onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen} aria-label="Filtriraj programe">
            <span className="icon-mask programi__filter-icon" style={{ '--icon': 'url(/assets/icons/filter.svg)' }} aria-hidden="true" />
          </button>
        </div>

        {filtersOpen && (
          <div className="programi__filters" role="group" aria-label="Filteri">
            {FILTERS.map((f) => (
              <button key={f} className={`filter-chip ${active === f ? 'is-active' : ''}`} onClick={() => setActive(active === f ? null : f)} aria-pressed={active === f}>
                {f}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="programi__track" ref={trackRef} onScroll={update}>
        {list.map((p) => <ProgramCard key={p.id} p={p} onClick={toLoading} />)}
      </div>

      <div className="container">
        <div className="programi__arrows">
          <button className="arrow arrow--left" onClick={() => scrollBy(-1)} aria-label="Prethodni programi">
            <img src="/assets/icons/chevron-right.svg" width="38" height="38" alt="" />
          </button>
          <button className="arrow" onClick={() => scrollBy(1)} aria-label="Sljedeći programi">
            <img src="/assets/icons/chevron-right.svg" width="38" height="38" alt="" />
          </button>
        </div>
        <div className="programi__dots" aria-hidden="true">
          {Array.from({ length: dots }).map((_, i) => <span key={i} className={i === Math.min(page, dots - 1) ? 'is-active' : ''} />)}
        </div>
      </div>
    </section>
  );
}
