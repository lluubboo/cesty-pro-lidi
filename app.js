const pages = [
  { id: 'index', title: 'Úvod', href: 'index.html', icon: 'house' },
  { id: 'o-projekte', title: 'O projektu', href: 'o-projekte.html', icon: 'info-circle' },
  { id: 'riesenia', title: 'Řešení', href: 'riesenia.html', icon: 'signpost-split' },
  { id: 'katalog', title: 'Katalog', href: 'katalog.html', icon: 'grid-3x3-gap' },
  { id: 'planovac', title: 'Plánovač', href: 'planovac.html', icon: 'pencil-square' },
  { id: 'kontakt', title: 'Další kroky', href: 'kontakt.html', icon: 'arrow-up-right-circle' }
];
const currentPage = document.body.dataset.page;
const current = pages.find(page => page.id === currentPage);

document.querySelector('#site-header').innerHTML = `
  <a class="skip-link" href="#obsah">Přeskočit na obsah</a>
  <header class="site-header">
    <nav class="navbar navbar-expand-lg navbar-dark container" aria-label="Hlavní navigace">
      <a class="navbar-brand brand" href="index.html"><span class="brand-mark" aria-hidden="true"><i class="bi bi-signpost-split"></i></span><span>CESTY <strong>PRO LIDI</strong><small>PRŮVODCE LEPŠÍ DOPRAVOU</small></span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation" aria-controls="mainNavigation" aria-expanded="false" aria-label="Otevřít navigaci"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="mainNavigation"><ul class="navbar-nav ms-auto">
        ${pages.map(page => `<li class="nav-item"><a class="nav-link${page.id === currentPage ? ' active' : ''}" ${page.id === currentPage ? 'aria-current="page"' : ''} href="${page.href}"><i class="bi bi-${page.icon}" aria-hidden="true"></i> ${page.title}</a></li>`).join('')}
      </ul></div>
    </nav>
  </header>`;

document.querySelector('#site-footer').innerHTML = `
  <footer class="site-footer"><div class="container"><div class="row g-4 align-items-start">
    <div class="col-lg-5"><a class="footer-brand" href="index.html">CESTY <span>PRO LIDI</span></a><p class="mt-3 mb-0">Nápady pro bezpečnější cesty<br>a příjemnější ulice.</p></div>
    <div class="col-6 col-lg-3"><strong>Prozkoumat</strong><ul class="footer-links"><li><a href="riesenia.html">Řešení</a></li><li><a href="katalog.html">Katalog opatření</a></li><li><a href="planovac.html">Plánovač záměru</a></li></ul></div>
    <div class="col-6 col-lg-4"><strong>O projektu</strong><p class="mt-3 mb-0">Studentský informační projekt. Obsah nenahrazuje odborné posouzení.</p></div>
  </div><div class="footer-bottom"><span>CESTY PRO LIDI / STUDENTSKÝ PROJEKT</span><a href="#obsah">Zpět na obsah <i class="bi bi-arrow-up" aria-hidden="true"></i></a></div></div></footer>`;

const breadcrumbs = document.querySelector('#breadcrumbs');
if (breadcrumbs && current) {
  breadcrumbs.innerHTML = `<nav aria-label="Drobečková navigace"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">Úvod</a></li><li class="breadcrumb-item active" aria-current="page">${current.title}</li></ol></nav>`;
}

const form = document.querySelector('#projectForm');
if (form) {
  const storageKey = 'cesty-pre-ludi-draft-v1';
  const message = document.querySelector('#formMessage');
  const report = (text, error = false) => {
    message.className = `alert ${error ? 'alert-danger' : 'alert-success'} mt-3`;
    message.textContent = text;
  };
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const values = JSON.parse(stored);
      for (const field of form.querySelectorAll('[name]')) {
        const value = values[field.name];
        if (field.type === 'checkbox' || field.type === 'radio') {
          field.checked = Array.isArray(value) && value.includes(field.value);
        } else if (typeof value === 'string') {
          field.value = value;
        }
      }
      report('Načetli jsme váš uložený návrh z tohoto prohlížeče.');
    }
  } catch (error) {
    console.error('Návrh se nepodařilo načíst:', error);
    report('Uložený návrh se nepodařilo načíst. Zkontrolujte dostupnost úložiště prohlížeče.', true);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const values = {};
    for (const field of form.querySelectorAll('[name]')) {
      values[field.name] = field.type === 'checkbox' || field.type === 'radio'
        ? data.getAll(field.name)
        : data.get(field.name);
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(values));
      report('Návrh byl uložen v tomto prohlížeči. Nebyl nikam odeslán.');
    } catch (error) {
      console.error('Návrh se nepodařilo uložit:', error);
      report('Návrh se nepodařilo uložit. Zkontrolujte dostupnost úložiště prohlížeče.', true);
    }
  });
  document.querySelector('#clearDraft').addEventListener('click', () => {
    if (!confirm('Vymazat uložený návrh i údaje ve formuláři?')) return;
    try {
      localStorage.removeItem(storageKey);
      form.reset();
      report('Uložený návrh a údaje ve formuláři byly vymazány.');
    } catch (error) {
      console.error('Návrh se nepodařilo vymazat:', error);
      report('Návrh se nepodařilo vymazat. Zkontrolujte dostupnost úložiště prohlížeče.', true);
    }
  });
}
