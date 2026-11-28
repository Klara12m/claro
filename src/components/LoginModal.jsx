import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Field } from './Field';
import Button from './Button';
import './LoginModal.css';

/** Modal "Prijava" – preko zamućene stranice, s validacijom (ekrani prijava / prijava input / prijava error). */
export default function LoginModal({ open, onClose }) {
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!email.trim()) err.email = 'Molimo unesite email';
    else if (!/^\S+@\S+\.\S+$/.test(email)) err.email = 'Molimo unesite ispravan email';
    if (!lozinka) err.lozinka = 'Molimo unesite lozinku';
    setErrors(err);
    if (!Object.keys(err).length) { onClose(); navigate('/ucitavanje'); }
  };

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal__card" role="dialog" aria-modal="true" aria-labelledby="prijava-naslov" onSubmit={submit} noValidate>
        <div className="modal__top">
          <h2 id="prijava-naslov" className="heading-1">Prijava</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Zatvori">
            <img src="/assets/icons/close.svg" width="46" height="46" alt="" />
          </button>
        </div>
        <div className="modal__fields">
          <Field autoFocus type="email" placeholder="Email" autoComplete="email" value={email}
            onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <Field type="password" placeholder="Lozinka" autoComplete="current-password" value={lozinka}
            onChange={(e) => setLozinka(e.target.value)} error={errors.lozinka} />
        </div>
        <div className="modal__actions">
          <Button variant="form" type="submit">Prijavi se</Button>
          <p className="auth-switch">Nemaš račun? <Link to="/registracija" onClick={onClose}>Registriraj se</Link></p>
        </div>
      </form>
    </div>
  );
}
