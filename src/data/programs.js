// Programi (kartice u sekciji "Programi"). Boja ruba prati Figmu.
export const PROGRAMS = [
  { id: 'srednjoskolci', kategorija: 'Srednjoškolci', naslov: 'Programi za\nsrednjoškolce', opis: 'Tečajevi francuskog, njemačkog i španjolskog jezika prilagođeni srednjoškolcima.', boja: 'zuta', filter: 'Srednjoškolci' },
  { id: 'odrasli', kategorija: 'Odrasli', naslov: 'Programi za\nodrasle', opis: 'Tečajevi francuskog, njemačkog i španjolskog jezika za odrasle polaznike.', boja: 'plava', filter: 'Odrasli' },
  { id: 'fr-pocetnici', kategorija: 'Francuski', naslov: 'Francuski za početnike', opis: 'Tečaj francuskog jezika za početnike (A1-A2).', boja: 'plava', filter: 'Početnici' },
  { id: 'fr-napredni', kategorija: 'Francuski', naslov: 'Francuski za napredne govornike', opis: 'Tečaj francuskog jezika za napredne govornike (B1-B2).', boja: 'plava', filter: 'Napredni govornici' },
  { id: 'fr-profesionalci', kategorija: 'Francuski', naslov: 'Francuski za profesionalce', opis: 'Tečaj francuskog jezika za profesionalce (C1).', boja: 'plava', filter: 'Profesionalci' },
  { id: 'de-pocetnici', kategorija: 'Njemački', naslov: 'Njemački za početnike', opis: 'Tečaj njemačkog jezika za početnike (A1-A2).', boja: 'zuta', filter: 'Početnici' },
  { id: 'de-napredni', kategorija: 'Njemački', naslov: 'Njemački za napredne govornike', opis: 'Tečaj njemačkog jezika za napredne govornike (B1-B2).', boja: 'zuta', filter: 'Napredni govornici' },
  { id: 'de-profesionalci', kategorija: 'Njemački', naslov: 'Njemački za profesionalce', opis: 'Tečaj njemačkog jezika za profesionalce (C1).', boja: 'zuta', filter: 'Profesionalci' },
  { id: 'es-pocetnici', kategorija: 'Španjolski', naslov: 'Španjolski za početnike', opis: 'Tečaj španjolskog jezika za početnike (A1-A2).', boja: 'crvena', filter: 'Početnici' },
  { id: 'es-napredni', kategorija: 'Španjolski', naslov: 'Španjolski za napredne govornike', opis: 'Tečaj španjolskog jezika za napredne govornike (B1-B2).', boja: 'crvena', filter: 'Napredni govornici' },
  { id: 'es-profesionalci', kategorija: 'Španjolski', naslov: 'Španjolski za profesionalce', opis: 'Tečaj španjolskog jezika za profesionalce (C1).', boja: 'crvena', filter: 'Profesionalci' },
];

export const FILTERS = ['Srednjoškolci', 'Odrasli', 'Početnici', 'Napredni govornici', 'Profesionalci'];

export const LANGUAGES = [
  { id: 'fr', naziv: 'Francuski', zastava: '/assets/flags/fr.png' },
  { id: 'de', naziv: 'Njemački', zastava: '/assets/flags/de.png' },
  { id: 'es', naziv: 'Španjolski', zastava: '/assets/flags/es.png' },
];

export const FAQ = [
  { q: 'Koliko traje jedan program?', a: 'Većina programa traje od 8 do 12 tjedana, ovisno o razini i tempu koji odabereš.' },
  { q: 'Mogu li istovremeno pohađati više programa?', a: 'Da. Možeš se upisati u više programa i pratiti ih paralelno iz svog korisničkog profila.' },
  { q: 'Kako funkcioniraju predavanja uživo?', a: 'Predavanja uživo održavaju se online u malim grupama, a termin rezerviraš unaprijed.' },
  { q: 'Dobivam li certifikat nakon završetka?', a: 'Nakon uspješno završenog programa dobivaš digitalni certifikat o stečenoj razini.' },
  { q: 'Je li platforma zaista besplatna?', a: 'Da. Osnovni programi dostupni su besplatno zahvaljujući partnerstvima i projektnim potporama.' },
];
