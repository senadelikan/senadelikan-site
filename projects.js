/* Proje verileri: ana sayfa vitrini, arşiv (projects.html) ve vaka sayfası hepsi buradan beslenir.
 * Yeni proje eklemek için diziye bir nesne eklemen yeterli.
 * featured: true olanlar ana sayfadaki vitrinde de görünür; arşivde hepsi listelenir.
 * art.img varsa kart ve kapakta gerçek görsel, yoksa yer tutucu taslak (art.mock) çizilir.
 * Dürüst metin: ölçülmemiş sonuç ya da gerçek olmayan alıntı yazma. */

// [[...]] ile işaretli metin Sena'nın dolduracağı yerdir: sayfada limon bir not olarak görünür
window.fillText = (s) => String(s ?? '—').replace(/\[\[(.+?)\]\]/g,
  `<span class="todo"><span class="todo__tag">${t('todo', 'Sena dolduracak')}</span> $1</span>`);

// Sticker'lar: concept (lime yıldız, "Concept design") ve print (pembe oval rozet + lime patlama, "Print design").
// p.concept = true → concept; p.tag = 'print' → print. Yerini kullanan yer belirler (vaka başlığı, proje kartı).
const STAR = 'M50.0,2.0L60.4,11.4L74.0,8.4L78.3,21.7L91.6,26.0L88.6,39.6L98.0,50.0L88.6,60.4L91.6,74.0L78.3,78.3L74.0,91.6L60.4,88.6L50.0,98.0L39.6,88.6L26.0,91.6L21.7,78.3L8.4,74.0L11.4,60.4L2.0,50.0L11.4,39.6L8.4,26.0L21.7,21.7L26.0,8.4L39.6,11.4Z';
const BURST = 'M143.2,45.2L131.6,50.3L141.7,58.6L120.2,61.3L126.4,72.3L107.9,71.3L99.6,85.0L88.6,72.8L76.1,82.8L62.7,72.6L46.6,78.8L48.9,66.8L26.3,67.0L32.5,56.8L13.4,52.3L27.9,45.7L17.5,36.4L32.0,35.4L25.1,26.5L45.0,24.6L50.3,11.2L64.3,19.4L75.6,8.2L86.1,17.4L102.8,8.2L104.5,20.8L121.1,17.9L118.6,27.8L137.2,29.3L128.8,41.4Z'; // oval rozetin içindeki dişli patlama, 160×92
window.conceptTagHTML = (label = 'Concept<br>design') => '<span class="concept-tag" lang="en">'
  + `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${STAR}"/></svg>`
  + `<span>${label}</span></span>`;
window.printTagHTML = () => '<span class="concept-tag concept-tag--print" lang="en">'
  + '<svg viewBox="0 0 160 92" aria-hidden="true">'
  + '<ellipse class="print-tag__oval" cx="80" cy="46" rx="78" ry="44"/>'
  + `<path class="print-tag__burst" d="${BURST}"/></svg>`
  + '<span>Print<br>design</span></span>';
// p.conceptLabel: yıldızın içindeki yazı (iki kısa satır, <br> ile); yoksa "Concept design"
window.tagHTML = (p) => (p.concept ? window.conceptTagHTML(p.conceptLabel) : p.tag === 'print' ? window.printTagHTML() : '');

