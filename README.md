# Claro – React implementacija Figma dizajna

Dizajn: Figma datoteka *KlaraMarovic_MalaSkolaJezika*, stranica **UI 3**.

## Pokretanje

```bash
npm install
npm run dev      # razvojni server na http://localhost:5173
npm run build    # produkcijski build u mapi dist/
```

## Stranice (rute)

| Ruta | Figma ekran |
| --- | --- |
| `/` | Desktop UI + mobile (landing: hero, o nama, jezici, programi, projekti, statistika, FAQ, footer) |
| `/` → gumb **Prijavi se** | prijava / prijava input / prijava error (modal) |
| `/registracija` | registracija, registracija error |
| `/odabir-jezika` | registracija odabir jezika + error stanja |
| `/ucitavanje` | loading screen (nakon 2,5 s vraća na početnu) |

## Struktura

```
src/
  components/   Navbar (s dropdown krugovima i mobilnim izbornikom), Button, Field,
                LoginModal, Footer, AuthHeader, Logo, Decor (točkice i lukovi)
  sections/     sekcije landing stranice
  pages/        Home, Registracija, OdabirJezika, Loading
  data/         sadržaj (programi, jezici, FAQ) i pozicije dekoracija
  styles/       globalni tokeni (boje, fontovi) iz Figme
public/assets/  SVG ilustracije, ikone i zastave izvezene iz Figme
```

Responzivni prijelom je na 900 px (mobilni dizajn 390 px).
Stilovi su obični CSS po komponenti; boje su CSS varijable (`--plava`, `--crvena`, `--zuta`, `--crna`).
