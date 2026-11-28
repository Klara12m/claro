import { useState } from 'react';
import Logo from './Logo';
import Button from './Button';
import { useLogin } from '../loginContext';
import { useSectionNav } from '../useSectionNav';
import './Navbar.css';

const JEZICI = ['Francuski', 'Njemački', 'Španjolski'];
const PROGRAMI = ['Srednjoškolci', 'Odrasli', 'Početnici', 'Profesionalci', 'Napredni govornici'];

function Chevron() {
  return <span className="icon-mask nav-chevron" style={{ '--icon': 'url(/assets/icons/menu-chevron.svg)' }} aria-hidden="true" />;
}

/** Stavka s krugom podizbornika – krug se pojavi kad je miš iznad stavke (Mouse enter u Figmi). */
function Dropdown({ label, items, variant, onSection, onItem }) {
  return (
    <div className={`nav-dd nav-dd--${variant}`}>
      <a href={`#${variant}`} className={`nav-link nav-link--${variant}`} onClick={onSection} aria-haspopup="true">
        {label}
        <Chevron />
      </a>
      <div className="nav-dd__circle" role="menu">
        {items.map((it) => (
          <a key={it} href="/ucitavanje" role="menuitem" onClick={onItem}>{it}</a>
        ))}
      </div>
    </div>
  );
}

function MobileGroup({ label, items, onItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`m-menu__group ${open ? 'is-open' : ''}`}>
      <button className="m-menu__link" onClick={() => setOpen(!open)} aria-expanded={open}>
        {label}
        <Chevron />
      </button>
      {open && items.map((it) => <a key={it} className="m-menu__sub" href="/ucitavanje" onClick={onItem}>{it}</a>)}
    </div>
  );
}

/** Glavna navigacija (desktop + responzivni izbornik). Stavke scrollaju do sekcija, kao u prototipu. */
export default function Navbar() {
  const { openLogin } = useLogin();
  const { toSection, toLoading } = useSectionNav();
  const [menuOpen, setMenuOpen] = useState(false);

  // na mobitelu zatvori izbornik nakon odabira
  const m = (fn) => (e) => { setMenuOpen(false); fn(e); };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Logo onClick={m(toSection('top'))} />

        <nav className="navbar__nav" aria-label="Glavna navigacija">
          <a className="nav-link nav-link--onama" href="#o-nama" onClick={toSection('o-nama')}>O nama</a>
          <Dropdown label="Jezici" items={JEZICI} variant="jezici" onSection={toSection('jezici')} onItem={toLoading} />
          <Dropdown label="Programi" items={PROGRAMI} variant="programi" onSection={toSection('programi')} onItem={toLoading} />
          <a className="nav-link nav-link--projekti" href="#projekti" onClick={toSection('projekti')}>Projekti</a>
          <a className="nav-link nav-link--faq" href="#faq" onClick={toSection('faq')}>FAQ</a>
        </nav>

        <div className="navbar__actions">
          <button className="navbar__search" aria-label="Pretraži" onClick={toLoading}>
            <img src="/assets/icons/search-icon.svg" width="55" height="57" alt="" />
          </button>
          <Button className="navbar__login" onClick={openLogin}>Prijavi se</Button>
        </div>

        <button className="navbar__burger" aria-label={menuOpen ? 'Zatvori izbornik' : 'Otvori izbornik'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <img src={menuOpen ? '/assets/icons/close-mobile.svg' : '/assets/icons/hamburger.svg'} width="32" height="32" alt="" />
        </button>
      </div>

      {menuOpen && (
        <div className="m-menu">
          <a className="m-menu__link" href="#o-nama" onClick={m(toSection('o-nama'))}>O nama</a>
          <MobileGroup label="Jezici" items={JEZICI} onItem={m(toLoading)} />
          <MobileGroup label="Programi" items={PROGRAMI} onItem={m(toLoading)} />
          <a className="m-menu__link" href="#projekti" onClick={m(toSection('projekti'))}>Projekti</a>
          <a className="m-menu__link" href="#faq" onClick={m(toSection('faq'))}>FAQ</a>
          <button className="m-menu__login" onClick={() => { setMenuOpen(false); openLogin(); }}>Prijavi se</button>
        </div>
      )}
    </header>
  );
}
