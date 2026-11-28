import { Link } from 'react-router-dom';
import './Button.css';

/**
 * Gumbi iz Figme:
 *  primary   – crvena pozadina, bijeli tekst ("button")
 *  secondary – bijela pozadina, crveni rub i tekst ("button sekundarni")
 *  white     – bijela pozadina bez ruba (na plavoj pozadini)
 *  form      – plavi gumb pune širine u formama ("button prijava")
 */
export default function Button({ variant = 'primary', to, href, className = '', children, ...rest }) {
  const cls = `btn btn--${variant} ${className}`.trim();
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}