// Vaka künyesindeki araç logoları (Simple Icons, tek renk): sayfanın mürekkep rengini alır (currentColor).
// tools metnindeki her ad buradaki anahtarla eşleşirse logosuyla, eşleşmezse yalnız adıyla görünür.
window.TOOL_ICONS = {
  Figma: 'M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z',
  Illustrator: 'M10.53 10.73c-.1-.31-.19-.61-.29-.92-.1-.31-.19-.6-.27-.89-.08-.28-.15-.54-.22-.78h-.02c-.09.43-.2.86-.34 1.29-.15.48-.3.98-.46 1.48-.14.51-.29.98-.44 1.4h2.54c-.06-.211-.14-.46-.23-.721-.09-.269-.18-.559-.27-.859zM19.75.3H4.25C1.9.3 0 2.2 0 4.55v14.9c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zM14.7 16.83h-2.091c-.069.01-.139-.04-.159-.11l-.82-2.38H7.91l-.76 2.35c-.02.09-.1.15-.19.141H5.08c-.11 0-.14-.061-.11-.18L8.19 7.38c.03-.1.06-.21.1-.33.04-.21.06-.43.06-.65-.01-.05.03-.1.08-.11h2.59c.08 0 .12.03.13.08l3.65 10.3c.03.109 0 .16-.1.16zm3.4-.15c0 .11-.039.16-.129.16H16.01c-.1 0-.15-.061-.15-.16v-7.7c0-.1.041-.14.131-.14h1.98c.09 0 .129.05.129.14v7.7zm-.209-9.03c-.231.24-.571.37-.911.35-.33.01-.65-.12-.891-.35-.23-.25-.35-.58-.34-.92-.01-.34.12-.66.359-.89.242-.23.562-.35.892-.35.391 0 .689.12.91.35.22.24.34.56.33.89.01.34-.11.67-.349.92z',
  InDesign: 'M4.25.3C1.9.3 0 2.2 0 4.55v14.9c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zm11.31 5.13h2.03c.05-.01.09.03.1.07v9.54c0 .18.01.38.02.6.02.21.03.41.04.58 0 .07-.03.13-.1.16-.52.22-1.07.38-1.63.48-.5.09-1.02.14-1.54.14-.74.01-1.48-.14-2.15-.45-.63-.29-1.15-.77-1.51-1.36-.37-.61-.55-1.37-.55-2.28-.01-.74.18-1.47.55-2.11.38-.65.93-1.19 1.59-1.55.7-.39 1.54-.58 2.53-.58.05 0 .12 0 .21.01s.19.01.31.02V5.54c0-.07.03-.11.1-.11zm-8.93.86h1.95c.06-.01.12.03.13.1.01.01.01.02.01.03v10.26c0 .11-.05.16-.14.16H6.62c-.09 0-.13-.05-.13-.16V6.42c0-.09.05-.13.14-.13zm8.23 4.24c-.39 0-.78.08-1.13.26-.34.17-.63.42-.85.74-.22.32-.33.75-.33 1.27-.01.35.05.7.17 1.03.1.27.25.51.45.71.19.18.42.32.68.4.27.09.55.13.83.13.15 0 .29-.01.42-.02.13.01.25-.01.36-.05v-4.4c-.09-.02-.18-.04-.27-.05-.11-.01-.22-.02-.33-.02z',
  Photoshop: 'M9.85 8.42c-.37-.15-.77-.21-1.18-.2-.26 0-.49 0-.68.01-.2-.01-.34 0-.41.01v3.36c.14.01.27.02.39.02h.53c.39 0 .78-.06 1.15-.18.32-.09.6-.28.82-.53.21-.25.31-.59.31-1.03.01-.31-.07-.62-.23-.89-.17-.26-.41-.46-.7-.57zM19.75.3H4.25C1.9.3 0 2.2 0 4.55v14.899c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zm-7.391 11.65c-.399.56-.959.98-1.609 1.22-.68.25-1.43.34-2.25.34-.24 0-.4 0-.5-.01s-.24-.01-.43-.01v3.209c.01.07-.04.131-.11.141H5.52c-.08 0-.12-.041-.12-.131V6.42c0-.07.03-.11.1-.11.17 0 .33 0 .56-.01.24-.01.49-.01.76-.02s.56-.01.87-.02c.31-.01.61-.01.91-.01.82 0 1.5.1 2.06.31.5.17.96.45 1.34.82.32.32.57.71.73 1.14.149.42.229.85.229 1.3.001.86-.199 1.57-.6 2.13zm7.091 3.89c-.28.4-.671.709-1.12.891-.49.209-1.09.318-1.811.318-.459 0-.91-.039-1.359-.129-.35-.061-.7-.17-1.02-.32-.07-.039-.121-.109-.111-.189v-1.74c0-.029.011-.07.041-.09.029-.02.06-.01.09.01.39.23.8.391 1.24.49.379.1.779.15 1.18.15.38 0 .65-.051.83-.141.16-.07.27-.24.27-.42 0-.141-.08-.27-.24-.4-.16-.129-.489-.279-.979-.471-.51-.18-.979-.42-1.42-.719-.31-.221-.569-.51-.761-.85-.159-.32-.239-.67-.229-1.021 0-.43.12-.84.341-1.21.25-.4.619-.72 1.049-.92.469-.239 1.059-.349 1.769-.349.41 0 .83.03 1.24.09.3.04.59.12.86.23.039.01.08.05.1.09.01.04.02.08.02.12v1.63c0 .04-.02.08-.05.1-.09.02-.14.02-.18 0-.3-.16-.62-.27-.96-.34-.37-.08-.74-.13-1.12-.13-.2-.01-.41.02-.601.07-.129.03-.24.1-.31.2-.05.08-.08.18-.08.27s.04.18.101.26c.09.11.209.2.34.27.229.12.47.23.709.33.541.18 1.061.43 1.541.73.33.209.6.49.789.83.16.318.24.67.23 1.029.011.471-.129.94-.389 1.331z',
  // Clip Studio Paint Simple Icons'ta yok; Arcticons setinin çizgi ikonu (48×48, kontur). stroke: true → dolgu yerine çizgiyle çizilir
  'Clip Studio Paint': { d: 'm26.652 42.5l-4.672-7.023l13.044-6.682c6.388-3.273 8.324-10.803 4.322-16.819S26.922 3.737 20.533 7.01l-10.6 5.43c-3.354 1.718-4.37 5.671-2.27 8.83c2.101 3.157 6.523 4.324 9.877 2.606l9.395-4.813', viewBox: '0 0 48 48', stroke: true },
  Claude: 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z',
  ChatGPT: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',
};
window.toolsHTML = (tools) => '<ul class="tool-list">' + String(tools).split(',').map((s) => s.trim()).map((name) => {
  const ic = window.TOOL_ICONS[name];
  const icon = !ic ? '' : typeof ic === 'string'
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic}"/></svg>`
    : `<svg viewBox="${ic.viewBox || '0 0 24 24'}" class="${ic.stroke ? 'is-stroke' : ''}" aria-hidden="true"><path d="${ic.d}"/></svg>`;
  return `<li>${icon}<span lang="en">${name}</span></li>`;
}).join('') + '</ul>';

