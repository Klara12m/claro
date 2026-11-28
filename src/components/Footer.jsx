import Logo from './Logo';
import { useSectionNav } from '../useSectionNav';
import './Footer.css';

const MENU = [
  ['O nama', 'o-nama'],
  ['Jezici', 'jezici'],
  ['Programi', 'programi'],
  ['Projekti', 'projekti'],
  ['FAQ', 'faq'],
];
const SOCIAL = [
  ['YouTube', 'youtube'],
  ['Facebook', 'facebook'],
  ['X (Twitter)', 'twitter'],
  ['Instagram', 'instagram'],
  ['LinkedIn', 'linkedin'],
];

export default function Footer() {
  const { toSection, toLoading } = useSectionNav();
  return (
    <footer className="footer">
      <div className="footer__dark">
        <img className="footer__illu" src="/assets/illu/footer.svg" width="463" height="256" alt="" aria-hidden="true" />
        <div className="container">
          <div className="footer__content">
            <div className="footer__top">
              <Logo white onClick={toSection('top')} />
              <nav className="footer__menu" aria-label="Podnožje">
                {MENU.map(([label, id]) => (
                  <a key={id} href={`/#${id}`} onClick={toSection(id)}>{label}</a>
                ))}
              </nav>
            </div>
            <hr className="footer__line" />
            <div className="footer__bottom">
              <p>Claro © 2026. All rights reserved.</p>
              <div className="footer__social">
                {SOCIAL.map(([name, icon]) => (
                  <a key={icon} href="/ucitavanje" onClick={toLoading} aria-label={name}>
                    <span className="icon-mask footer__icon" style={{ '--icon': `url(/assets/icons/${icon}.svg)` }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
