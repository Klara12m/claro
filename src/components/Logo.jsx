import { Link } from 'react-router-dom';

/** Logotip "claro" – znak + riječ (SVG iz Figme). `white` koristi bijelu verziju iz footera. */
export default function Logo({ white = false, small = false, className = '', onClick }) {
  if (white) {
    return (
      <Link to="/" onClick={onClick} className={`logo logo--white ${className}`} aria-label="Claro – početna">
        <img src="/assets/icons/logo-white.svg" width="114" height="33" alt="" />
      </Link>
    );
  }
  return (
    <Link to="/" onClick={onClick} className={`logo ${small ? 'logo--small' : ''} ${className}`} aria-label="Claro – početna">
      <img className="logo__mark" src="/assets/icons/logo-mark.svg" width="46" height="46" alt="" />
      <img className="logo__text" src="/assets/icons/logo-text.svg" width="108" height="36" alt="" />
    </Link>
  );
}
