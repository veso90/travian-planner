# Plan dorade

Redosled je predlog. Stavke se premeštaju po dogovoru sa vlasnikom projekta.

## Gotovo

- Rute, obuka, slavlja, satnica, ciljevi, plan izgradnje, režim fokusa.
- Srpski i engleski jezik, više naroda.
- Javni sajt (Cloudflare) sa automatskim objavljivanjem iz grane `main`.
- Dobrodošlica pri prvom otvaranju, izvoz i uvoz rezervne kopije (samo u samostalnoj verziji).
- Srpski nazivi zgrada usklađeni sa srpskim izvorima igre (silos, sklonište, dvorac heroja, borilačka arena, opština).
- Uvoz prepoznaje sela po nazivu iz igre (AA, HH #, 000 i slično), nalepi se i više stranica odjednom.

## Sledeće

### 1. Optimizacija zlata

Cilj: da se zlato troši samo kad se time zaista dobija, a najmanje moguće. Najviše vredi u režimu fokusa.

- **Kada se skladišta i silosi pune.** Za svako selo i svaku sirovinu izračunati vreme do punog kapaciteta (zalihe, proizvodnja, stalne rute, potrošnja). Prikazati u Pregledu i Satnici kao upozorenje: „Silos 02 je pun za 3 h 20 min, višak se gubi“.
- **Kada raditi NPC razmenu.** NPC razmena je plaćena po upotrebi i menja odnos sirovina unutar jednog sela, pa je cilj da se napravi što manje razmena. Pravilo: razmena ima smisla u trenutku kada zbir zaliha u selu prvi put pokrije ceo trošak cilja, jer tada jedna razmena zamenjuje čekanje na najsporiju sirovinu. Računati vreme kada je to ispunjeno, uz ograničenje kapaciteta skladišta i silosa.
- **Režim fokusa.** Uz postojeću procenu „do završetka“ prikazati tri varijante: bez zlata, sa jednom NPC razmenom i sa više razmena. Za svaku: za koliko vremena je cilj gotov, koliko zlata košta, koliko sati se dobija po jedinici zlata. Preporučiti najjeftiniju koja ispunjava rok.
- **Izbegavanje gubitka.** Ako se sirovina preliva (skladište puno), predložiti da se višak potroši pre prelivanja: ruta u drugo selo, obuka, ili NPC razmena u korist sirovine koja nedostaje. Gubitak zbog prelivanja uračunati kao trošak.
- **Podešavanje.** Polje „vrednost jednog sata“ (u zlatu) da bi planer sam birao između čekanja i trošenja. Podrazumevano 0 (nikad ne preporučuje trošenje).
- **Ograničenja koja treba proveriti u igri pre implementacije:** cena i uslovi NPC razmene u vašoj verziji sveta, da li se računa po razmeni ili po količini, dostupnost unutar zgrada, i pravila za žito.
- **Test podaci:** koristiti stvarne brojke iz igre (zalihe, kapaciteti, proizvodnja) u više scenarija, uključujući slučaj gde je gvožđe usko grlo.

### 2. Prvo pokretanje i uvoz

- Prepoznavanje sela po nazivu je gotovo (broj na početku naziva daje broj sela, ostali nazivi dobijaju brojeve po abecednom redu). Ostaje prepoznavanje po koordinatama ili identifikatoru sela iz igre, za slučaj da se naziv promeni.
- Vodič kroz uvoz stranice po stranicu sa potvrdom šta je prepoznato.
- Primeri podataka za isprobavanje bez unosa sopstvenih.

### 3. Nazivi i prevod

- Proveriti u igri na srpskom jeziku: opština (Town Hall), šumar, glinokop, pojilo, zamkar, kovačnica, nazive naroda (Galci ili Gali, Teutonci ili Germani).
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
