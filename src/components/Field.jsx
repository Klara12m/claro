import './Field.css';

/** Polje forme (Figma "field"). Kod greške rub i tekst postaju crveni, a poruka se prikazuje iznad polja. */
export function Field({ error, className = '', ...input }) {
  return (
    <label className={`field ${error ? 'field--error' : ''} ${className}`}>
      {error && <span className="field__error" role="alert">{error}</span>}
      <input className="field__input" aria-invalid={!!error} {...input} />
    </label>
  );
}

/** Padajući izbornik u istom stilu (Tečaj / Razina). */
export function SelectField({ error, placeholder, options, value, onChange, className = '', ...rest }) {
  return (
    <label className={`field field--select ${error ? 'field--error' : ''} ${value ? 'has-value' : ''} ${className}`}>
      {error && <span className="field__error" role="alert">{error}</span>}
      <select className="field__input" value={value} onChange={onChange} aria-invalid={!!error} {...rest}>
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <img className="field__chevron" src="/assets/icons/select-chevron.svg" width="24" height="24" alt="" />
    </label>
  );
}
