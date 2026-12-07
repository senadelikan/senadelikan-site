/* Ana sayfa · Projeler: dikey liste (7 Aralık 2026)
 * Öne çıkan projeler alt alta; satırlar bir sağa bir sola geçer, sticker her satırda aynı boyda.
 * Sayfa normal şekilde aşağı kayar (eski yatay vitrin ve sabitleme kaldırıldı). Hepsi projects.js'ten üretilir. */

(() => {
  const section = document.querySelector('#projeler');
  if (!section || !window.PROJECTS) return;

  const list = section.querySelector('.project-list');
  const pad = (n) => String(n).padStart(2, '0');
  const tilts = ['-2deg', '1.5deg', '-1deg', '2deg']; // sticker'lar hafif yamuk yapıştırılmış
  const items = window.PROJECTS.filter((p) => p.featured); // hepsi /projeler arşivinde

  // "Bütün projeler" yanındaki sayı: gizli projeler sayılmaz
  const allCount = section.querySelector('.showcase__all-count');
  if (allCount) allCount.textContent = pad(window.PROJECTS.filter((p) => !p.hidden).length);

  list.innerHTML = items.map((p, i) => `
    <article class="project${i % 2 ? ' project--flip' : ''}">
      <div class="project__stage">
        <a class="sticker" href="/${p.slug}" style="--art: ${p.art.bg}; --tilt: ${tilts[i % tilts.length]}"
          aria-label="${L(`${p.title}, vaka çalışmasını aç`, `${p.title}, open case study`)}">
          <span class="sticker__art">${p.art.img ? `<img src="${p.art.img}" alt="" loading="lazy" decoding="async">` : ''}</span>
          <span class="sticker__peel" aria-hidden="true"></span>${window.tagHTML(p)}</a>
      </div>
      <div class="project__info">
        <span class="project__no" aria-hidden="true">${pad(i + 1)}</span>
        <h3 class="h2">${p.title}</h3>
        <p>${p.summary}</p>
        <dl class="credits">
          <div><dt class="label">${t('projects.role', 'Rol')}</dt><dd>${window.fillText(p.role)}</dd></div>
          <div><dt class="label">${t('projects.year', 'Yıl')}</dt><dd>${p.year}</dd></div>
          <div><dt class="label">${t('projects.tools', 'Araçlar')}</dt><dd>${window.toolsHTML(p.tools)}</dd></div>
        </dl>
        <a class="link" href="/${p.slug}">${t('projects.read', 'Vaka çalışmasını oku →')}</a>
      </div>
    </article>`).join('');

  // Satırlar da sayfadaki diğer bölümler gibi görününce belirir (main.js'teki .reveal ile aynı hareket).
  // main.js bu satırlar üretilmeden önce çalıştığı için burada kurulur.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && window.gsap && window.ScrollTrigger) {
    list.querySelectorAll('.project').forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 12 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
    ScrollTrigger.refresh();
  }
})();
