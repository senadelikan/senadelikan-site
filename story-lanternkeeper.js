/* Lanternkeeper vaka sayfası (gizli, 27 Kasım 2026; tam akış 3 Aralık 2026).
 * Monitördeki demo elma-kiz/menu.html'den iframe ile gelir (kaynak: lanternkeeper/art/anim/menu-akis, üç yer birlikte güncellenir).
 * 3 Aralık: menü artık tam akış (New Game, Load Game, Settings, Quit). Altında her ekran için ayrı bölüm ve
 * o ekranda açılan küçük canlı demo (menu.html?ekran=...). TR ve EN aynı dosyada. [[...]] Sena'nın onaylayacağı taslak metin. */

(() => {
  const TEXT = {
    tr: {
      giris: {
        p1: 'Lanternkeeper, elma ağacından düşen küçük bir fener bekçisinin karanlık ormanı adım adım aydınlattığı, savaşsız bir cozy PC oyunu konsepti.',
        p2: 'Oyunun tasarımını adım adım ilerletiyorum; yeni bölümler geldikçe bu sayfaya eklenecek.',
        listTitle: 'Hazır sayfalar',
        pages: ['Oyun açılış menüsü', 'New Game', 'Load Game', 'Settings', 'Quit'],
      },
      buton: {
        title: 'Buton durumları',
        states: ['Default', 'Hover', 'Pressed'],
        rows: {
          menu: 'Menü butonu',
          geri: 'Back butonu',
          kayit: 'Kayıt butonu (Load Game)',
          yazi: 'Yazı butonu (Yes / No)',
          cerceve: 'Çerçeveli buton (Reset defaults)',
        },
        kayit: { ad: 'save 5', tarih: '01/12/26', sure: 'Play Time:', sureV: '06:40', fener: 'Lanterns Lit:', fenerV: '19 of 30' },
        onceki: 'Önceki buton', sonraki: 'Sonraki buton',
        fontTitle: 'Yazı tipi',
        fontMeta: '400 · tek ağırlık',
        fontRows: { menu: 'menü', hint: 'tuş ipucu', version: 'sürüm' },
      },
      menu: {
        title: 'Açılış Menüsü',
        hint: 'Denemek için tıkla',
        altyazi: 'Sahne, tabela ve yapraklar tablette elle çizildi.',
        frameTitle: 'Lanternkeeper açılış menüsü, çalışan demo',
      },
      ekranlar: [
        {
          k: 'new', title: 'New Game',
          frameTitle: 'New Game demosu',
        },
        {
          k: 'load', title: 'Load Game',
          frameTitle: 'Load Game demosu',
        },
        {
          k: 'settings', title: 'Settings',
          frameTitle: 'Settings demosu',
        },
        {
          k: 'quit', title: 'Quit',
          frameTitle: 'Quit demosu',
        },
      ],
    },
    en: {
      giris: {
        p1: 'Lanternkeeper is a combat-free cozy PC game concept in which a little lanternkeeper who fell from an apple tree lights up a dark forest step by step.',
        p2: 'I am designing the game step by step; new parts will be added to this page as they arrive.',
        listTitle: 'Pages ready so far',
        pages: ['Title menu', 'New Game', 'Load Game', 'Settings', 'Quit'],
      },
      buton: {
        title: 'Button states',
        states: ['Default', 'Hover', 'Pressed'],
        rows: {
          menu: 'Menu button',
          geri: 'Back button',
          kayit: 'Save button (Load Game)',
          yazi: 'Text button (Yes / No)',
          cerceve: 'Framed button (Reset defaults)',
        },
        kayit: { ad: 'save 5', tarih: '01/12/26', sure: 'Play Time:', sureV: '06:40', fener: 'Lanterns Lit:', fenerV: '19 of 30' },
        onceki: 'Previous button', sonraki: 'Next button',
        fontTitle: 'Typeface',
        fontMeta: '400 · single weight',
        fontRows: { menu: 'menu', hint: 'key hint', version: 'version' },
      },
      menu: {
        title: 'Title Menu',
        hint: 'Click to try',
        altyazi: 'Scene, signpost and leaves hand-drawn on a tablet.',
        frameTitle: 'Lanternkeeper title menu, playable demo',
      },
      ekranlar: [
        {
          k: 'new', title: 'New Game',
          frameTitle: 'New Game demo',
        },
        {
          k: 'load', title: 'Load Game',
          frameTitle: 'Load Game demo',
        },
        {
          k: 'settings', title: 'Settings',
          frameTitle: 'Settings demo',
        },
        {
          k: 'quit', title: 'Quit',
          frameTitle: 'Quit demo',
        },
      ],
    },
  };

  const DURUM = ['varsayilan', 'hover', 'basili'];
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
            <iframe src="elma-kiz/menu.html?v=13" title="${t.frameTitle}" loading="lazy" allow="autoplay"></iframe>
            <div class="lk-kapak" aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.5 5 19l4.2-3.8 2.9 6.3 2.8-1.3-2.9-6.2 5.7-.4Z"/></svg>
              <span>${t.hint}</span>
            </div>
          </div>
        </div>
        <p class="small lk-demo__altyazi case-reveal">${t.altyazi}</p>
      </section>`,
    // Buton durumları (Sena, 30 Kasım 2026): 01'in devamı, ayrı bölüm değil. Yalnızca durum adları, açıklama yazısı yok.
    // 3 Aralık (Sena): akıştaki bütün butonlar burada, hepsi monitördeki ölçekte (bölüm genişliği = sahne genişliği,
    // 1cqw = sahnenin %1'i; yazı 4096 tuval px / 40.96 = cqw). Kayıt plakası geniş olduğu için üç durumu alt alta.
    buton: (t) => {
      // Yatay şerit (Sena, 3 Aralık): bütün butonlar monitördeki ölçekte (bölüm genişliği = sahne genişliği, 1cqw = sahnenin %1'i,
      // prototipteki 4096 tuval px / 40.96 = cqw). Her buton tipi bir panel; oklarla ya da yatay kaydırmayla değişir.
      // Sayfaya sabitleme denendi ve kaldırıldı (Sena: bölümün dikey alanı daralıp açılıyor gibi duruyordu).
      // Kayıt plakası geniş (sahnenin %61,6'sı): üç durumu alt alta.
      const panel = (ad, sinif, ic, dikey) => `
        <li class="lk-panel${dikey ? ' lk-panel--dikey' : ''}">
          <p class="lk-panel__ad">${ad}</p>
          <ul class="lk-durumlar">
            ${DURUM.map((d, i) => `
            <li class="lk-durum">
              <div class="${sinif} is-${d}">${ic}</div>
              <p class="lk-durum__ad">${t.states[i]}</p>
            </li>`).join('')}
          </ul>
        </li>`;
      const k = t.kayit;
      return `
      <section class="lk-buton wrap" aria-labelledby="lk-buton-h">
        <div class="lk-serit-kutu">
          <h3 id="lk-buton-h" class="lk-buton__title case-reveal">${t.title}</h3>
          <div class="lk-serit-sahne">
            <ul class="lk-serit" lang="en">
              ${panel(t.rows.menu, 'lk-plaka', '<span>New Game</span>')}
              ${panel(t.rows.geri, 'lk-plaka lk-plaka--geri', '<span>Back</span>')}
              ${panel(t.rows.kayit, 'lk-kayit', `<span class="lk-kayit__ad">${k.ad}</span><span class="lk-kayit__tarih">${k.tarih}</span><span class="lk-kayit__sat lk-kayit__s1"><b>${k.sure}</b>${k.sureV}</span><span class="lk-kayit__sat lk-kayit__s2"><b>${k.fener}</b>${k.fenerV}</span>`, true)}
              ${panel(t.rows.yazi, 'lk-yazibtn', '<span>Yes</span>')}
              ${panel(t.rows.cerceve, 'lk-cerceve', '<span>Reset defaults</span>')}
            </ul>
          </div>
          <button class="lk-serit-ok lk-serit-ok--sol" type="button" aria-label="${t.onceki}" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <button class="lk-serit-ok lk-serit-ok--sag" type="button" aria-label="${t.sonraki}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <ol class="lk-serit-noktalar" aria-hidden="true">${['menu', 'geri', 'kayit', 'yazi', 'cerceve'].map((r, i) => `<li${i === 0 ? ' class="is-aktif"' : ''}></li>`).join('')}</ol>
        </div>
        <div class="lk-font case-reveal">
          <div class="lk-font__ornek">
            <h3 class="lk-buton__title">${t.fontTitle}</h3>
            <p class="lk-font__aa" aria-hidden="true">Aa</p>
            <p class="lk-font__ad" lang="en">Ranchers</p>
            <p class="lk-font__boylar" aria-hidden="true"><span>Aa</span><span>Aa</span><span>Aa</span></p>
            <p class="lk-font__meta">${t.fontMeta}</p>
          </div>
          <dl class="lk-font__satirlar" lang="en">
            <div><dt class="lk-t-menu">New Game</dt><dd>${t.fontRows.menu} · 44/44 · 400</dd></div>
            <div><dt class="lk-t-hint"><kbd>Enter</kbd> Select</dt><dd>${t.fontRows.hint} · 26/26 · 400</dd></div>
            <div><dt class="lk-t-version">v0.1</dt><dd>${t.fontRows.version} · 26/26 · 400</dd></div>
          </dl>
        </div>
      </section>`;
    },
    // Ekranlar (Sena, 3 Aralık 2026): 02–05, menüdeki sırayla. Solda yalnızca numara ve başlık (açıklama yok), sağda etkileşimsiz döngü demosu
    // (menu.html?oynat=...: plakalar düşer, ekran açılır, seçim gezer, Back, baştan). Denemek için monitördeki tam akış var.
    ekranlar: (t, all) => t.map((e, i) => `
      <section class="lk-ekran wrap" aria-labelledby="lk-ekran-${e.k}-h">
        <div class="lk-ekran__metin">
          <p class="label lk-demo__kicker case-reveal">0${i + 2}</p>
          <h2 id="lk-ekran-${e.k}-h" class="lk-demo__title case-reveal">${e.title}</h2>
        </div>
        <div class="lk-ekran__demo case-reveal">
          <div class="lk-demo__frame">
            <iframe src="elma-kiz/menu.html?v=13&oynat=${e.k}" title="${e.frameTitle}" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>
          </div>
        </div>
      </section>`).join(''),
  };

  // Sıra (Sena, 30 Kasım 2026): kapak (karartma + "Denemek için tıkla") sayfa açılır açılmaz ekranda, plakalar yok →
  // ziyaretçi monitöre kaydırınca 1,5 sn sonra kapak silinir → o anda iframe'e "lk-basla" gider, plakalar düşer.
  // Ziyaretçi daha erken tıklarsa (iframe odak alır, pencere blur olur) kapak hemen kalkar ve plakalar hemen gelir.
  // Kapak fare olaylarını almaz; ilk tıklama menüye gider, sesler onunla açılır.
  // Küçük demolar (3 Aralık): kapak yok; görünür olunca "lk-basla" gider ve döngü başlar (etkileşimsiz).
  function demolariKur() {
    const hazir = new WeakSet(); // "lk-yuklendi" diyen iframe pencereleri
    const bekleyen = new WeakSet(); // görünür oldu, "başla" bekliyor
    const iframeler = [...document.querySelectorAll('.lk-demo__frame iframe')];
    // Hazır mı: "lk-yuklendi" geldiyse ya da (aynı kaynak) belge yüklenmiş ve sahne kurulmuşsa. İkincisi, mesaj dinleyici
    // kurulmadan önce yüklenen (önbellekten gelen) iframe'ler için; onların mesajı kaçar (3 Aralık).
    const hazirMi = (iframe) => {
      if (hazir.has(iframe.contentWindow)) return true;
      try { const d = iframe.contentDocument; return !!(d && d.readyState === 'complete' && d.getElementById('lk-sahne')); } catch (e) { return false; }
    };
    const gonder = (iframe) => {
      if (bekleyen.has(iframe) && hazirMi(iframe)) { bekleyen.delete(iframe); iframe.contentWindow.postMessage('lk-basla', '*'); }
    };
    // Dinleyiciden sonra yüklenenler mesajla gelir; yine de bekleyenleri aralıkla yoklayalım
    setInterval(() => iframeler.forEach(gonder), 500);
    window.addEventListener('message', (e) => {
      if (e.data !== 'lk-yuklendi') return;
      hazir.add(e.source);
      iframeler.forEach(gonder);
    });
    const basla = (iframe) => { bekleyen.add(iframe); gonder(iframe); };

    // Monitör: kapak + 1,5 sn
    const kapak = document.querySelector('.lk-kapak');
    const monitor = document.querySelector('.lk-monitor');
    const anaIframe = monitor && monitor.querySelector('iframe');
    let zamanlayici = null;
    const kaldir = () => { clearTimeout(zamanlayici); kapak.classList.add('is-gitti'); basla(anaIframe); };
    if (kapak && anaIframe) {
      kapak.classList.add('is-acik');
      window.addEventListener('blur', () => {
        if (document.activeElement && document.activeElement.closest('.lk-monitor')) kaldir();
      });
    }
    const gorunur = (el) => {
      if (el === monitor) { zamanlayici = setTimeout(kaldir, 1500); return; }
      basla(el.querySelector('iframe'));
    };
    const hedefler = [monitor, ...document.querySelectorAll('.lk-ekran__demo')].filter(Boolean);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((girdiler) => {
        girdiler.forEach((g) => { if (g.isIntersecting) { gorunur(g.target); io.unobserve(g.target); } });
      }, { threshold: 0.5 });
      hedefler.forEach((h) => io.observe(h));
    } else hedefler.forEach(gorunur);
  }
  // Buton şeridi (Sena, 3 Aralık): sabitleme yok, sayfa kaydırması şeride dokunmaz. Paneller oklarla ya da yatay
  // kaydırmayla (trackpad, dokunma) değişir; kaydırma durakları paneli hizalar, noktalar ve oklar aktif paneli izler.
  function seritKur() {
    const kutu = document.querySelector('.lk-serit-kutu');
    if (!kutu) return;
    const sahne = kutu.querySelector('.lk-serit-sahne');
    const n = kutu.querySelector('.lk-serit').children.length;
    const noktalar = [...kutu.querySelectorAll('.lk-serit-noktalar li')];
    const okSol = kutu.querySelector('.lk-serit-ok--sol');
    const okSag = kutu.querySelector('.lk-serit-ok--sag');
    const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let aktif = 0;          // göstergelerin izlediği panel (kaydırma konumundan)
    let hedef = 0;          // gidilmek istenen panel: yumuşak kaydırma bitmeden gelen ikinci komut buna göre sayar
    let gidisZamani = 0;
    const isaretle = (i) => {
      aktif = i;
      noktalar.forEach((d, j) => d.classList.toggle('is-aktif', j === i));
      okSol.disabled = i === 0;
      okSag.disabled = i === n - 1;
    };
    const git = (i) => {
      hedef = Math.max(0, Math.min(n - 1, i));
      gidisZamani = performance.now();
      sahne.scrollTo({ left: hedef * sahne.clientWidth, behavior: azalt ? 'auto' : 'smooth' });
    };
    sahne.addEventListener('scroll', () => {
      isaretle(Math.round(sahne.scrollLeft / sahne.clientWidth));
      if (performance.now() - gidisZamani > 800) hedef = aktif;   // elle kaydırma: hedef konumu izler
    }, { passive: true });
    okSol.addEventListener('click', () => git(hedef - 1));
    okSag.addEventListener('click', () => git(hedef + 1));
    noktalar.forEach((d, i) => d.addEventListener('click', () => git(i)));
    window.addEventListener('resize', () => sahne.scrollTo({ left: aktif * sahne.clientWidth }));
    // Tekerlek (Sena, 3 Aralık): fare şeridin üstündeyken dikey tekerlek paneli değiştirir, her darbe bir panel
    // (trackpad'in ataleti tek adım saysın diye 650 ms bekleme). İlk panelde yukarı ve son panelde aşağı tekerlek
    // sayfayı kaydırmaya bırakılır; böylece bölge sayfayı kilitlemez.
    let sonAdim = 0;
    sahne.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || Math.abs(e.deltaY) < 4) return;   // yatay ya da çok küçük: dokunma
      const ileri = e.deltaY > 0;
      if ((ileri && hedef === n - 1) || (!ileri && hedef === 0)) return;                   // uçta: sayfa kaysın
      e.preventDefault();
      const simdi = performance.now();
      if (simdi - sonAdim < 650) return;
      sonAdim = simdi;
      git(hedef + (ileri ? 1 : -1));
    }, { passive: false });
  }
  const baslat = () => { demolariKur(); seritKur(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(baslat));
  else setTimeout(baslat);

  window.STORIES = window.STORIES || {};
  window.STORIES.lanternkeeper = {
    order: ['giris', 'menu', 'ekranlar', 'buton'],   // buton durumları ve yazı tipi ekranların altında (Sena, 3 Aralık)
    render(lang = window.LANG || 'tr') {
      if (!TEXT[lang]) lang = 'tr';
      const t = TEXT[lang];
      return `<div class="lk" lang="${lang}">${this.order.map((k) => sections[k](t[k], t)).join('')}</div>`;
    },
  };
})();
