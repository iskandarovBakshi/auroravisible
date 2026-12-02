import type { Locale } from './locales';
import type { Messages } from './types';

/**
 * Standalone copy of every catalog's notFound strings. The 404 boundary
 * is a client component (it derives the locale from the pathname, since
 * not-found boundaries get no params and request APIs like headers()
 * would drag the whole [locale] tree out of static rendering), and it
 * must not pull the full catalogs into the client bundle.
 * tests/unit/notFoundCopy.test.ts keeps this in sync with the catalogs.
 */
export const NOT_FOUND_COPY: Record<Locale, Messages['notFound']> = {
  en: {
    title: 'That page is dark',
    body: { pre: 'Nothing lives at this address. Try the ', link: 'tonight board', post: ' — it lists every destination this site covers.' },
  },
  de: {
    title: 'Diese Seite liegt im Dunkeln',
    body: {
      pre: 'Unter dieser Adresse wohnt nichts. Versuch das ',
      link: 'Board für heute Nacht',
      post: ' — es listet jedes Reiseziel dieser Seite.',
    },
  },
  fr: {
    title: 'Cette page est dans le noir',
    body: { pre: 'Rien n’habite à cette adresse. Essayez le ', link: 'tableau du soir', post: ' — il liste toutes les destinations du site.' },
  },
  es: {
    title: 'Esta página está a oscuras',
    body: { pre: 'Nada vive en esta dirección. Prueba el ', link: 'tablero de esta noche', post: ': lista todos los destinos del sitio.' },
  },
  ru: {
    title: 'Эта страница в темноте',
    body: { pre: 'По этому адресу ничего не живёт. Загляните на ', link: 'ночную доску', post: ' — там все направления сайта.' },
  },
  tr: {
    title: 'Bu sayfa karanlıkta',
    body: { pre: 'Bu adreste bir şey yaşamıyor. Şunu dene: ', link: 'bu gecenin tablosu', post: ' — sitedeki tüm destinasyonları listeler.' },
  },
  az: {
    title: 'Bu səhifə qaranlıqdadır',
    body: { pre: 'Bu ünvanda heç nə yaşamır. Bunu yoxlayın: ', link: 'bu gecənin lövhəsi', post: ' — saytdakı bütün istiqamətləri sadalayır.' },
  },
  ja: {
    title: 'このページは真っ暗です',
    body: { pre: 'このアドレスには何もありません。', link: '今夜のボード', post: 'をどうぞ——このサイトが扱う全地点が並んでいます。' },
  },
  zh: {
    title: '这个页面一片漆黑',
    body: { pre: '这个地址上什么都没有。试试', link: '今晚榜单', post: '——那里列出了本站覆盖的所有目的地。' },
  },
  ar: {
    title: 'هذه الصفحة مظلمة',
    body: { pre: 'لا شيء على هذا العنوان. جرّب ', link: 'لوحة الليلة', post: ' — فهي تسرد كل وجهة يغطيها هذا الموقع.' },
  },
  'zh-Hant': {
    title: '這一頁一片漆黑',
    body: { pre: '這個網址上什麼都沒有。試試', link: '今晚榜單', post: '——那裡列出了本站涵蓋的所有目的地。' },
  },
  ko: {
    title: '이 페이지는 캄캄합니다',
    body: { pre: '이 주소에는 아무것도 없습니다. ', link: '오늘 밤 보드', post: '를 둘러보세요 — 이 사이트가 다루는 모든 지역이 정리되어 있습니다.' },
  },
  th: {
    title: 'หน้านี้มืดสนิท',
    body: { pre: 'ไม่มีอะไรอยู่ที่ที่อยู่นี้ ลองดู', link: 'กระดานคืนนี้', post: ' — ที่นั่นรวมทุกจุดหมายที่เว็บไซต์นี้ครอบคลุม' },
  },
  id: {
    title: 'Halaman ini gelap gulita',
    body: {
      pre: 'Tidak ada apa-apa di alamat ini. Coba ',
      link: 'papan malam ini',
      post: ' — di sana tercantum semua destinasi yang dicakup situs ini.',
    },
  },
  hi: {
    title: 'यह पृष्ठ अँधेरे में है',
    body: { pre: 'इस पते पर कुछ नहीं रहता। ', link: 'आज रात का बोर्ड', post: ' आज़माएँ — उस पर इस साइट का हर गंतव्य सूचीबद्ध है।' },
  },
  pt: {
    title: 'Esta página está no escuro',
    body: { pre: 'Nada vive neste endereço. Tente o ', link: 'quadro desta noite', post: ' — ele lista todos os destinos que este site cobre.' },
  },
  it: {
    title: 'Questa pagina è al buio',
    body: { pre: 'A questo indirizzo non vive nulla. Prova la ', link: 'classifica di stanotte', post: ' — elenca tutte le destinazioni coperte da questo sito.' },
  },
};
