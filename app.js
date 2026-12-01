const feedFolder = '01. Feed';
const feedFiles = [
  "01. Sh. Pantene Pro-V Diamond Gl.png",
  "02. Cond. Pantene Pro-V Diam.png",
  "04. Creme Pentear Pantene Diamon.png",
  "05. Másc. Pantene Diamond Glow.png",
  "06. Leave-in Pantene Diamond Glo.png",
  "08. Prot. Sol. Sundown Tripla Pr.png",
  "09. Prot. Sol. Sundown Kids FPS6.png",
  "11. Prot. Sol. Neutrogena Sun Fr.png",
  "12. Prot. Sol. Fac. Neutrogena D.png",
  "14. Prot. Sol. Principia Ps-03 F.png",
  "15. Prot. Sol. Principia Ps-01 F.png",
  "16. Prot. Sol. Principia Ps-05 F.png",
  "17. Sab. Dove Barra Original 6un.png",
  "18. Desod. Dove Aerosol Original.png",
  "19. Desod. Bozzano Aerosol.png",
  "20. Desod. Monange Aerosol.png",
  "21. Loção Hidrat. Corp. Paixão.png",
  "22. Hidrat. Corp. Neutrogena Bod.png",
  "23. Gel Limpeza Principia PS-01.png",
  "24. Creme Bepantol Derma Toque S.png",
  "25. Absorv. Interno Intimus Disc.png",
  "26. Absorv. Protetor Diário Mili.png",
  "27. Sh. Clear Diversos.png",
  "28. Gel Fixador NY Looks Mega Fo.png",
  "29. Carga Gillette Mach3 Regular.png",
  "30. Escova Dental Colgate Classi.png",
  "31. Enxag. Listerine 500ml.png",
  "32. Creme Dental Colgate Total.png",
  "33. Creme Dental Closeup White N.png",
  "34. Corega Ultra Creme s_ Sabor.png",
  "35. Fralda Adulto Confort Master.png",
  "36. Fralda Babysec Ultra Mega.png",
  "37. Fralda Pequerrucho Pants Hip.png",
  "38. Fralda Mili Baby Giga.png",
  "39. Fralda Huggies Máxima Proteç.png",
  "40. Fralda Huggies Little Swimme.png",
  "41. Compl. Alim. Sustagen Kids.png",
  "42. Toalhas Umed. Bebê Fofinho P.png",
  "43. Toalhas Umed. Bebê Fofinho P.png",
  "44. Toalhas Umed. Huggies Higien.png",
  "45. Creme Assaduras Bepantol Bab.png",
  "47. Supl. NAC 600mg Terra Nativa.png",
  "48. Supl. Flex+ Terra Nativa.png",
  "49. Supl. Magnésio 5 + Treonina .png",
  "50. Gummies Hair Vita Premium.png",
  "51. Cobalamax Mastigável Herbame.png",
  "52. Aparelho Pressão G-Tech Braç.png",
  "53. Isotônico Engov After.png",
  "54. Engov Envelope 6cp.png",
  "55. Epocler Abacaxi.png",
  "56. Estomazil Pó Efervescente Ab.png",
  "58. Sal de Fruta Eno Envelope.png",
  "59. Sal de Fruta Eno 100g.png",
  "60. Luftal Simeticona 75mg.png",
  "61. Neosaldina Dores de Cabeça.png",
  "62. Advil Extra Alívio.png",
  "63. Cimegripe Ação Rápida.png",
  "64. Vick Pyrena Grip-7.png",
  "65. Vick Xarope 44E.png"
];

const icons = {
  share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"></circle><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="19" r="2.5"></circle><path d="m8.2 10.8 7.5-4.2M8.2 13.2l7.5 4.2"></path></svg>',
  expand: '<svg viewBox="0 0 24 24"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M21 16v5h-5"></path></svg>',
  'arrow-down': '<svg viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6"></path></svg>',
  'arrow-up': '<svg viewBox="0 0 24 24"><path d="M12 20V5M6 11l6-6 6 6"></path></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"></path></svg>'
};

const $ = (selector) => document.querySelector(selector);
const fileUrl = (folder, filename) => `${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`;

