import Button from '../components/Button';
import './Bottom.css';

/** "Započni učenje danas." – plava CTA sekcija s tamnim valom i ilustracijom. */
export default function Bottom() {
  return (
    <section className="bottom">
      <img className="bottom__shape" src="/assets/illu/bottom-shape.svg" width="863" height="503" alt="" aria-hidden="true" />
      <img className="bottom__illu" src="/assets/illu/bottom.svg" width="512" height="350" alt="" aria-hidden="true" />
      <div className="container bottom__inner">
        <div className="bottom__copy">
          <h2 className="bottom__title">Započni učenje danas.</h2>
          <p className="tekst">Registriraj se i pristupi besplatnim programima jezika.</p>
        </div>
        <Button variant="white" to="/registracija">Registriraj se</Button>
      </div>
    </section>
  );
}
