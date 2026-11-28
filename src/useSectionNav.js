import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Navigacija kao u Figma prototipu:
 *  - toSection(id): na početnoj glatko scrolla do sekcije, s drugih stranica vodi na početnu pa na sekciju
 *  - toLoading():   svi ostali gumbi vode na loading screen
 */
export function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const toSection = (id) => (e) => {
    e?.preventDefault();
    if (pathname === '/') {
      if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(id === 'top' ? '/' : `/#${id}`);
    }
  };

  const toLoading = (e) => {
    e?.preventDefault();
    navigate('/ucitavanje');
  };

  return { toSection, toLoading };
}
