import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader';
import Button from '../components/Button';
import { Field } from '../components/Field';
import { useLogin } from '../loginContext';
import { useSectionNav } from '../useSectionNav';
import './Registracija.css';

const EMPTY = { ime: '', prezime: '', email: '', mob: '', datum: '', lozinka: '', potvrda: '' };

function validate(v) {
  const e = {};
  if (!v.ime.trim()) e.ime = 'Molimo unesite ime';
  if (!v.prezime.trim()) e.prezime = 'Molimo unesite prezime';
  if (!v.email.trim()) e.email = 'Molimo unesite email';
  else if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Molimo unesite ispravan email';
  if (!v.mob.trim()) e.mob = 'Molimo unesite broj mobitela';
  if (!v.datum.trim()) e.datum = 'Molimo unesite datum rođenja';
  else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(v.datum)) e.datum = 'Format datuma je DD/MM/GGGG';
  if (!v.lozinka) e.lozinka = 'Molimo unesite lozinku';
  else if (v.lozinka.length < 8) e.lozinka = 'Lozinka mora imati barem 8 znakova';
  if (!v.potvrda) e.potvrda = 'Molimo potvrdite lozinku';
  else if (v.potvrda !== v.lozinka) e.potvrda = 'Lozinke se ne podudaraju';
  return e;
}

/** Automatski dodaje kose crte dok korisnik upisuje datum (DD/MM/GGGG). */
const formatDatum = (val) => {
  const d = val.replace(/\D/g, '').slice(0, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/');
};

export default function Registracija() {
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { openLogin } = useLogin();
  const { toLoading } = useSectionNav();

  const set = (k) => (e) => {
    const val = k === 'datum' ? formatDatum(e.target.value) : e.target.value;
    setV({ ...v, [k]: val });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const submit = (e) => {
    e.preventDefault();
    const err = validate(v);
    setErrors(err);
    if (!Object.keys(err).length) navigate('/odabir-jezika');
  };

  const f = (k, props) => <Field value={v[k]} onChange={set(k)} error={errors[k]} {...props} />;

  return (
    <div className="auth-page">
      <AuthHeader />
      <main className="auth-page__main">
        <form className="auth-card registracija" onSubmit={submit} noValidate>
          <h1 className="heading-1">Registracija</h1>
          <div className="registracija__fields">
            <div className="registracija__row">
              {f('ime', { placeholder: 'Ime', autoComplete: 'given-name' })}
              {f('prezime', { placeholder: 'Prezime', autoComplete: 'family-name' })}
            </div>
            <div className="registracija__row">
              {f('email', { type: 'email', placeholder: 'Email', autoComplete: 'email' })}
              {f('mob', { type: 'tel', placeholder: 'Broj mobitela', autoComplete: 'tel' })}
            </div>
            {f('datum', { placeholder: 'DD/MM/GGGG', inputMode: 'numeric', 'aria-label': 'Datum rođenja' })}
            {f('lozinka', { type: 'password', placeholder: 'Lozinka', autoComplete: 'new-password' })}
            {f('potvrda', { type: 'password', placeholder: 'Potvrdi lozinku', autoComplete: 'new-password' })}

            <p className="registracija__consent">
              Izjavljujem da sam upoznat s <a href="/ucitavanje" onClick={toLoading}>Načelima obrade osobnih podataka</a> i <a href="/ucitavanje" onClick={toLoading}>Uvjetima poslovanja</a> te se želim registrirati.
            </p>
            <Button variant="form" type="submit">Registriraj se</Button>
            <p className="auth-switch">
              Imaš račun? <button type="button" className="auth-switch__btn" onClick={() => { navigate('/'); openLogin(); }}>Prijavi se</button>
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}
