// Test 05 – Kifogások
// Do not change the address or the sample data.

const address = "https://korbal.github.io/2026-13-F-public/api/excuses.json";

const sample = [
  { id: 101, excuse: "A billentyűzetemről leesett az Enter.", category: "technika", believability: 5, teacherHeardIt: false },
  { id: 102, excuse: "A macskám átírta a kódot.", category: "család", believability: 2, teacherHeardIt: true },
  { id: 103, excuse: "A villamos a 13F1 helyett a 13F2-be vitt.", category: "közlekedés", believability: 3, teacherHeardIt: false }
];

// Feature A, Feature C and Feature D go inside load().
// Az "async" azért kell, mert benne VÁRUNK a szerverre (await).
async function load() {
  // ===================================================================
  // A · Adatok lekérése
  // ===================================================================

  // 1. Elküldöm a kérést a címre, és MEGVÁROM a választ (await).
  //    A response még "becsomagolt" válasz, nem a lista.
  const response = await fetch(address);

  // 2. Kicsomagolom: a response.json() a válaszból JavaScript listát csinál.
  //    Ez is időbe telik, ezért itt is kell az await.
  const excuses = await response.json();

  // 3. Kiírom a Console-ba (F12), hogy lássam, mi jött: egy lista, 16 elemmel.
  //    Itt látszik az is, milyen mezői vannak egy kifogásnak.
  console.log(excuses);

  // ===================================================================
  // D · Összesítés: hányat nem hallott még a tanár?
  // ===================================================================

  // A D a C ELŐTT áll: ha a drawTable hibára fut, az összesítés akkor is megjelenik.

  // 4. Számláló: 0-ról indul, és minden találatnál eggyel nő.
  let notHeard = 0;

  // 5. Végigmegyek a szerver listáján.
  for (let i = 0; i < excuses.length; i++) {
    // teacherHeardIt: true = hallotta, false = még nem. Nekünk a false kell.
    if (excuses[i].teacherHeardIt === false) {
      notHeard = notHeard + 1;
    }
  }

  // 6. A ciklus UTÁN írom ki, amikor már kész a szám (a cikluson belül 9-szer írnám át).
  document.getElementById("summary").textContent =
    "Ebből " + notHeard + " kifogást a tanár még nem hallott.";

  // ===================================================================
  // BONUS · Sorba rendezés hihetőség szerint (a legnagyobb elöl)
  // A rendezésnek a táblázat ELŐTT kell megtörténnie, ezért áll itt.
  // ===================================================================

  // A sort() magában a szövegként hasonlít, egy objektumot pedig nem tud
  // szövegként összehasonlítani, ezért egy függvényt kap: melyik legyen előbb?
  // b.believability - a.believability: ha b nagyobb, b kerül előre (csökkenő sorrend).
  excuses.sort(function (a, b) {
    return b.believability - a.believability;
  });

  // ===================================================================
  // C · A szerver adatai a táblázatba
  // ===================================================================

  // 7. Ugyanazt a függvényt hívom, mint a mintánál, csak most a szerver listájával.
  //    Ezért kellett a B-t függvénybe írni: bármilyen listával működik.
  drawTable(excuses);
}

// Feature B goes inside drawTable().
// A "list" az a lista, amit a hívásnál megkap: egyszer a sample, egyszer a szerveré.
function drawTable(list) {
  // ===================================================================
  // B · Táblázat a mintából
  // ===================================================================

  // 1. Megkeresem a táblázat törzsét, AMIBE a sorok kerülnek
  //    (index.html: <tbody id="excuse-rows">).
  const tbody = document.getElementById("excuse-rows");

  // 2. Ciklus: annyiszor fut, ahány elem van a listában (list.length).
  for (let i = 0; i < list.length; i++) {
    // list[i] = EGY kifogás (egy objektum).
    // list[i].excuse = annak a kifogásnak a szövege. A list.excuse nem létezik!

    // 3. Új sor: <tr>.
    const row = document.createElement("tr");

    // 4. Három cella (<td>), mindegyik egy mező értékével.
    const excuseCell = document.createElement("td");
    excuseCell.textContent = list[i].excuse;

    const categoryCell = document.createElement("td");
    categoryCell.textContent = list[i].category;

    const scoreCell = document.createElement("td");
    scoreCell.textContent = list[i].believability;

    // 5. A cellák bekerülnek a sorba, ebben a sorrendben (mint a fejlécben).
    row.appendChild(excuseCell);
    row.appendChild(categoryCell);
    row.appendChild(scoreCell);

    // 6. A kész sor bekerül a táblázat törzsébe. Enélkül nem látszik az oldalon!
    tbody.appendChild(row);
  }
}

// Ezek a sorok indítják el a két függvényt. Nélkülük a függvények csak "le vannak írva".
// A load() van elöl: ha a drawTable hibára fut, a lekérés (A) akkor is lefut.
// A minta sorai mégis elöl lesznek, mert a load() a szerverre vár, közben a drawTable(sample) már kész.
load();
drawTable(sample);
