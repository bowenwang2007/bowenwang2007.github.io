const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#primary-nav');
const mobile = window.matchMedia('(max-width: 850px)');
const languageLink = document.querySelector('.language');

function toggleMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}

menuButton.hidden = false;
navigation.classList.add('collapsible');
menuButton.addEventListener('click', event => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  toggleMenu(opening);
  if (opening && event.detail === 0) navigation.querySelector('a').focus();
});
mobile.addEventListener('change', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target) && !navigation.contains(event.target)) toggleMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.masthead')) toggleMenu(false);
});

function enableFilters(container) {
  const choices = Array.from(container.querySelectorAll('[data-filter]'));
  const cards = document.querySelectorAll('[data-category]');
  function select(value) {
    const current = choices.some(button => button.dataset.filter === value) ? value : 'all';
    for (const button of choices) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === current));
    }
    for (const card of cards) {
      card.hidden = current !== 'all' && card.dataset.category !== current;
    }
    if (languageLink) {
      const other = new URL(languageLink.href);
      if (current === 'all') other.searchParams.delete('type');
      else other.searchParams.set('type', current);
      languageLink.href = other;
    }
  }
  for (const button of choices) {
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      const category = button.dataset.filter;
      if (category === 'all') url.searchParams.delete('type');
      else url.searchParams.set('type', category);
      history.replaceState(null, '', url);
      select(category);
    });
  }
  select(new URL(location.href).searchParams.get('type'));
  container.hidden = false;
}
document.querySelectorAll('[data-filters]').forEach(enableFilters);

for (const dialog of document.querySelectorAll('.reader')) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

function enableGallery(gallery) {
  const controls = gallery.querySelectorAll('[data-shot]');
  const pictures = gallery.querySelectorAll('[data-view]');
  const dialog = gallery.querySelector('dialog');
  function show(key) {
    for (const control of controls) {
      control.setAttribute('aria-pressed', String(control.dataset.shot === key));
    }
    for (const picture of pictures) picture.hidden = picture.dataset.view !== key;
  }
  for (const control of controls) {
    control.addEventListener('click', () => show(control.dataset.shot));
  }
  for (const picture of pictures) {
    picture.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = picture.querySelector('img');
      dialog.querySelector('img').src = image.src;
      dialog.querySelector('[data-caption]').textContent = image.alt;
      dialog.showModal();
      dialog.querySelector('.shot-detail').scrollTo(0, 0);
    });
  }
  show(controls[0].dataset.shot);
  gallery.querySelector('.topics').hidden = false;
}
document.querySelectorAll('[data-gallery]').forEach(enableGallery);

