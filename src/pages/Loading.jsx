import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Loading.css';

/** Loading screen – rotirajući "C" iz logotipa, zatim povratak na početnu. */
export default function Loading() {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate('/'), 2500);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="loading-page">
      <Navbar />
      <main className="loading-page__main" aria-busy="true">
        <img className="loading-page__spinner" src="/assets/icons/loading.svg" width="140" height="140" alt="" />
        <span className="visually-hidden">Učitavanje…</span>
      </main>
    </div>
  );
}
