import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader';
import Button from '../components/Button';
import { SelectField } from '../components/Field';
import { LANGUAGES } from '../data/programs';
import './OdabirJezika.css';

const TECAJEVI = ['Srednjoškolci', 'Odrasli', 'Profesionalci'];
const RAZINE = ['Početnici (A1–A2)', 'Napredni govornici (B1–B2)', 'Profesionalci (C1)'];

/** Registracija – odabir jezika, tečaja i razine (s error stanjima iz Figme). */
export default function OdabirJezika() {
  const [jezik, setJezik] = useState(null);
  const [tecaj, setTecaj] = useState('');
  const [razina, setRazina] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!jezik) err.jezik = 'Molimo odaberite jezik';
    if (!tecaj) err.tecaj = 'Molimo odaberite tečaj';
    if (!razina) err.razina = 'Molimo odaberite razinu';
    setErrors(err);
    if (!Object.keys(err).length) navigate('/ucitavanje');
  };

  return (
    <div className="auth-page">
      <AuthHeader />
      <main className="auth-page__main odabir-main">
        <form className="auth-card odabir" onSubmit={submit} noValidate>
          <div className="odabir__head">
            <h1 className="odabir__title">Odaberi jezik</h1>
            {errors.jezik && <p className="odabir__error" role="alert">{errors.jezik}</p>}
          </div>

          <div className="odabir__jezici" role="radiogroup" aria-label="Jezik">
            {LANGUAGES.map((l) => (
              <button
                key={l.id}
                type="button"
                role="radio"
                aria-checked={jezik === l.id}
                className={`odabir-jezik ${jezik === l.id ? 'is-selected' : ''}`}
                onClick={() => { setJezik(l.id); setErrors({ ...errors, jezik: undefined }); }}
              >
                <img src={l.zastava} width="132" height="132" alt="" />
                <span>{l.naziv}</span>
              </button>
            ))}
          </div>

          <div className="odabir__bottom">
            <div className="odabir__selects">
              <SelectField placeholder="Tečaj" options={TECAJEVI} value={tecaj} error={errors.tecaj}
                onChange={(e) => { setTecaj(e.target.value); setErrors({ ...errors, tecaj: undefined }); }} aria-label="Tečaj" />
              <SelectField placeholder="Razina" options={RAZINE} value={razina} error={errors.razina}
                onChange={(e) => { setRazina(e.target.value); setErrors({ ...errors, razina: undefined }); }} aria-label="Razina" />
            </div>
            <Button variant="form" type="submit">Upis</Button>
            <Link to="/" className="odabir__skip">Skip<strong>→</strong></Link>
          </div>
        </form>
      </main>
    </div>
  );
}
