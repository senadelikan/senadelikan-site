/* Lanternkeeper vaka sayfası, yeni akış (Sena'nın 21 Aralık 2026 notu), kartların baskı dilinde: krem kağıt, kırmızı ve kahve mürekkep;
 * renkli tek şey oyunun ekranları (Sena'nın fikri, denemesi lk-baski-deneme.html).
 * Sıra: sitenin sabit açılışı (HTML'de), giriş baskısı + proje hakkında, kayan ekran şeridi, 1 görsel sistem, 2 UI bileşenleri,
 * 3 ekranlar (asıl ekran büyük, wireframe küpür), 4 oynanabilir demo, teşekkür. Metinler bilerek az; TR ve EN yan yana L(tr, en) ile.
 * Görsel üretilmez: eksik çizimler Sena'ya sorulur. */

(() => {
  const L = window.L || ((tr) => tr);
  const V = 'assets/projects/lanternkeeper/vaka/';
  const V2 = 'assets/projects/lanternkeeper/vaka2/';
  const GV = '?v=4';   // vaka/ ekran görüntülerinin sürümü
  const DURUM = ['default', 'hover', 'pressed'];
  const DURUM_AD = ['Default', 'Hover', 'Pressed'];

  const B = V2 + 'baski/';   // iki mürekkepli baskılar (kaynak art/anim/sahne-katman/baski; kenar payı ve cilt izi temizlendi)
  const serit = (no, ad) => `
    <h2 class="lk2-baslik lk2-gir"><span>${no}</span><b>${ad}</b></h2>`;
  // Baskı mürekkebi: başlıkların kenarı hafif pürüzlü, içinde çok ince tane; damga etiketlerinde yalnızca pürüzlü kenar
  const FILTRE = `
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <filter id="lk2-murekkep" x="-5%" y="-10%" width="110%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="ince"/>
        <feDisplacementMap in="SourceGraphic" in2="ince" scale="2" result="kenar"/>
        <feColorMatrix in="ince" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  16 0 0 0 -2.6" result="tane"/>
        <feComposite in="kenar" in2="tane" operator="in"/>
      </filter>
      <filter id="lk2-kenar" x="-5%" y="-15%" width="110%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="ince"/>
        <feDisplacementMap in="SourceGraphic" in2="ince" scale="1.6"/>
      </filter>
    </svg>`;

  // ---- 1 Açılış: sitenin sabit başlığı ve künyesi lanternkeeper-yeni.html içinde, burada doldurulur; altında açılış menüsünün sahnesi tam genişlik (art/anim/menu-yaprak/sahne.webp; hareketsiz, üstünde yazı yok)
  const P = (window.PROJECTS || []).find((x) => x.slug === 'lanternkeeper');
  if (P) {
    const gorunen = window.PROJECTS.filter((x) => !x.hidden);
    const no = String(gorunen.indexOf(P) + 1).padStart(2, '0');
    const kicker = window.t ? window.t('case.kicker', 'Vaka çalışması') : 'Vaka çalışması';
    const slot = {
      kicker: `${kicker} · ${no}`,
      title: `<span class="case-hero__mark">${P.title}${window.tagHTML(P)}</span>`,
      year: P.caseYear || P.year,
      category: (window.CATEGORIES || {})[P.category] || P.category,
      role: P.role,
      tools: window.toolsHTML(P.tools),
    };
    document.querySelectorAll('.case-hero [data-slot]').forEach((el) => { if (el.dataset.slot in slot) el.innerHTML = slot[el.dataset.slot]; });
    // Sonraki proje: case.js ile aynı kural (görünür projelerde sıradaki; arşivden gelindiyse ?from=arsiv taşınır)
    const sonraki = gorunen[(gorunen.indexOf(P) + 1) % gorunen.length], nav = document.querySelector('.case-next');
    if (nav && sonraki) {
      if (gorunen.length < 2) nav.hidden = true;
      nav.querySelector('[data-slot="nextTitle"]').textContent = sonraki.title;
      nav.querySelector('[data-slot="next"]').href = `/${sonraki.slug}${new URLSearchParams(location.search).get('from') === 'arsiv' ? '?from=arsiv' : ''}`;
    }
  }
  // Giriş: GPT'nin 3:1 şerit baskısı (art/kitap-opening/baski/acilis-serit-1.webp, olduğu gibi) tam genişlik; proje hakkında yazısı soldaki boş kağıtta (telefonda altında, baskı kızın yanına kırpılır)
  const acilis = () => `
    <section class="lk2-giris" id="hakkinda" aria-labelledby="lk2-hakkinda">
      <div class="lk2-giris__sahne">
        <div class="lk2-giris__yazi">
          <h2 id="lk2-hakkinda">${L('Proje hakkında', 'About the project')}</h2>
          <p>${L(
            'Lanternkeeper, elma ağacından düşen küçük bir fener bekçisinin karanlık ormanı adım adım aydınlattığı, savaşsız bir cozy PC oyunu konsepti.',
            'Lanternkeeper is a combat-free cozy PC game concept in which a little lanternkeeper who fell from an apple tree lights up a dark forest step by step.')}</p>
        </div>
        <img src="${B}acilis-serit.webp?v=2" alt="${L('Baskı: elma kız feneri tutuyor, arkasında kırmızı ışın patlaması, önünde çalılar ve mantarlar', 'Print: the apple girl holding her lantern, a red starburst behind her, bushes and mushrooms in front')}" width="4000" height="1334">
      </div>
    </section>`;

  // ---- 3 Kayan ekran şeridi
  const EKRAN = ['oyun-hud', 'kitap-opening', 'oyun-kart', 'kitap-spirits', 'oyun-yanik', 'kitap-stamps', 'oyun-stamp', 'kitap-settings'];
  const kayan = () => `
    <section class="lk2-kayan" id="ekran-seridi" aria-label="${L('Oyundan ekranlar', 'Screens from the game')}">
      <div class="lk2-kayan__iz">${EKRAN.concat(EKRAN).map((a, i) => `<img src="${V}${a}.webp${GV}" alt="" width="1600" height="900" loading="lazy"${i >= EKRAN.length ? ' aria-hidden="true"' : ''}>`).join('')}</div>
    </section>`;

  // ---- 4 Görsel sistem
  const RENK = [
    ['#C2122F', L('uyanan, seçili', 'awake, selected')],
    ['#5B3210', L('metin, uyuyan', 'text, asleep')],
    ['#B98A58', L('çerçeve', 'frame')],
    ['#F7E2C1', L('kağıt', 'paper')],
    ['#2A1D14', L('gece zemini', 'night ground')],
  ];
  // Yazı örnekleri oyunun kendi metinleri (İngilizce); düzen Wholly sayfasının yazı bölümünden (solda örnek, sağda satırlar)
  const YAZI = [
    ['Lanternkeeper', L('oyunun adı', 'game title')],
    ['A spirit awakens', L('pop-up başlığı', 'pop-up title')],
    ['New Game', L('menü butonu', 'menu button')],
    ['Mushroom Spirit', L('ruh adı', 'spirit name')],
    ['A quiet guardian of the forest\'s mushrooms.', L('kart metni', 'card text')],
    ['Enter · Select', L('kısayol ipucu', 'key hint')],
  ];
  // 01 Oyun döngüsü: eski sayfadan taşındı (Sena, 22 Aralık). Metin eski sayfadaki ile aynı.
  const DONGU = [
    ['oyun-hud', L('ara', 'search'), L('Karanlık ormanda yürü ve parlak alanları araştır.', 'Walk the dark forest and explore the glowing spots.')],
    ['oyun-stamp', L('topla', 'collect'), L("Stamp'leri topla.", 'Collect the stamps.')],
    ['oyun-yanik', L('yak', 'light'), L('Üç stamp tamamlanınca feneri yak.', 'With all three stamps, light the lantern.')],
    ['oyun-kart', L('uyandır', 'awaken'), L('Ruh uyanır.', 'The spirit wakes.')],
  ];
  const dongu = () => `
    <section class="lk2-bolum lk2-z-ak" id="oyun-dongusu">
      <div class="lk2-ic">
        ${serit('01', L('Oyun döngüsü', 'Game loop'))}
        <ol class="lk2-dongu lk2-gir">${DONGU.map((a, i) => `
          <li tabindex="0"${i === 0 ? ' class="is-acik"' : ''}>
            <img src="${V}${a[0]}.webp${GV}" alt="" loading="lazy" decoding="async" width="1600" height="900">
            <h3><b>${i + 1}</b>${a[1]}</h3>
            <p>${a[2]}</p>
          </li>`).join('')}
        </ol>
      </div>
    </section>`;

  const gorsel = () => `
    <section class="lk2-bolum lk2-z-kagit lk2-cali" id="gorsel-sistem">
      <div class="lk2-ic">
        ${serit('02', L('Görsel sistem', 'Visual system'))}
        <div class="lk2-gs lk2-gir">
          <h3 class="lk2-etiket">${L('renk', 'color')}</h3>
          <ul class="lk2-renkler">${RENK.map((r) => `<li><i style="background:${r[0]}"></i><b>${r[0]}</b></li>`).join('')}</ul>
        </div>
        <div class="lk2-gs lk2-font lk2-gir">
          <div class="lk2-font__ornek">
            <h3 class="lk2-etiket">${L('font', 'font')}</h3>
            <p class="lk2-font__aa" aria-hidden="true">Aa</p>
            <p class="lk2-font__ad" lang="en">Ranchers</p>
            <p class="lk2-font__meta">${L('400 · tek ağırlık', '400 · single weight')}</p>
          </div>
          <dl class="lk2-font__satirlar" lang="en">
            ${YAZI.map((y, i) => `<div><dt class="lk2-y${i + 1}">${y[0]}</dt></div>`).join('')}
          </dl>
        </div>
      </div>
    </section>`;

  // ---- 5 UI bileşenleri
  const STAMP = [['hollow-log', 'The Hollow Log'], ['mushroom-ring', 'The Mushroom Ring'], ['dew-pool', 'The Dew Pool']];
  // Canlı pano (Sena'nın seçimi B3, lk-bilesen-deneme.html): parçalar oyundaki halleriyle tek panoda.
  // Butonlar canlı: üstüne gelince hover, basınca pressed görseli; stamp'ler tıklanınca basılır.
  const canli = (cls, srcs, ic, ad, golge, ek = '') => `<button type="button" class="lk2-parca ${cls} lk2-canli" aria-label="${ad}"${ek}>${srcs.map((u) => `<img${golge ? ' class="lk2-cikartma"' : ''} src="${u}" alt="" loading="lazy">`).join('')}${ic}</button>`;
  const uc = (k) => DURUM.map((d) => `${V2}btn-${k}-${d}.png`);
  const AKS = [['fener', 'E', L('fener', 'lantern')], ['stamp', 'F', 'stamp'], ['ozu', 'Q', L('ışık özü', 'light essence')]];
  const KISA = [['ruh', 'Spirits', '1'], ['stamps', 'Stamps', '2'], ['ayarlar', 'Settings', '3']];
  const bilesen = () => `
    <section class="lk2-bolum lk2-z-ak lk2-cali" id="ui-bilesenleri">
      <div class="lk2-ic">
        ${serit('03', L('UI bileşenleri', 'UI components'))}
        <div class="lk2-pano lk2-gir">
          <article class="lk2-pano__goz">
            <h3 class="lk2-etiket">${L('menü', 'menu')}</h3>
            <div class="lk2-pano__direk" lang="en">
              ${['New Game', 'Load Game', 'Settings', 'Quit'].map((y, i) => canli('lk2-plaka', ['plaka', 'plaka-hover', 'plaka-basili'].map((p) => `elma-kiz/${p}.png`), `<b>${y}</b>`, y, false, ` aria-pressed="${i === 1}"`)).join('')}
            </div>
          </article>
          <article class="lk2-pano__goz">
            <h3 class="lk2-etiket">${L('oyun içi', 'in game')}</h3>
            <div class="lk2-pano__kume">
              <span class="lk2-parca lk2-tabela"><img class="lk2-cikartma" src="${V2}hud-tabela.png" alt="${L('Işık özü tabelası', 'Light essence sign')}: 24" loading="lazy"><b>24</b></span>
              <span class="lk2-parca lk2-harita"><img class="lk2-cikartma" src="${V2}hud-minimap.png" alt="Mini map" loading="lazy"></span>
            </div>
            <div class="lk2-pano__kume lk2-pano__kume--alt">
              ${canli('lk2-kitap', uc('kitap'), '<b>0/3</b><kbd class="lk2-tus">Tab</kbd>', L('Kitap', 'Book'), true)}
              ${KISA.map((k) => `<span class="lk2-parca lk2-kisa"><img class="lk2-cikartma" src="${V}ikon-${k[0]}.webp" alt="${k[1]}" loading="lazy"><kbd class="lk2-tus">${k[2]}</kbd></span>`).join('')}
            </div>
            <div class="lk2-pano__kume">
              ${AKS.map((a) => canli('lk2-disk', uc(a[0]), `<kbd class="lk2-tus">${a[1]}</kbd>`, a[2], true)).join('')}
            </div>
          </article>
          <article class="lk2-pano__goz">
            <h3 class="lk2-etiket">stamp</h3>
            <ul class="lk2-pano__damgalar" lang="en">
              ${STAMP.map((k, i) => `<li><button type="button" class="lk2-parca lk2-damga" aria-pressed="${i === 0}" aria-label="${k[1]}"><img class="lk2-cikartma" src="${V}stamp-${k[0]}-bos.webp" alt="" loading="lazy"><img class="lk2-cikartma" src="${V}stamp-${k[0]}-basili.webp" alt="" loading="lazy"></button><span>${k[1]}</span></li>`).join('')}
            </ul>
          </article>
        </div>
      </div>
    </section>`;

  // ---- 6 Ekranlar: asıl ekran büyük, wireframe köşede iliştirilmiş küçük küpür (Sena'nın seçimi S3, lk-ekranlar-deneme.html)
  const CIFT = [
    ['wf-10-menu-tabela.svg', null, L('Açılış menüsü', 'Title menu')],
    ['wf-01-hud.svg', 'oyun-hud', 'HUD'],
    ['wf-09-popup-ruh-uyandi.svg', 'oyun-kart', L('Ruh uyandı', 'A spirit awakens')],
    ['wf-03-kitap-acilis.svg', 'kitap-opening', L('Kitap', 'The book')],
  ];
  // Kitap: dört sayfanın ekran görüntüsü üst üste; görüntüdeki sekmelerin ve okların üstünde görünmez butonlar var, tıklayınca sayfa değişir (oyun yüklenmez)
  const KITAP = [['kitap-opening', 'Opening'], ['kitap-spirits', 'Spirits'], ['kitap-stamps', 'Stamps'], ['kitap-settings', 'Settings']];
  const kitapGez = (ad) => `<figure class="lk2-cift__son lk2-cift__son--canli lk2-kitapgez">${KITAP.map((k, i) => `<img${i === 0 ? ' class="is-acik"' : ''} src="${V}${k[0]}.webp${GV}" alt="${ad}, ${k[1]}" width="1600" height="900" loading="lazy">`).join('')}${KITAP.map((k, i) => `<button type="button" class="lk2-kitapgez__sekme" style="--i:${i}" data-git="${i}" aria-label="${k[1]}" aria-pressed="${i === 0}"></button>`).join('')}<button type="button" class="lk2-kitapgez__ok" data-git="geri" aria-label="${L('Önceki sayfa', 'Previous page')}"></button><button type="button" class="lk2-kitapgez__ok lk2-kitapgez__ok--ileri" data-git="ileri" aria-label="${L('Sonraki sayfa', 'Next page')}"></button></figure>`;
  const ekranlar = () => `
    <section class="lk2-bolum lk2-z-gece lk2-cali" id="ekranlar">
      <div class="lk2-ic">
        ${serit('04', L('Ekranlar', 'Screens'))}
        <ul class="lk2-ciftler">
          ${CIFT.map((c) => `
          <li class="lk2-cift lk2-gir">
            <p class="lk2-cift__ad">${c[2]}</p>
            ${c[1] === 'kitap-opening' ? kitapGez(c[2]) : `<figure class="lk2-cift__son${c[1] ? '' : ' lk2-cift__son--canli'}">${c[1]
              ? `<img src="${V}${c[1]}.webp${GV}" alt="${c[2]}, ${L('asıl ekran', 'final screen')}" width="1600" height="900" loading="lazy">`
              : `<span class="lk2-cerceve-ic"><iframe src="elma-kiz/menu.html?v=29&oyun=yok" title="${c[2]}" loading="lazy"></iframe></span>`}</figure>`}
            <figure class="lk2-cift__wf"><img src="${V}${c[0]}" alt="${c[2]}, wireframe" loading="lazy"><figcaption lang="en">wireframe</figcaption></figure>
          </li>`).join('')}
        </ul>
      </div>
    </section>`;

  // ---- 7 Oynanabilir demo
  const oyna = () => `
    <section class="lk2-bolum lk2-z-kirmizi lk2-cali" id="oyna">
      <div class="lk2-ic">
        ${serit('05', L('Oyna', 'Play'))}
        <div class="lk2-sahne lk2-gir">
          <div class="lk2-sahne__cerceve">
            <span class="lk2-cerceve-ic">
              <iframe class="lk2-ana" src="elma-kiz/menu.html?v=28" title="${L('Lanternkeeper, çalışan demo', 'Lanternkeeper, playable demo')}" loading="lazy" allow="autoplay"></iframe>
              <span class="lk2-perde" aria-hidden="true"><b>${L('Denemek için tıkla', 'Click to try')}</b></span>
            </span>
          </div>
        </div>
      </div>
    </section>`;

  // ---- 8 Teşekkür
  // 05 Nasıl çalıştım: yalnızca yazı (Sena, 21 Aralık). Metin Sena'nın kendi anlatımından; görsel, kutu, damga yok.
  const NASIL = [
    [L('Önce kendim tasarladım', 'I designed it myself first'), L("AI'ın ilk denemeleri jenerikti. Ben de bunu kırmak için kendi istediğim tarzda UI elemanlarını ve illüstrasyonları çizdim.", "AI's first attempts were generic. To break that, I drew the UI elements and illustrations in the style I wanted.")],
    [L('AI planda yanımdaydı', 'AI was with me in planning'), L("Tasarım kısmını başta ben başlatsam da tüm plan aşamasını ve wireframe sürecini AI ile yürüttük. AI en başından beri tasarıma el sürmese de sürece hakimdi.", 'I started the design myself, but we ran the whole planning stage and the wireframe process with AI. It did not touch the design at first, yet it knew the process from day one.')],
    [L("Sonra üretimi AI'a taşıdım", 'Then I moved production to AI'), L("Benim nasıl çalıştığımı ve neler istediğimi anlayan AI bir yerden sonra tasarımı ve yerleşimleri de oyun dünyasına uygun yapabilmeye başladı.", 'Once it understood how I work and what I want, AI began to make designs and layouts that fit the game world too.')],
  ];
  const nasil = () => `
    <section class="lk2-bolum lk2-z-ak lk2-cali" id="nasil-calistim">
      <div class="lk2-ic">
        <h2 class="lk2-baslik lk2-nasil__soz lk2-gir"><span>06</span><b>${L('AI ile nasıl çalıştım?', 'How did I work with AI?')}</b></h2>
        <ol class="lk2-nasil__adimlar lk2-gir">${NASIL.map((a, i) => `
          <li><b>${i + 1}</b><h3>${a[0]}</h3><p>${a[1]}</p></li>`).join('')}
        </ol>
      </div>
    </section>`;

  const tesekkur = () => `
    <section class="lk2-bolum lk2-z-baski lk2-cali lk2-son" id="tesekkur">
      <div class="lk2-son__sahne">
        <h2 class="lk2-son__yazi lk2-gir">${L('Teşekkürler!', 'Thank you!')}</h2>
        <img class="lk2-son__baski" src="${B}kapanis-serit.webp?v=2" alt="${L('Baskı: elma kız çalıların arasında el sallıyor, feneri yanında yerde yanıyor', 'Print: the apple girl waving among the bushes, her lit lantern on the ground beside her')}" width="4000" height="1334" loading="lazy">
      </div>
    </section>`;

  const kok = document.getElementById('lk2');
  kok.innerHTML = FILTRE + [acilis, kayan, dongu, gorsel, bilesen, ekranlar, oyna, nasil, tesekkur].map((f) => f()).join('');
  kok.addEventListener('click', (e) => { const d = e.target.closest('.lk2-damga'); if (d) d.setAttribute('aria-pressed', d.getAttribute('aria-pressed') !== 'true'); });   // stamp: tıkla, bas
  kok.addEventListener('click', (e) => {   // menü tabelaları: tıklanan basılı kalır (biri hep basılı; hali görünsün diye)
    const p = e.target.closest('.lk2-plaka'); if (!p) return;
    p.parentNode.querySelectorAll('.lk2-plaka').forEach((x) => x.setAttribute('aria-pressed', x === p));
  });
  kok.addEventListener('click', (e) => {   // kitap: sekme ya da ok
    // dokunmatik ekranda sekmeler parmak için küçük: görüntünün herhangi bir yerine dokunmak sonraki sayfaya geçer
    const dok = !e.target.closest('[data-git]') && matchMedia('(hover: none)').matches && e.target.closest('.lk2-kitapgez');
    const b = dok ? dok.querySelector('[data-git="ileri"]') : e.target.closest('.lk2-kitapgez [data-git]'); if (!b) return;
    const g = b.closest('.lk2-kitapgez'), im = [...g.querySelectorAll('img')], n = im.length, simdi = im.findIndex((x) => x.classList.contains('is-acik'));
    const hedef = b.dataset.git === 'geri' ? (simdi + n - 1) % n : b.dataset.git === 'ileri' ? (simdi + 1) % n : +b.dataset.git;
    im.forEach((x, i) => x.classList.toggle('is-acik', i === hedef));
    g.querySelectorAll('.lk2-kitapgez__sekme').forEach((x, i) => x.setAttribute('aria-pressed', i === hedef));
  });
  // Oyun döngüsü: fareyle (ya da klavye odağı, dokunma) gelinen adım açılır, son gelinen açık kalır
  const adimAc = (e) => { const li = e.target.closest('.lk2-dongu > li'); if (!li || li.classList.contains('is-acik')) return; li.parentNode.querySelectorAll('.is-acik').forEach((x) => x.classList.remove('is-acik')); li.classList.add('is-acik'); };
  ['focusin', 'click'].forEach((t) => kok.addEventListener(t, adimAc));   // fareyle gelme aşağıdaki fare izleyicisinde
  // Kendi kendine akış: adımlar 2 saniyede bir sırayla açılır; fare kartların üstündeyken (ya da klavye odağı içerideyken) durur, çıkınca kaldığı yerden sürer.
  // Yalnızca geniş düzende (paneller), bölüm ekrandayken ve "hareketi azalt" kapalıyken.
  const dg = kok.querySelector('.lk2-dongu');
  let durdu = false, ustte = false;   // durdu: klavye odağı içeride; ustte: fare kartların üstünde (aşağıdaki fare izleyicisi yazar)
  let dgSon = () => {};
  if (dg) {
    let gorunur = !('IntersectionObserver' in window), son = Date.now();
    const genis = matchMedia('(min-width: 900px)'), sakin = matchMedia('(prefers-reduced-motion: reduce)');
    dg.addEventListener('focusin', () => { durdu = true; });
    dg.addEventListener('focusout', () => { durdu = false; son = Date.now(); });
    dgSon = () => { son = Date.now(); };
    if (!gorunur) new IntersectionObserver((g) => g.forEach((x) => { gorunur = x.isIntersecting; son = Date.now(); }), { threshold: 0.4 }).observe(dg);
    setInterval(() => {
      if (durdu || ustte || !gorunur || !genis.matches || sakin.matches || Date.now() - son < 2000) return;
      const li = [...dg.children], i = li.findIndex((x) => x.classList.contains('is-acik'));
      li.forEach((x, j) => x.classList.toggle('is-acik', j === (i + 1) % li.length));
      son = Date.now();
    }, 250);
  }
  // Fare izleyicisi: tarayıcı sayfa kaydırılırken :hover'ı güncellemez (fare kıpırdayana kadar eski öğede kalır), bu yüzden
  // "fare neyin üstünde" sorusu burada sorulur: fare her kıpırdadığında ve sayfa her kaydığında, farenin son konumundaki öğeye bakılır.
  // Etkileşimli ekranlar (.lk2-cift__son--canli) is-ustte sınıfını alır; oyun döngüsünde üstüne gelinen adım açılır ve akış durur.
  if (matchMedia('(hover: hover)').matches) {
    let mx = -1, my = -1, bekle = false;
    const canlilar = [...kok.querySelectorAll('.lk2-cift__son--canli')];
    const bak = () => {
      bekle = false;
      const el = mx < 0 ? null : document.elementFromPoint(mx, my);
      const f = el && el.closest('.lk2-cift__son--canli');
      canlilar.forEach((x) => x.classList.toggle('is-ustte', x === f));
      const li = el && el.closest('.lk2-dongu > li'), once = ustte;
      ustte = !!(el && el.closest('.lk2-dongu'));
      if (li) adimAc({ target: li });
      if (once && !ustte) dgSon();
    };
    const iste = () => { if (!bekle) { bekle = true; requestAnimationFrame(bak); } };
    document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; iste(); }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { mx = -1; iste(); });
    window.addEventListener('scroll', iste, { passive: true });
    // Gömülü menünün içindeyken fare olayları bu sayfaya gelmez: çerçevenin kendi mousemove'u sayfa koordinatına çevrilir
    const bagla = (f) => { try { f.contentDocument.addEventListener('mousemove', (e) => { const r = f.getBoundingClientRect(); mx = r.left + e.clientX * r.width / f.contentWindow.innerWidth; my = r.top + e.clientY * r.height / f.contentWindow.innerHeight; iste(); }, { passive: true }); } catch (e) {} };
    canlilar.forEach((c) => { const f = c.querySelector('iframe'); if (f) { f.addEventListener('load', () => bagla(f)); bagla(f); } });
  }
  if (window.applyI18n) window.applyI18n();

  // ---- Hareket: bölümler ekrana girince bir kez belirir
  const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const girenler = [...kok.querySelectorAll('.lk2-gir')];
  if (azalt || !('IntersectionObserver' in window)) girenler.forEach((el) => el.classList.add('is-icerde'));
  else {
    const io = new IntersectionObserver((g) => g.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-icerde'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -12% 0px' });
    girenler.forEach((el) => io.observe(el));
  }

  // ---- Demolar: menu.html 'lk-basla' bekler; görünür olunca gönderilir, ekrandan çıkınca dinlenir
  const hazirMi = (f) => { try { const d = f.contentDocument; return !!(d && d.readyState === 'complete' && d.getElementById('lk-sahne')); } catch (e) { return false; } };
  const bekleyen = new Set();
  const gonder = (f) => { if (bekleyen.has(f) && hazirMi(f)) { bekleyen.delete(f); f.contentWindow.postMessage('lk-basla', '*'); } };
  setInterval(() => bekleyen.forEach(gonder), 500);
  const ana = kok.querySelector('.lk2-ana');
  const perde = kok.querySelector('.lk2-perde');
  let sayac = null;
  const perdeKalk = () => { clearTimeout(sayac); perde.classList.add('is-gitti'); bekleyen.add(ana); gonder(ana); };
  window.addEventListener('blur', () => { if (document.activeElement === ana) perdeKalk(); });
  if ('IntersectionObserver' in window) {
    const basla = new IntersectionObserver((g) => g.forEach((x) => {
      if (!x.isIntersecting) return;
      basla.unobserve(x.target);
      if (x.target === ana) sayac = setTimeout(perdeKalk, 1500);
      else { bekleyen.add(x.target); gonder(x.target); }
    }), { threshold: 0.5 });
    const dinlen = new IntersectionObserver((g) => g.forEach((x) => {
      x.target.style.visibility = x.isIntersecting ? '' : 'hidden';
      try { x.target.contentWindow.postMessage(x.isIntersecting ? 'lk-devam' : 'lk-dur', '*'); } catch (e) {}
    }), { rootMargin: '80px 0px' });
    kok.querySelectorAll('iframe').forEach((f) => { basla.observe(f); dinlen.observe(f); });
  } else perdeKalk();
})();
