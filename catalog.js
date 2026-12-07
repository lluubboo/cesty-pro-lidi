const catalog = [
  ['Chodci', [
    ['Přechod pro chodce', 'Usměrňuje přecházení přes komunikaci.'],
    ['Místo pro přecházení', 'Pomáhá překonat komunikaci tam, kde není vyznačený přechod.'],
    ['Ochranný ostrůvek', 'Rozděluje přecházení přes širší vozovku na etapy.'],
    ['Vysazená chodníková plocha', 'Zkracuje vzdálenost potřebnou k přechodu přes ulici.'],
    ['Snížený obrubník', 'Usnadňuje přechod mezi chodníkem a vozovkou.'],
    ['Vodicí linie', 'Pomáhá s orientací lidem se zrakovým postižením.'],
    ['Varovný pás', 'Hmatem upozorňuje na hranici nebezpečného prostoru.'],
    ['Odpočinkové místo', 'Poskytuje příležitost k odpočinku během pěší cesty.'],
    ['Osvětlení přechodu', 'Podporuje viditelnost chodců při snížené viditelnosti.'],
    ['Souvislý chodník', 'Vytváří navazující trasu pro pěší pohyb.']
  ]],
  ['Cyklisté', [
    ['Samostatná cyklostezka', 'Vytváří oddělené spojení pro cyklistickou dopravu.'],
    ['Cyklistický pruh', 'Vyznačuje prostor pro jízdní kola na vozovce.'],
    ['Ochranný cyklopruh', 'Upozorňuje na prostor určený pro cyklistický pohyb.'],
    ['Cykloobousměrka', 'Umožňuje zvážit jízdu na kole proti směru jednosměrné ulice.'],
    ['Stojan na jízdní kola', 'Umožňuje odložení a uzamčení kola v cíli cesty.'],
    ['Krytý přístřešek pro kola', 'Chrání zaparkovaná kola před povětrnostními vlivy.'],
    ['Přejezd pro cyklisty', 'Usměrňuje křížení cyklistické trasy s komunikací.'],
    ['Cyklistické směrovky', 'Pomáhají najít trasu k důležitým cílům.'],
    ['Rampa na schodišti', 'Usnadňuje vedení kola po schodech.'],
    ['Napojení na zastávku', 'Propojuje cyklistickou dopravu s veřejnou dopravou.']
  ]],
  ['Křižovatky', [
    ['Okružní křižovatka', 'Organizuje pohyb vozidel kolem středového ostrůvku.'],
    ['Úprava rozhledových poměrů', 'Pomáhá účastníkům provozu lépe vnímat křížení.'],
    ['Usměrňovací ostrůvek', 'Odděluje nebo usměrňuje jednotlivé dopravní proudy.'],
    ['Světelná signalizace', 'Rozděluje pohyb účastníků křižovatky v čase.'],
    ['Přechod u křižovatky', 'Usměrňuje pěší přecházení v prostoru křižovatky.'],
    ['Zvýšená plocha křižovatky', 'Zdůrazňuje křížení a podporuje klidnější jízdu.'],
    ['Úprava poloměru nároží', 'Může ovlivnit rychlost odbočování a délku přechodu.'],
    ['Odbočovací pruh', 'Poskytuje prostor vozidlům čekajícím na odbočení.'],
    ['Zjednodušení křižovatky', 'Omezuje zbytečně komplikované pohyby a konflikty.'],
    ['Bezbariérové nároží', 'Zajišťuje návaznost pěších tras přes křižovatku.']
  ]],
  ['Zklidnění dopravy', [
    ['Zóna s omezenou rychlostí', 'Podporuje nižší rychlost v určité oblasti.'],
    ['Obytná zóna', 'Upravuje režim ulice s důrazem na pobyt a pohyb lidí.'],
    ['Zpomalovací polštář', 'Pomáhá snižovat rychlost na vybraném úseku.'],
    ['Příčný práh', 'Upozorňuje řidiče na potřebu zpomalení.'],
    ['Zúžení vozovky', 'Mění vnímání prostoru a může přispět k pomalejší jízdě.'],
    ['Střídavé parkování', 'Člení přímý profil ulice pomocí parkovacích míst.'],
    ['Vstupní brána do obce', 'Zdůrazňuje změnu prostředí při vjezdu do obce.'],
    ['Radarový měřič rychlosti', 'Poskytuje řidičům zpětnou vazbu o jejich rychlosti.'],
    ['Školní ulice', 'Upravuje dopravní režim v okolí školy podle místních potřeb.'],
    ['Povrchové zvýraznění', 'Upozorňuje na změnu charakteru nebo režimu prostoru.']
  ]],
  ['Veřejný prostor', [
    ['Bezbariérová zastávka', 'Usnadňuje přístup k vozidlům veřejné dopravy.'],
    ['Přístřešek zastávky', 'Poskytuje čekajícím ochranu před počasím.'],
    ['Lavička', 'Nabízí prostor pro krátký odpočinek nebo čekání.'],
    ['Pouliční strom', 'Přináší stín a zlepšuje pobytovou kvalitu prostoru.'],
    ['Dešťová zahrada', 'Pomáhá zachytávat a vsakovat srážkovou vodu.'],
    ['Propustný povrch', 'Umožňuje části dešťové vody vsakovat do podloží.'],
    ['Veřejné osvětlení', 'Zlepšuje orientaci a viditelnost ve večerních hodinách.'],
    ['Odpadkový koš', 'Podporuje udržování čistoty na frekventovaném místě.'],
    ['Pobytové rozšíření chodníku', 'Poskytuje více prostoru pro čekání a setkávání.'],
    ['Orientační mapa', 'Pomáhá návštěvníkům zorientovat se v okolí.']
  ]]
];

const tbody = document.querySelector('#catalogTable tbody');
for (const [area, measures] of catalog) {
  for (const [name, description] of measures) {
    const row = tbody.insertRow();
    for (const value of [name, area, description]) row.insertCell().textContent = value;
  }
}

if (typeof DataTable === 'undefined') {
  const error = document.querySelector('#catalogError');
  error.textContent = 'Katalog se načetl, ale vyhledávání, řazení a stránkování nejsou dostupné. Zkontrolujte soubory DataTables.';
  error.classList.remove('d-none');
} else {
  new DataTable('#catalogTable', {
    pageLength: 10,
    lengthMenu: [10, 25, 50],
    language: {
      search: 'Hledat:',
      lengthMenu: 'Zobrazit _MENU_ záznamů',
      info: 'Zobrazeno _START_ až _END_ z _TOTAL_ záznamů',
      infoEmpty: 'Žádné záznamy',
      infoFiltered: '(vyfiltrováno z celkového počtu _MAX_)',
      zeroRecords: 'Nebyla nalezena žádná odpovídající opatření.',
      emptyTable: 'Tabulka neobsahuje žádná opatření.',
      paginate: { first: 'První', last: 'Poslední', next: 'Další', previous: 'Předchozí' },
      aria: {
        orderable: ': aktivujte pro seřazení',
        orderableReverse: ': aktivujte pro opačné seřazení',
        orderableRemove: ': aktivujte pro zrušení řazení',
        paginate: { first: 'První stránka', last: 'Poslední stránka', next: 'Další stránka', previous: 'Předchozí stránka', number: 'Stránka ' }
      }
    }
  });
}
