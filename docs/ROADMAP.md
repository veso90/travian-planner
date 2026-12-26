# Plan dorade

Redosled je predlog. Stavke se premeštaju po dogovoru sa vlasnikom projekta.

## Gotovo

- Rute, obuka, slavlja, satnica, ciljevi, plan izgradnje, režim fokusa.
- Srpski i engleski jezik, više naroda.
- Javni sajt (Cloudflare) sa automatskim objavljivanjem iz grane `main`.
- Dobrodošlica pri prvom otvaranju, izvoz i uvoz rezervne kopije (samo u samostalnoj verziji).
- Srpski nazivi zgrada usklađeni sa srpskim izvorima igre (silos, sklonište, dvorac heroja, borilačka arena, opština).
- Uvoz prepoznaje sela po nazivu iz igre (AA, HH #, 000 i slično), nalepi se i više stranica odjednom.
- Optimizacija zlata: kada se skladišta pune, kada raditi NPC razmenu i koliko zlata košta (režim fokusa).

## Sledeće

### 1. Optimizacija zlata (prva verzija gotova, ostaje dorada)

Gotovo u prvoj verziji:

- Cena jedne NPC razmene je podešavanje (podrazumevano 3 zlata, po razmeni, ne po količini) i najmanja ušteda koja opravdava razmenu (podrazumevano 2 sata).
- Režim fokusa računa ukupan trošak cilja (zbir svih sirovina): sela šalju sav višak drveta, gline, gvožđa i žita, a razliku rešava NPC razmena u selu cilja, bez obzira na podešavanje „NPC u ovom selu“. U kartici fokusa postoji prekidač za isključivanje NPC razmene (tada važi stari račun po sirovinama i rok).
- Uputstvo za testere (samo engleski): `docs/USER_GUIDE.md`, objavljeno kao `/guide`.
- Režim fokusa: tabela „Bez zlata“ prema „NPC razmena kad se isplati“ (kada je cilj gotov, koliko zlata, koliko sati se štedi, sati po zlatu) i spisak razmena sa vremenom, količinama i nivoom koji se plaća odmah posle razmene. Račun ide nivo po nivo, u vreme tvojih prijava i uz Plus red, pa se poklapa sa procenom „Sa gradnjom po nivoima“.
- Razmene u istom trenutku se spajaju u jednu (jedna cena), ako posle spajanja ne prelaze kapacitet skladišta.
- Kada se skladišta i silosi pune: Pregled (red „Puno za“) i upozorenja (puno za manje od 12 h, ili već puno uz procenu gubitka po satu).
- Provere: nasumični test od 4000 slučajeva (razmena nikad ne usporava, plaćanje je uvek moguće u trenutku plaćanja, vremena su na prijavama).

Ostaje:

- **Izbegavanje gubitka van fokusa.** Ako se sirovina preliva, predložiti da se višak potroši pre prelivanja (ruta u drugo selo, obuka ili NPC razmena). Sada se prikazuje samo vreme punjenja.
- **Vrednost jednog sata** (u zlatu) da planer sam bira između čekanja i trošenja. Sada odluku određuje prag „najmanja ušteda“.
- **Provera u igri:** da li NPC razmena na vašem serveru ima dodatna ograničenja (zgrada, žito, dnevni limit). Planer pretpostavlja da je razmena dostupna u selu cilja i da žito sme da se troši samo iznad rezerve iz Podešavanja.
- **Test podaci:** isprobati na živim zalihama u više scenarija, uključujući slučaj gde je gvožđe usko grlo.

### 2. Prvo pokretanje i uvoz

- Prepoznavanje sela po nazivu je gotovo (broj na početku naziva daje broj sela, ostali nazivi dobijaju brojeve po abecednom redu). Ostaje prepoznavanje po koordinatama ili identifikatoru sela iz igre, za slučaj da se naziv promeni.
- Vodič kroz uvoz stranice po stranicu sa potvrdom šta je prepoznato.
- Primeri podataka za isprobavanje bez unosa sopstvenih.

### 3. Nazivi i prevod

- Proveriti u igri na srpskom jeziku: opština (Town Hall), šumar, glinokop, pojilo, zamkar, kovačnica, naziv naroda (Teutonci ili Germani; Gali su već usvojeni).
- Odlučiti o izrazu „sirovine“ umesto „resursi“. Srpski izvori igre koriste „sirovine“, planer koristi „resursi“. Zamena traži ručni prolaz zbog padeža.
- Engleski nazivi zgrada prema zvaničnoj bazi znanja igre (ispravljeno za tri naziva sa greškom u kucanju).
- Help centar igre nema srpsku verziju, pa zvaničan izvor za srpski jezik je sama igra.

### 4. Izgradnja i satnica

- Scenariji za nova sela koji se biraju kao celina.
- Koraci plana izgradnje direktno u Satnici.
- Primeniti preostale predloge iz pregleda organizacije.

### 5. Javni test

- Prijava grešaka preko GitHub Issues ili obrasca u aplikaciji.
- Provera na telefonima i u više pregledača.
- Sinhronizacija podataka između uređaja (Cloudflare D1 ili KV), samo ako testeri to zatraže.
