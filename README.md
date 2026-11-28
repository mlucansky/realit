# Kartičky – Realitný maklér 2026

Kartičky na precvičovanie 10 testov (1046 otázok):

- Digitálne nástroje a moderné technológie (15)
- Financovanie realitných transakcií (150)
- Kataster nehnuteľností (151)
- Právo a nehnuteľnosti (180)
- Realitný obchod (150)
- Dane (120)
- Marketing (60)
- Stavby (120)
- Etika (40)
- Komunikácia (60)

Otázky sú vložené priamo v `index.html`. Po prvom otvorení funguje stránka aj **offline**.

Súbory:

| Súbor | Účel |
|---|---|
| `index.html` | aplikácia aj s otázkami |
| `sw.js` | offline režim (service worker) |
| `manifest.webmanifest` | údaje pre „Pridať na plochu“ |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | ikony |

## Heslo a šifrovanie

Otázky sú v `index.html` **zašifrované heslom** (AES-256-GCM, kľúč odvodený z hesla cez PBKDF2-SHA256 s 300 000 iteráciami). Bez hesla sa nedajú prečítať, ani keď si niekto otvorí zdrojový kód alebo repozitár na GitHube. Repozitár preto môže byť verejný.

- Heslo sa zadáva raz. Pri zapnutom „Zapamätať na tomto zariadení“ si ho zariadenie pamätá a pýta ho znova až po kliknutí na „Zamknúť a zabudnúť heslo…“ na úvodnej obrazovke.
- Veľké a malé písmená ani medzery na začiatku a konci nehrajú rolu.
- Heslo nie je uložené v žiadnom súbore.
- **Do repozitára nenahrávaj** `.txt` súbory s otázkami ani `data.json`, lebo tie sú nezašifrované.
- Zmena hesla alebo otázok si vyžaduje nové zostavenie `index.html` (zašifrovanie s novým heslom).

## Zverejnenie na GitHub Pages

1. Na GitHube vytvor nový repozitár, napr. `karticky`.
2. Nahraj doň **všetky súbory zo zipu** (všetky musia byť v koreňovom priečinku repozitára): **Add file → Upload files**.
3. Otvor **Settings → Pages**.
4. V časti *Build and deployment* nastav **Source: Deploy from a branch**, vetvu **main** a priečinok **/ (root)**. Potom klikni **Save**.
5. Asi o minútu bude stránka dostupná na `https://<tvoje-meno>.github.io/karticky/`.

## Na iPhone a offline

1. V Safari otvor stránku a zvoľ **Zdieľať → Pridať na plochu**.
2. Spusti ju raz z plochy **s internetom**. Uloží sa do telefónu a odvtedy funguje aj bez pripojenia (lietadlo, metro…).

Pokrok si pamätá každá inštancia zvlášť. Safari a ikona na ploche majú v iOS **oddelené úložisko**, preto sa uč stále cez ikonu na ploche.

## Ako aktualizovať stránku

Nahraj nový `index.html` a v `sw.js` zvýš verziu, napr. `karticky-v4` → `karticky-v5`. Telefón si novú verziu stiahne na pozadí a zobrazí ju pri nasledujúcom spustení. Pokrok ostane zachovaný.

## Hľadanie otázok

Na úvodnej obrazovke je pole **Hľadať otázku**. Stačí písať a hneď sa zobrazia vyhovujúce otázky so zeleno označenými správnymi odpoveďami.

- Diakritika ani veľké písmená nehrajú rolu: „preco sa“ nájde aj „Prečo sa“.
- Hľadá sa v otázkach aj v možnostiach. Otázky, ktoré sa začínajú hľadaným textom, sú zobrazené na začiatku.
- Slovo, za ktorým napíšeš medzeru, sa hľadá ako celé slovo. Posledné slovo, ktoré ešte píšeš, stačí ako začiatok slova. Napr. „preco sa “ nenájde „Prečo samotný…“, ale „hypotek“ nájde „hypotekárny“ aj „hypotéka“.
- Vedľa poľa si môžeš vybrať, v ktorom teste hľadať.

## Ovládanie

- Ťukni na možnosti A / B / C, ktoré považuješ za správne. Je to nepovinné.
- Ak si myslíš, že nie je správna ani jedna, ťukni na **∅ Žiadna možnosť nie je správna**. Táto voľba je pri každej otázke, aby neprezrádzala odpoveď.
- Ťukni na **Ukázať odpoveď**:
  - zeleno sú vyznačené správne možnosti,
  - červeno tvoje nesprávne voľby.
- Ohodnoť sa **Viem / Neviem**. Ak si pred odkrytím niečo zvolil, tlačidlo zodpovedajúce výsledku je zvýraznené.
- Potiahnutím doľava alebo doprava sa presunieš na ďalšiu alebo predchádzajúcu kartičku bez hodnotenia.
- Na počítači fungujú klávesy:

  | Kláves | Akcia |
  |---|---|
  | `A` `B` `C` | výber možnosti |
  | `0` | žiadna možnosť nie je správna |
  | medzerník | odkryť odpoveď |
  | `N` | neviem |
  | `V` | viem |
  | `←` `→` | predchádzajúca / ďalšia |
  | `Esc` | späť |

Pri každom teste si môžeš vybrať, ktoré kartičky precvičíš:

- **Všetky**
- **Neviem**
- **Nevidené**
- **Neviem + nové**

Poradie môžeš aj zamiešať.

Pokrok sa ukladá v prehliadači (localStorage), len na danom zariadení. Neposiela sa nikam a GitHub ho nevidí. Vymaže sa, ak:

- odstrániš ikonu z plochy,
- vymažeš údaje stránok v Safari, alebo
- v aplikácii klikneš na „Vymazať pokrok“.