const feedItems = feedFiles.map((file, index) => ({
  id: String(index + 1).padStart(2, '0'),
  title: file.replace(/^\d+\.\s*/, '').replace(/\.[^.]+$/, '').trim(),
  category: 'Oferta',
  src: fileUrl(feedFolder, file),
  kind: 'offer'
}));
const state = { visibleLimit: 8, selectedItem: null };

function applyIcons() {
  document.querySelectorAll('[data-icon]').forEach((element) => {
    if (icons[element.dataset.icon]) element.innerHTML = icons[element.dataset.icon];
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
}

function itemCard(item, index) {
  const label = `OFERTA ${item.id}`;
  return `<article class="feed-item" style="animation-delay:${Math.min(index * 24, 220)}ms">
    <div class="feed-frame" data-action="view-item" data-item-id="${item.id}" role="button" tabindex="0" aria-label="Ampliar ${escapeHtml(item.title)}">
      <img src="${item.src}" alt="${escapeHtml(item.title)}" loading="${index < 2 ? 'eager' : 'lazy'}" decoding="async" />
      <span class="feed-index">${label}</span>
      <button class="feed-control" data-action="view-item" data-item-id="${item.id}" aria-label="Ampliar imagem"><span class="icon" data-icon="expand"></span></button>
      <span class="feed-hint"><span class="icon" data-icon="expand"></span> tocar para ampliar</span>
    </div>
    <div class="feed-caption"><strong>${escapeHtml(item.title)}</strong><span>${item.category}</span></div>
  </article>`;
}

function renderFeed() {
  const visible = feedItems.slice(0, state.visibleLimit);
  $('#offer-feed').innerHTML = visible.map(itemCard).join('');
  $('#feed-count').textContent = feedItems.length;
  $('#feed-sentinel').hidden = visible.length >= feedItems.length;
  $('#empty-state').hidden = feedItems.length > 0;
  applyIcons();
}

function openItem(id) {
  const item = feedItems.find((entry) => entry.id === id);
  if (!item) return;
  state.selectedItem = item;
  $('#offer-image').src = item.src;
  $('#offer-image').alt = item.title;
  $('#offer-modal').hidden = false;
  document.body.classList.add('modal-open');
}

function closeModal() {
  $('#offer-modal').hidden = true;
  document.body.classList.remove('modal-open');
}

function showToast(message) {
  $('#toast-message').textContent = message;
  const toast = $('#toast');
  toast.classList.add('is-visible');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

async function share(url, title, text) {
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return;
    }
    await navigator.clipboard.writeText(url);
    showToast('Link copiado');
  } catch (error) {
    if (error?.name !== 'AbortError') showToast('Não foi possível compartilhar agora');
  }
}

function shareSite() {
  share(window.location.href.split('#')[0], 'Ofertas Drogaria Total', 'Confira o encarte digital da Drogaria Total');
}

function shareItem(id) {
  const item = feedItems.find((entry) => entry.id === id) || state.selectedItem;
  if (!item) return;
  share(`${window.location.href.split('#')[0]}#${item.id}`, `Oferta ${item.title} | Drogaria Total`, `Confira esta página do encarte: ${item.title}`);
}

document.addEventListener('click', (event) => {
  const element = event.target.closest('[data-action]');
  if (!element) return;
  const action = element.dataset.action;
  if (action === 'view-item') openItem(element.dataset.itemId);
  if (action === 'share-site') shareSite();
  if (action === 'share-item') shareItem(element.dataset.itemId);
  if (action === 'share-offer') shareItem();
  if (action === 'close-modal') closeModal();
  if (action === 'scroll-top') window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('click', (event) => {
  if (event.target.classList.contains('modal-backdrop')) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-action="view-item"]')) {
    event.preventDefault();
    openItem(event.target.dataset.itemId);
  }
});

const observer = new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting || state.visibleLimit >= feedItems.length) return;
  state.visibleLimit += 8;
  renderFeed();
}, { rootMargin: '500px 0px' });

observer.observe($('#feed-sentinel'));

window.addEventListener('scroll', () => {
  $('.back-top').classList.toggle('is-visible', window.scrollY > 650);
}, { passive: true });

applyIcons();
renderFeed();
