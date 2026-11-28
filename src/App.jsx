import { useCallback, useEffect, useMemo, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LoginContext } from './loginContext';
import LoginModal from './components/LoginModal';
import Home from './pages/Home';
import Registracija from './pages/Registracija';
import OdabirJezika from './pages/OdabirJezika';
import Loading from './pages/Loading';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const openLogin = useCallback(() => setLoginOpen(true), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const ctx = useMemo(() => ({ openLogin }), [openLogin]);

  return (
    <LoginContext.Provider value={ctx}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registracija" element={<Registracija />} />
        <Route path="/odabir-jezika" element={<OdabirJezika />} />
        <Route path="/ucitavanje" element={<Loading />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <LoginModal open={loginOpen} onClose={closeLogin} />
    </LoginContext.Provider>
  );
}