window.CATEGORIES = {
  uiux: 'UI/UX',
  product: 'Product',
  concept: L('Kişisel konsept', 'Personal concept'),
  print: L('Baskı / Editoryal', 'Print / Editorial'),
};

window.PROJECTS = [
  {
    // 27 Kasım 2026'da gizli sayfa olarak girdi; 30 Kasım'da vitrine 1 numara olarak çıktı (Sena).
    // hidden: true yapılırsa yine gizlenir (vitrin, arşiv, sayaç ve "sonraki proje" dışında kalır, noindex).
    slug: 'lanternkeeper',
    title: 'Lanternkeeper',
    hidden: false,
    featured: true,
    category: 'concept',
    year: 2026,
    role: L('UI/UX, illüstrasyon', 'UI/UX, illustration'),
    tools: 'Clip Studio Paint, Photoshop, Figma, Claude, ChatGPT',
    // [[...]] Sena onaylayacak: taslak metin
    summary: L('Bir PC (Steam) oyunu için elle çizilmiş açılış menüsü: tabela, süzülen yapraklar, klavye ve controller desteği.',
      'A hand-drawn title menu for a PC (Steam) game: a signpost, drifting leaves, keyboard and controller support.'),
    heroSummary: false, // başlık altında özet yok (Sena, 27 Kasım 2026)
    // Alıntı yok: yerine kapaktaki slogan
    quote: { text: 'Find the spirits. Light their lanterns.', by: 'Lanternkeeper', lang: 'en' },
    art: { bg: '#FBE9C1', img: 'assets/projects/lanternkeeper/cover-baski.jpg?v=2' }, // 22 Aralık: vaka sayfasının açılış baskısından kırpım (art/kitap-opening/baski/acilis-serit-1-2x.webp, sağ 1707x1334, yalnızca kırpıldı ve küçültüldü). Eski kapak cover.jpg?v=9: kapak: Sena'nın çizdiği kart.png (elma kız içinde) + etiket, ad, slogan; /Users/mac/Projects/lanternkeeper/art/kapak/cover.html, tools/snap.swift ile 600×469 → 1200
    concept: true,
    conceptLabel: 'Game UI<br>concept', // yıldızda oyun tasarımı yazsın (Sena, 27 Kasım 2026)
    caseCover: false,
    link: null,
    case: [], // bölümler story-lanternkeeper.js'te
  },
  {
    slug: 'wholly',
    title: 'Wholly',
    featured: true,
    category: 'concept',
    year: 2026,
    role: L('Marka, UX/UI', 'Brand, UX/UI'),
    tools: 'Figma, Illustrator, Claude',
    summary: L('Tariflerini tek yerde topla, haftanın menüsünü seç; malzemelerin hepsi tek bir alışveriş listesinde buluşsun.',
      'Collect your recipes in one place and pick the week’s menu; all the ingredients come together on one shopping list.'),
    // Paylaşım önizlemesi (og:description); yoksa summary kullanılır. Proje sayfalarını tools/case-pages.js üretir.
    ogDescription: 'Wholly: tarifleri tek yerde toplamak, seçmek, alışveriş yapmak ve pişirmek için kişisel bir mobil uygulama konsepti.',
    // Alıntı yok: yerine uygulamanın kendi sloganı
    quote: { text: 'collect. choose. shop. cook.', by: 'Wholly', lang: 'en' },
    art: { bg: '#2448C4', img: 'assets/projects/wholly/cover.jpg' },
    logo: 'assets/projects/wholly/brand/wholly-logo.svg', // başlıkta adın yerine logo
    concept: true, // gerçek değil, kişisel konsept: logonun yanında "Concept design" sticker
    caseCover: false, // vaka sayfasında kapak görseli yok; kartlarda kalır
    link: null, // proje bağlantısı yok; Behance hesabı ana sayfanın altında
    // [[...]] Sena'nın dolduracağı yerdir, sayfada limon notla görünür.
    // Görsellerin içindeki yazılar İngilizce (Behance'ten).
    case: [], // bütün vaka bölümleri story-wholly.js'te
  },
  {
    slug: 'wereply',
    title: 'WeReply',
    featured: true,
    category: 'uiux',
    year: '2024–2026',
    caseYear: L('2024 staj<br>2026 <span lang="en">concept design</span>', '2024 internship<br>2026 concept design'), // vaka künyesinde iki satır; arşiv ve sıralama year'ı kullanır
    role: L('UI/UX tasarım', 'UI/UX design'),
    tools: 'Figma, Claude',
    // Taslak metin: case-study.md'den; Sena metinleri yeniden yazacak
    summary: L('Bir araştırma katılım uygulamasında anket akışının yeniden tasarımı. YouReply stajımda başladığım, uygulanmamış bir konsept.',
      'Redesign of the survey flow in a research-participation app. Concept work from my internship at YouReply, not shipped.'),
    // Alıntı yok: yerine kapaktaki slogan
    quote: { text: 'Find. Answer. Get paid.', by: 'WeReply', lang: 'en' },
    art: { bg: '#303C3C', img: 'assets/projects/wereply/cover.jpg?v=3' }, // kapak: /Users/mac/Projects/wereply/cover/cover.html'in Moss renkleriyle kopyası, tools/snap.swift ile 600×469 @1 → 1200×938
    concept: true, // YouReply bu tasarımları kullanmadı
    caseCover: false,
    link: null,
    case: [], // bütün vaka bölümleri story-wereply.js'te
  },
  {
    slug: 'doga-guncesi',
    title: 'Doğa Güncesi',
    featured: true,
    category: 'print',
    year: 2026,
    role: L('Tasarım ve dizgi', 'Design and typesetting'),
    tools: 'InDesign, Illustrator, Claude',
    // Gerçek iş: KAGED / DAFI için 78 sayfalık A5 doğa gözlem rehberi; metin yazara ait, tasarım ve dizgi Sena'nın. Baskı aşamasında (2 Kasım 2026).
    summary: L('KAGED / DAFI için 78 sayfalık, A5 bir doğa gözlem rehberi: dört ekosistem, dört renk paleti, gözlem formları. Kitabın tamamı InDesign script’leriyle kuruldu; baskı aşamasında.',
      'A 78-page A5 nature observation guide for KAGED / DAFI: four ecosystems, four palettes, observation forms. The whole book is built with InDesign scripts; now going to print.'),
    // Alıntı yok: yerine kitabın alt başlığı
    quote: { text: 'Gözlemle · Keşfet · Kaydet', by: 'Doğa Güncesi', lang: 'tr' },
    art: { bg: '#FFFFFF', img: 'assets/projects/doga-guncesi/cover.jpg?v=4' }, // kapak düzeninin 4:3 uyarlaması (Poppins + kapak illüstrasyonu), 1200×938; sol üst etiket covers/doga-guncesi/cover.html ile eklendi (30 Kasım 2026)
    heroSummary: false, // başlık altındaki özet kaldırıldı (Sena, 2 Kasım 2026); Kitap bölümünün girişi yeterli
    tag: 'print', // konsept değil, gerçek iş: "Print design" mührü
    caseCover: false,
    link: null,
    case: [], // vaka bölümleri story-doga-guncesi.js'te (2. adım)
  },
];
