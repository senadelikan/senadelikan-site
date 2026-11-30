/* Lanternkeeper vaka sayfası (gizli, 27 Kasım 2026). Şimdilik tek bölüm: açılış menüsü demosu.
 * Demo tek başına çalışan elma-kiz/menu.html dosyasından iframe ile gelir; kaynak orada tek yerde kalır.
 * TR ve EN aynı dosyada. [[...]] Sena'nın onaylayacağı taslak metin. */

(() => {
  const TEXT = {
    tr: {
      giris: {
        p1: 'Lanternkeeper, elma ağacından düşen küçük bir fener bekçisinin karanlık ormanı adım adım aydınlattığı, savaşsız bir cozy PC oyunu konsepti.',
        p2: 'Oyunun tasarımını adım adım ilerletiyorum; yeni bölümler geldikçe bu sayfaya eklenecek.',
        listTitle: 'Hazır sayfalar',
        pages: ['Oyun açılış menüsü'],
      },
      buton: {
        title: 'Buton durumları',
        ornek: 'New Game',
        states: ['Varsayılan', 'Hover', 'Basılı'],
        fontTitle: 'Yazı tipi',
        fontMeta: '400 · tek ağırlık',
        rows: { menu: 'menü', hint: 'tuş ipucu', version: 'sürüm' },
      },
      menu: {
        title: 'Açılış Menüsü',
        hint: 'Denemek için tıkla',
        altyazi: 'Sahne, tabela ve yapraklar tablette elle çizildi.',
        frameTitle: 'Lanternkeeper açılış menüsü, çalışan demo',
      },
    },
    en: {
      giris: {
        p1: 'Lanternkeeper is a combat-free cozy PC game concept in which a little lanternkeeper who fell from an apple tree lights up a dark forest step by step.',
        p2: 'I am designing the game step by step; new parts will be added to this page as they arrive.',
        listTitle: 'Pages ready so far',
        pages: ['Title menu'],
      },
      buton: {
        title: 'Button states',
        ornek: 'New Game',
        states: ['Default', 'Hover', 'Pressed'],
        fontTitle: 'Typeface',
        fontMeta: '400 · single weight',
        rows: { menu: 'menu', hint: 'key hint', version: 'version' },
      },
      menu: {
        title: 'Title Menu',
        hint: 'Click to try',
        altyazi: 'Scene, signpost and leaves hand-drawn on a tablet.',
        frameTitle: 'Lanternkeeper title menu, playable demo',
      },
    },
  };

  const sections = {
    // Giriş (Sena, 30 Kasım 2026): sahnenin iki kenarı sayfanın sağına ve soluna yaslı, künyenin alt çizgisine bitişik;
    // ortadaki boşlukta projeyi anlatan yazı (Sena'nın metni, 30 Kasım) ve hazır sayfaların listesi.
    giris: (t) => `
      <section class="lk-giris" aria-label="Lanternkeeper">
        <img class="lk-giris__sol" src="elma-kiz/sol-cerceve.webp?v=2" alt="" aria-hidden="true" decoding="async">
        <div class="lk-giris__metin case-reveal">
          <p class="lead">${t.p1}</p>
          <p>${t.p2}</p>
          <p class="label lk-giris__liste-baslik">${t.listTitle}</p>
          <ul class="lk-giris__liste">${t.pages.map((s) => `<li>${s}</li>`).join('')}</ul>
        </div>
        <img class="lk-giris__sag" src="elma-kiz/sag-cerceve.webp?v=2" alt="" aria-hidden="true" decoding="async">
      </section>`,
    menu: (t) => `
      <section class="lk-demo wrap" aria-labelledby="lk-menu-h">
        <p class="label lk-demo__kicker case-reveal">01</p>
        <h2 id="lk-menu-h" class="lk-demo__title case-reveal">${t.title}</h2>
        <div class="lk-monitor case-reveal">
          <div class="lk-demo__frame">
            <iframe src="elma-kiz/menu.html?v=10" title="${t.frameTitle}" loading="lazy" allow="autoplay"></iframe>
            <div class="lk-kapak" aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.5 5 19l4.2-3.8 2.9 6.3 2.8-1.3-2.9-6.2 5.7-.4Z"/></svg>
              <span>${t.hint}</span>
            </div>
          </div>
        </div>
        <p class="small lk-demo__altyazi case-reveal">${t.altyazi}</p>
      </section>`,
    // Buton durumları (Sena, 30 Kasım 2026): 01'in devamı, ayrı bölüm değil. Üç plaka ve yalnızca durum adları;
    // altında yazı tipi bloğu Wholly'nin tipografi düzeninde (örnek + ölçek satırları), açıklama yazısı yok.
    // Ölçek 1920 × 1080 tabanında: menü yazısı 93.54 / 4096 × 1920 ≈ 44, köşe yazıları 1.35cqw ≈ 26.
    buton: (t) => `
      <section class="lk-buton wrap" aria-labelledby="lk-buton-h">
        <h3 id="lk-buton-h" class="lk-buton__title case-reveal">${t.title}</h3>
        <ul class="lk-durumlar">
          ${t.states.map((ad, i) => `
          <li class="lk-durum case-reveal">
            <div class="lk-plaka lk-plaka--${['varsayilan', 'hover', 'basili'][i]}"><span>${t.ornek}</span></div>
            <p class="lk-durum__ad">${ad}</p>
          </li>`).join('')}
        </ul>
        <div class="lk-font case-reveal">
          <div class="lk-font__ornek">
            <h3 class="lk-buton__title">${t.fontTitle}</h3>
            <p class="lk-font__aa" aria-hidden="true">Aa</p>
            <p class="lk-font__ad" lang="en">Ranchers</p>
            <p class="lk-font__boylar" aria-hidden="true"><span>Aa</span><span>Aa</span><span>Aa</span></p>
            <p class="lk-font__meta">${t.fontMeta}</p>
          </div>
          <dl class="lk-font__satirlar" lang="en">
            <div><dt class="lk-t-menu">New Game</dt><dd>${t.rows.menu} · 44/44 · 400</dd></div>
            <div><dt class="lk-t-hint"><kbd>Enter</kbd> Select</dt><dd>${t.rows.hint} · 26/26 · 400</dd></div>
            <div><dt class="lk-t-version">v0.1</dt><dd>${t.rows.version} · 26/26 · 400</dd></div>
          </dl>
        </div>
      </section>`,
  };

  // Sıra (Sena, 30 Kasım 2026): kapak (karartma + "Denemek için tıkla") sayfa açılır açılmaz ekranda, plakalar yok →
  // ziyaretçi monitöre kaydırınca 1,5 sn sonra kapak silinir → o anda iframe'e "lk-basla" gider, plakalar düşer.
  // Ziyaretçi daha erken tıklarsa (iframe odak alır, pencere blur olur) kapak hemen kalkar ve plakalar hemen gelir.
  // Kapak fare olaylarını almaz; ilk tıklama menüye gider, sesler onunla açılır.
  function kapakKur() {
    const kapak = document.querySelector('.lk-kapak');
    const monitor = document.querySelector('.lk-monitor');
    const iframe = document.querySelector('.lk-demo__frame iframe');
    if (!kapak || !monitor || !iframe) return;
    let zamanlayici = null;
    let basladi = false; // plakalara "başla" dendi mi
    let yuklendi = false; // iframe hazır mı ("lk-yuklendi" geldi mi)
    const gonder = () => { if (basladi && yuklendi) iframe.contentWindow.postMessage('lk-basla', '*'); };
    const basla = () => { if (basladi) return; basladi = true; gonder(); };
    const kaldir = () => { clearTimeout(zamanlayici); kapak.classList.add('is-gitti'); basla(); };
    kapak.classList.add('is-acik'); // baştan görünür
    const goster = () => { zamanlayici = setTimeout(kaldir, 1500); }; // geri sayım monitör görünür olunca başlar
    window.addEventListener('message', (e) => { if (e.data === 'lk-yuklendi') { yuklendi = true; gonder(); } });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((girdiler) => {
        if (girdiler.some((g) => g.isIntersecting)) { goster(); io.disconnect(); }
      }, { threshold: 0.5 });
      io.observe(monitor);
    } else goster();
    window.addEventListener('blur', () => {
      if (document.activeElement && document.activeElement.closest('.lk-demo__frame')) kaldir();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(kapakKur));
  else setTimeout(kapakKur);

  window.STORIES = window.STORIES || {};
  window.STORIES.lanternkeeper = {
    order: ['giris', 'menu', 'buton'],
    render(lang = window.LANG || 'tr') {
      if (!TEXT[lang]) lang = 'tr';
      const t = TEXT[lang];
      return `<div class="lk" lang="${lang}">${this.order.map((k) => sections[k](t[k])).join('')}</div>`;
    },
  };
})();
