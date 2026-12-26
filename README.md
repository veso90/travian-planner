# Travian planer

Planer trgovačkih ruta, obuke, slavlja i izgradnje za Travian Legends. Neslužbeni alat, nije povezan sa Travian Games GmbH.
Radi kao jedna HTML stranica. Podaci se čuvaju samo u pregledaču korisnika (localStorage).

*Unofficial planner for Travian Legends (trade routes, training, celebrations, build plan). Single static page, data stays in the browser.*

## Struktura

| Putanja | Šta je |
|---|---|
| `src/app.stage.html` | Izvorni kod aplikacije (srpski tekstovi, jedna stranica sa jednom skriptom) |
| `src/i18n/en_*.js` | Engleski rečnik: tačan srpski tekst → engleski prevod |
| `src/i18n/apply.js` | Ugrađuje rečnik u izvor i pravi `build/app.html` |
| `scripts/build.js` | Pokreće `apply.js`, proverava sintaksu i piše `public/index.html` |
| `public/index.html`, `public/guide.html` | Gotov javni sajt i uputstvo. Ovo se objavljuje. |
| `docs/ROADMAP.md` | Plan dorade (optimizacija zlata, uvoz, nazivi, izgradnja) |
| `docs/USER_GUIDE.md` | Uputstvo za testere (samo engleski). Build ga pretvara u `public/guide.html`, link je u podnožju sajta |
| `wrangler.jsonc` | Cloudflare: objavljuje sadržaj foldera `public/` kao statički sajt |

## Rad

```
npm install
npm run build   # pravi public/index.html i public/guide.html
npm run check   # proverava da su public/index.html i public/guide.html usklađeni sa izvorom
```

`public/index.html` se šalje u repozitorijum zajedno sa izvorom, pa Cloudflare ne mora ništa da gradi.
Pre svakog slanja treba da prođe `npm run check`.

## Objavljivanje

Svaki push na granu `main` automatski objavljuje sajt preko Cloudflare Workers (Git integracija).
Ostale grane dobijaju probni link.

## Pravila o podacima

U repozitorijum nikada ne idu lični podaci igrača: izvozi stanja sela, snimci baze, test podaci sa pravim selima.
Takvi fajlovi i folderi (`test/`, `data/`, `export/`, `snap*/`, `seed*.json`) su u `.gitignore`.