function downloadRis(records) {
  const lines = [];
  for (const record of records) {
    lines.push('TY  - JOUR', 'TI  - ' + record.title);
    for (const author of record.authors) {
      const parts = author.split(' ');
      const surname = parts.pop();
      lines.push('AU  - ' + surname + ', ' + parts.join(' '));
    }
    lines.push('JO  - ' + record.journal, 'PY  - ' + record.published.slice(0, 4),
      'DO  - ' + record.doi, 'UR  - https://doi.org/' + record.doi, 'ER  - ', '');
  }
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], {
    type: 'application/x-research-info-systems;charset=utf-8'
  }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'literature-radar-' + (records.length === 1 ? records[0].id : 'reading-list') + '.ris';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function enableExplorer(root) {
  const data = JSON.parse(root.querySelector('[data-bibliography]').textContent);
  const byId = new Map(data.map(paper => [paper.id, paper]));
  const topics = root.querySelectorAll('[data-topic]');
  const bookmarkButtons = root.querySelectorAll('[data-bookmark]');
  const reader = root.querySelector('[data-reader]');
  const shelf = root.querySelector('[data-reading-list]');
  const storageKey = 'literature-radar:sample-list';
  const topicKey = 'literature-radar:sample-topic';
  let saved = new Set();
  let selected = data[0].id;
  try {
    const ids = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
    saved = new Set(ids.filter(id => byId.has(id)));
    const previous = sessionStorage.getItem(topicKey);
    if (byId.has(previous)) selected = previous;
  } catch {
    // A blocked storage API still permits a temporary list on this page.
  }

  function choose(id) {
    for (const button of topics) {
      button.setAttribute('aria-pressed', String(id === button.dataset.topic));
    }
    for (const article of root.querySelectorAll('[data-paper]')) {
      article.hidden = article.dataset.paper !== id;
    }
  }

  function showBookmarks() {
    root.querySelector('[data-count]').textContent = saved.size;
    shelf.querySelector('[data-empty]').hidden = saved.size > 0;
    shelf.querySelector('[data-saved-papers]').hidden = saved.size === 0;
    for (const item of shelf.querySelectorAll('[data-item]')) {
      item.hidden = !saved.has(item.dataset.item);
    }
    for (const button of bookmarkButtons) {
      const marked = saved.has(button.dataset.bookmark);
      const label = marked ? root.dataset.remove : root.dataset.save;
      button.setAttribute('aria-pressed', String(marked));
      button.setAttribute('aria-label', label);
      button.title = label;
      const text = button.querySelector('span');
      if (text) text.textContent = marked ? root.dataset.saved : root.dataset.save;
      button.hidden = false;
    }
  }

  for (const button of topics) {
    button.addEventListener('click', () => {
      choose(button.dataset.topic);
      try {
        sessionStorage.setItem(topicKey, button.dataset.topic);
      } catch { /* The selection still works within the current page. */ }
    });
  }
  for (const button of bookmarkButtons) {
    button.addEventListener('click', () => {
      const id = button.dataset.bookmark;
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      try {
        sessionStorage.setItem(storageKey, JSON.stringify([...saved]));
      } catch { /* Use the in-memory list if storage is unavailable. */ }
      showBookmarks();
      const status = root.querySelector('[data-feedback]');
      status.textContent = root.querySelector('[data-shelf]').textContent.trim();
      if (shelf.open) {
        const next = shelf.querySelector('[data-item]:not([hidden]) button');
        (next || shelf.querySelector('[data-close]')).focus();
      }
    });
  }
  for (const button of root.querySelectorAll('[data-open-paper]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      for (const article of reader.querySelectorAll('[data-full-paper]')) {
        article.hidden = article.dataset.fullPaper !== button.dataset.openPaper;
      }
      reader.showModal();
    });
  }
  root.querySelector('[data-shelf]').addEventListener('click', () => shelf.showModal());
  for (const button of root.querySelectorAll('[data-ris]')) {
    button.addEventListener('click', () => {
      const ids = button.dataset.ris === 'all' ? [...saved] : [button.dataset.ris];
      downloadRis(ids.map(id => byId.get(id)));
    });
  }
  choose(selected);
  showBookmarks();
  root.querySelector('.explorer-tools').hidden = false;
}
document.querySelectorAll('[data-explorer]').forEach(enableExplorer);

for (const trigger of document.querySelectorAll('[data-preview-button]')) {
  const sample = document.getElementById(trigger.getAttribute('aria-controls'));
  const hash = '#' + sample.id;
  function setPreview(open) {
    sample.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (languageLink) languageLink.hash = open ? hash : '';
  }
  function readLocation() {
    setPreview(location.hash === hash);
    if (!sample.hidden) trigger.scrollIntoView({ block: 'start' });
  }
  trigger.hidden = false;
  readLocation();
  window.addEventListener('hashchange', readLocation);
  trigger.addEventListener('click', () => {
    setPreview(sample.hidden);
    const url = new URL(location.href);
    url.hash = sample.hidden ? '' : hash;
    history.replaceState(null, '', url);
    if (!sample.hidden && sample.getBoundingClientRect().bottom > window.innerHeight) {
      trigger.scrollIntoView({ block: 'start' });
    }
  });
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false;
  const message = document.getElementById('copy-feedback');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      message.textContent = button.dataset.success;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('email-address'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      message.textContent = button.dataset.fallback;
    }
  });
}
