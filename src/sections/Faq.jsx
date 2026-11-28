import { useState } from 'react';
import Button from '../components/Button';
import Decor from '../components/Decor';
import { FAQ } from '../data/programs';
import { useSectionNav } from '../useSectionNav';
import './Faq.css';

export default function Faq() {
  const [open, setOpen] = useState(null);
  const { toLoading } = useSectionNav();
  return (
    <section className="faq" id="faq">
      <div className="faq__panel">
        <Decor section="faq" />
        <div className="container faq__inner">
          <h2 className="heading-1">Često postavljena pitanja</h2>
          <div className="faq__row">
            <div className="faq__illu">
              <img src="/assets/illu/faq.svg" width="581" height="657" alt="Ilustracija: mladić za laptopom" />
            </div>
            <div className="faq__right">
              <ul className="faq__list">
                {FAQ.map((f, i) => {
                  const isOpen = open === i;
                  return (
                    <li key={f.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button className="faq-item__q" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}>
                        <span>{f.q}</span>
                        <img src="/assets/icons/chevron-down.svg" width="24" height="24" alt="" />
                      </button>
                      <div id={`faq-a-${i}`} className="faq-item__a" role="region" hidden={!isOpen}>
                        <p>{f.a}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="faq__cta">
                <p className="heading-1">Niste pronašli odgovor?</p>
                <Button href="/ucitavanje" onClick={toLoading}>Kontaktirajte nas</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
