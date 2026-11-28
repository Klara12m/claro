import Logo from './Logo';
import './AuthHeader.css';

/** Pojednostavljeni navbar (samo logotip) za registraciju i odabir jezika. */
export default function AuthHeader() {
  return (
    <header className="auth-header">
      <div className="auth-header__inner">
        <Logo />
      </div>
    </header>
  );
}
