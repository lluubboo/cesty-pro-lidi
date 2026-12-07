const pages = [
  { id: 'index', title: 'Úvod', href: 'index.html', icon: 'house' },
  { id: 'o-kancelari', title: 'O kanceláři', href: 'o-kancelari.html', icon: 'building' },
  { id: 'sluzby', title: 'Služby', href: 'sluzby.html', icon: 'signpost-split' },
  { id: 'katalog', title: 'Katalog', href: 'katalog.html', icon: 'grid-3x3-gap' },
  { id: 'poptavka', title: 'Poptávka', href: 'poptavka.html', icon: 'pencil-square' },
  { id: 'spoluprace', title: 'Spolupráce', href: 'spoluprace.html', icon: 'arrow-up-right-circle' }
];
const currentPage = document.body.dataset.page;
const current = pages.find(page => page.id === currentPage);

document.querySelector('#site-header').innerHTML = `
  <a class="skip-link" href="#obsah">Přeskočit na obsah</a>
  <header class="site-header">
    <nav class="navbar navbar-expand-lg navbar-dark container" aria-label="Hlavní navigace">
      <a class="navbar-brand brand" href="index.html"><span class="brand-mark" aria-hidden="true"><i class="bi bi-signpost-split"></i></span><span>SMĚR <strong>PROJEKT</strong><small>PROJEKTOVÁNÍ DOPRAVNÍCH STAVEB</small></span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation" aria-controls="mainNavigation" aria-expanded="false" aria-label="Otevřít navigaci"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="mainNavigation"><ul class="navbar-nav ms-auto">
        ${pages.map(page => `<li class="nav-item"><a class="nav-link${page.id === currentPage ? ' active' : ''}" ${page.id === currentPage ? 'aria-current="page"' : ''} href="${page.href}"><i class="bi bi-${page.icon}" aria-hidden="true"></i> ${page.title}</a></li>`).join('')}
      </ul></div>
    </nav>
  </header>`;

document.querySelector('#site-footer').innerHTML = `
  <footer class="site-footer"><div class="container"><div class="row g-4 align-items-start">
    <div class="col-lg-5"><a class="footer-brand" href="index.html">SMĚR <span>PROJEKT</span></a><p class="mt-3 mb-0">Projektování dopravních staveb<br>od studie po autorský dozor.</p></div>
    <div class="col-6 col-lg-3"><strong>Odkazy</strong><ul class="footer-links"><li><a href="sluzby.html">Projektové služby</a></li><li><a href="katalog.html">Přehled opatření</a></li><li><a href="poptavka.html">Připravit zadání</a></li></ul></div>
  </div><div class="footer-bottom"><span>SMĚR PROJEKT / SEMESTRÁLNÍ UKÁZKA</span><a href="#obsah">Zpět na obsah <i class="bi bi-arrow-up" aria-hidden="true"></i></a></div></div></footer>`;

const breadcrumbs = document.querySelector('#breadcrumbs');
if (breadcrumbs && current) {
  breadcrumbs.innerHTML = `<nav aria-label="Drobečková navigace"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">Úvod</a></li><li class="breadcrumb-item active" aria-current="page">${current.title}</li></ol></nav>`;
}

const form = document.querySelector('#projectForm');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.feature-card, .service-mini, .timeline li, .info-panel, .form-panel, .table-wrap, .band .container').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', `${(i % 3) * 80}ms`);
    observer.observe(el);
  });
}
if (form) {
  const storageKey = 'smer-projekt-draft-v1';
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
      report('Návrh byl uložen.');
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
