/* =====================================================
   MANGAVERSE — app.js
   Uses MangaDex API (free, no key required)
   https://api.mangadex.org
   ===================================================== */

'use strict';

// =====================================================
// 1. CONFIG
// =====================================================
const MANGA_API  = '/api';
const COVER_CDN  = 'https://uploads.mangadex.org/covers';

const GENRES = [
  { id:'391b0423-d847-456f-aff0-8b0cfc03066b', en:'Action',       ar:'أكشن'           },
  { id:'87cc87cd-a395-47af-b27a-93258283bbc6', en:'Adventure',    ar:'مغامرة'          },
  { id:'4d32cc48-9f00-4cca-9b5a-a839f0764984', en:'Comedy',       ar:'كوميدي'          },
  { id:'b9af3a63-f058-46de-a9a0-e0c13906197a', en:'Drama',        ar:'دراما'           },
  { id:'cdc58593-87dd-415e-bbc0-2ec27bf404cc', en:'Fantasy',      ar:'خيال'            },
  { id:'cdad7e68-1419-41dd-bdce-27753074a640', en:'Horror',       ar:'رعب'             },
  { id:'423e2eae-a7a2-4a8b-ac03-a8351462d71d', en:'Romance',      ar:'رومانسي'         },
  { id:'256c8bd9-4904-4360-bf4f-508a76d67183', en:'Sci-Fi',       ar:'خيال علمي'       },
  { id:'e5301a23-ebd9-49dd-a0cb-2add944c7fe9', en:'Slice of Life',ar:'شريحة الحياة'    },
  { id:'eabc5b4c-6aff-42f3-b657-3e90cbd00b75', en:'Supernatural', ar:'خارق للطبيعة'   },
  { id:'ace04997-f6bd-436e-b261-779182193d3d', en:'Isekai',       ar:'إيسيكاي'         },
  { id:'07251805-a27e-4d59-b488-f0bfbec15168', en:'Thriller',     ar:'إثارة'           },
  { id:'69964a64-2f90-4d33-beeb-e3d1177d9590', en:'Sports',       ar:'رياضة'           },
  { id:'36fd93ea-e8b8-4fb5-a7dc-6c9a0a4d6e47', en:'Psychological',ar:'نفسي'            },
  { id:'caaa44eb-cd40-4177-b930-79d3ef2afe87', en:'School Life',  ar:'حياة مدرسية'     },
];

// =====================================================
// 2. TRANSLATIONS
// =====================================================
const LANG = {
  en: {
    home:'Home', favorites:'Favorites', history:'History', loading:'Loading…',
    search:'Search manga…', allGenres:'All Genres', popular:'Popular Manga',
    loadMore:'Load More', chapters:'Chapters', addFav:'Add to Favorites',
    rmFav:'Remove Favorite', login:'Login', register:'Register', logout:'Logout',
    username:'Username', password:'Password', confirmPw:'Confirm Password',
    noChapters:'No English chapters available', chapter:'Chapter',
    noDesc:'No description available', continueReading:'Continue Reading',
    startReading:'Start Reading', noFav:'No favorites yet', noHist:'No reading history',
    back:'Back', page:'Page', of:'of', welcome:'Welcome Back',
    registerTitle:'Create Account', loginBtn:'Sign In', registerBtn:'Create Account',
    noAccount:"Don't have an account?", hasAccount:'Already have an account?',
    usernameTaken:'Username already taken', invalidCreds:'Wrong username or password',
    pwMismatch:'Passwords do not match', fillAll:'Please fill all fields',
    loggedIn:'Logged in!', loggedOut:'Logged out', registered:'Account created!',
    favAdded:'Added to favorites ❤️', favRemoved:'Removed from favorites',
    histCleared:'History cleared', clearHist:'Clear History',
    readMore:'Read more', readLess:'Read less', sortAsc:'Ascending', sortDesc:'Descending',
    scrollMode:'Scroll', pageMode:'Pages', prevCh:'Prev Chapter', nextCh:'Next Chapter',
    ongoing:'Ongoing', completed:'Completed', hiatus:'Hiatus', cancelled:'Cancelled',
    status:'Status', author:'Author', artist:'Artist', year:'Year',
    heroTitle:'Read Manga', heroSub:'ONLINE',
    heroDesc:'Discover thousands of manga. Save favorites and track your progress — free, forever.',
    loginToSave:'Please login to save favorites', authSub:'Sign in to save favorites & track progress',
    error:'Something went wrong. Please try again.', noResults:'No manga found',
  },
  ar: {
    home:'الرئيسية', favorites:'المفضلة', history:'السجل', loading:'جارٍ التحميل…',
    search:'ابحث عن مانجا…', allGenres:'كل التصنيفات', popular:'المانجا الشائعة',
    loadMore:'تحميل المزيد', chapters:'الفصول', addFav:'إضافة للمفضلة',
    rmFav:'إزالة من المفضلة', login:'تسجيل الدخول', register:'إنشاء حساب',
    logout:'تسجيل الخروج', username:'اسم المستخدم', password:'كلمة المرور',
    confirmPw:'تأكيد كلمة المرور', noChapters:'لا توجد فصول باللغة الإنجليزية',
    chapter:'فصل', noDesc:'لا يوجد وصف', continueReading:'متابعة القراءة',
    startReading:'ابدأ القراءة', noFav:'لا توجد مفضلة بعد', noHist:'لا يوجد سجل قراءة',
    back:'رجوع', page:'صفحة', of:'من', welcome:'مرحباً بعودتك',
    registerTitle:'إنشاء حساب', loginBtn:'دخول', registerBtn:'إنشاء الحساب',
    noAccount:'ليس لديك حساب؟', hasAccount:'لديك حساب؟',
    usernameTaken:'اسم المستخدم محجوز', invalidCreds:'اسم المستخدم أو كلمة المرور غلط',
    pwMismatch:'كلمتا المرور غير متطابقتان', fillAll:'يرجى ملء جميع الحقول',
    loggedIn:'تم تسجيل الدخول!', loggedOut:'تم تسجيل الخروج', registered:'تم إنشاء الحساب!',
    favAdded:'أضيف للمفضلة ❤️', favRemoved:'أزيل من المفضلة',
    histCleared:'تم مسح السجل', clearHist:'مسح السجل',
    readMore:'اقرأ المزيد', readLess:'أقل', sortAsc:'تصاعدي', sortDesc:'تنازلي',
    scrollMode:'تمرير', pageMode:'صفحات', prevCh:'الفصل السابق', nextCh:'الفصل التالي',
    ongoing:'مستمر', completed:'مكتمل', hiatus:'متوقف', cancelled:'ملغي',
    status:'الحالة', author:'المؤلف', artist:'الرسام', year:'السنة',
    heroTitle:'اقرأ المانجا', heroSub:'أونلاين',
    heroDesc:'اكتشف آلاف عناوين المانجا. احفظ مفضلتك وتتبع قراءتك — مجاناً.',
    loginToSave:'سجّل الدخول لحفظ المفضلة', authSub:'سجّل الدخول لحفظ المفضلة وتتبع القراءة',
    error:'حدث خطأ، يرجى المحاولة مجدداً.', noResults:'لم يتم العثور على مانجا',
  }
};

// =====================================================
// 3. STATE
// =====================================================
const State = {
  theme:    localStorage.getItem('mv_theme')  || 'dark',
  lang:     localStorage.getItem('mv_lang')   || 'en',
  view:     'home',
  user:     JSON.parse(localStorage.getItem('mv_user') || 'null'),

  // home / search
  mangaList:    [],
  page:         0,
  searchQuery:  '',
  genre:        '',
  hasMore:      true,

  // detail
  manga:        null,
  chapters:     [],
  chSort:       'asc',
  descExpanded: false,

  // reader
  chapterObj:   null,
  readerData:   null,     // { baseUrl, hash, files[] }
  readerMode:   'scroll', // 'scroll' | 'page'
  pageIndex:    0,
};

function t(k) { return (LANG[State.lang] || LANG.en)[k] || k; }

// =====================================================
// 4. MangaDex API
// =====================================================
const API = {

  async get(path) {
    const res = await fetch(MANGA_API + path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  },

  /* Build manga listing URL */
  listUrl(query, genre, offset) {
    const p = new URLSearchParams();
    p.set('limit', '20');
    p.set('offset', String(offset));
    p.append('includes[]', 'cover_art');
    p.append('contentRating[]', 'safe');
    p.append('contentRating[]', 'suggestive');
    p.append('order[followedCount]', 'desc');
    if (query) p.set('title', query);
    if (genre) p.append('includedTags[]', genre);
    return '/manga?' + p.toString();
  },

  async getMangaList(query = '', genre = '', page = 0) {
    const offset = page * 20;
    const data   = await this.get(this.listUrl(query, genre, offset));
    return data.data || [];
  },

  async getManga(id) {
    const data = await this.get(`/manga/${id}?includes[]=cover_art&includes[]=author&includes[]=artist`);
    return data.data;
  },

  async getChapters(mangaId, sort = 'asc') {
    const p = new URLSearchParams();
    p.append('translatedLanguage[]', 'en');
    p.append('translatedLanguage[]', 'es-la');
    p.append('translatedLanguage[]', 'fr');
    p.append('translatedLanguage[]', 'ar');
    p.set('order[chapter]', sort);
    p.set('limit', '500');
    p.set('offset', '0');
    const data = await this.get(`/manga/${mangaId}/feed?${p.toString()}`);
    return data.data || [];
  },

  async getPages(chapterId) {
    const data = await this.get(`/at-home/server/${chapterId}`);
    return {
      baseUrl: data.baseUrl,
      hash:    data.chapter.hash,
      files:   data.chapter.data,        // full quality
    };
  },

  /* Helper: get cover image URL */
  coverUrl(manga) {
    const rel = (manga.relationships || []).find(r => r.type === 'cover_art');
    if (!rel || !rel.attributes) return null;
    return `${COVER_CDN}/${manga.id}/${rel.attributes.fileName}.512.jpg`;
  },

  /* Helper: get best title */
  title(manga) {
    const t = manga.attributes.title;
    return t.en || t['ja-ro'] || t.ja || Object.values(t)[0] || 'Untitled';
  },

  /* Helper: get description */
  description(manga) {
    const d = manga.attributes.description || {};
    return d.en || d['ja-ro'] || Object.values(d)[0] || '';
  },

  /* Helper: get author name */
  author(manga) {
    const r = (manga.relationships || []).find(r => r.type === 'author');
    return r?.attributes?.name || '';
  },

  /* Helper: get artist name */
  artist(manga) {
    const r = (manga.relationships || []).find(r => r.type === 'artist');
    return r?.attributes?.name || '';
  },

  /* Helper: get tag names (first 4) */
  tags(manga) {
    return (manga.attributes.tags || [])
      .slice(0, 5)
      .map(tag => tag.attributes?.name?.en || '');
  },
};

// =====================================================
// 5. AUTH  (localStorage — no server needed)
// =====================================================
function hashPw(s) {
  let h = 5381;
  for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
  return h.toString(16);
}

const Auth = {
  register(username, password) {
    const users = JSON.parse(localStorage.getItem('mv_users') || '[]');
    if (users.find(u => u.n === username)) return { err: 'usernameTaken' };
    users.push({ n: username, p: hashPw(password) });
    localStorage.setItem('mv_users', JSON.stringify(users));
    this._setUser(username);
    return { ok: true };
  },
  login(username, password) {
    const users = JSON.parse(localStorage.getItem('mv_users') || '[]');
    if (!users.find(u => u.n === username && u.p === hashPw(password)))
      return { err: 'invalidCreds' };
    this._setUser(username);
    return { ok: true };
  },
  logout() {
    localStorage.removeItem('mv_user');
    State.user = null;
  },
  _setUser(name) {
    const u = { name };
    localStorage.setItem('mv_user', JSON.stringify(u));
    State.user = u;
  },
};

// =====================================================
// 6. STORAGE  (favorites & reading history)
// =====================================================
function storageKey(base) {
  return State.user ? `${base}_${State.user.name}` : base;
}

const Store = {
  // -- Favorites --
  getFavs()       { return JSON.parse(localStorage.getItem(storageKey('mv_fav')) || '[]'); },
  isFav(id)       { return this.getFavs().some(f => f.id === id); },
  addFav(manga)   {
    const favs = this.getFavs();
    if (!favs.find(f => f.id === manga.id)) {
      favs.unshift({ id: manga.id, title: API.title(manga), cover: API.coverUrl(manga) });
      localStorage.setItem(storageKey('mv_fav'), JSON.stringify(favs));
    }
  },
  removeFav(id)   {
    const favs = this.getFavs().filter(f => f.id !== id);
    localStorage.setItem(storageKey('mv_fav'), JSON.stringify(favs));
  },

  // -- History --
  getHist()       { return JSON.parse(localStorage.getItem(storageKey('mv_hist')) || '[]'); },
  addHist(manga, chapter) {
    let hist = this.getHist().filter(h => h.cid !== chapter.id);
    hist.unshift({
      mid:   manga.id,
      cid:   chapter.id,
      mt:    API.title(manga),
      mc:    API.coverUrl(manga),
      cn:    chapter.attributes.chapter,
      ct:    chapter.attributes.title || '',
      date:  Date.now(),
    });
    localStorage.setItem(storageKey('mv_hist'), JSON.stringify(hist.slice(0, 60)));
  },
  removeHist(cid) {
    const h = this.getHist().filter(h => h.cid !== cid);
    localStorage.setItem(storageKey('mv_hist'), JSON.stringify(h));
  },
  clearHist()     { localStorage.setItem(storageKey('mv_hist'), '[]'); },

  // -- Read chapters --
  getRead()       { return JSON.parse(localStorage.getItem(storageKey('mv_read')) || '[]'); },
  markRead(cid)   {
    const r = this.getRead();
    if (!r.includes(cid)) {
      r.push(cid);
      localStorage.setItem(storageKey('mv_read'), JSON.stringify(r));
    }
  },
};

// =====================================================
// 7. UTILITY HELPERS
// =====================================================
function esc(s) {
  return String(s || '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function timeAgo(ms) {
  const diff  = Date.now() - ms;
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (State.lang === 'ar') {
    if (days  > 30) return new Date(ms).toLocaleDateString('ar');
    if (days  > 0)  return `منذ ${days} يوم`;
    if (hours > 0)  return `منذ ${hours} ساعة`;
    return `منذ ${mins} دقيقة`;
  }
  if (days  > 30) return new Date(ms).toLocaleDateString();
  if (days  > 0)  return `${days}d ago`;
  if (hours > 0)  return `${hours}h ago`;
  return `${mins}m ago`;
}

function fmtDate(str) {
  if (!str) return '';
  return new Date(str).toLocaleDateString(State.lang === 'ar' ? 'ar' : 'en-US', { year:'numeric', month:'short', day:'numeric' });
}

const statusClass = { ongoing:'s-ongoing', completed:'s-completed', hiatus:'s-hiatus', cancelled:'s-cancelled' };

// =====================================================
// 8. RENDERERS
// =====================================================

function cardHTML(manga) {
  const cover  = API.coverUrl(manga);
  const title  = API.title(manga);
  const tags   = API.tags(manga).slice(0, 2);
  const status = manga.attributes.status || '';
  const sCls   = statusClass[status] || 's-ongoing';
  const sLbl   = t(status) || status;

  return `
    <div class="manga-card" onclick="App.navManga('${manga.id}')">
      <div class="card-cover-wrap">
        ${cover
          ? `<img class="card-cover" src="${esc(cover)}" alt="${esc(title)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
          : ''}
        <div class="card-cover-placeholder" style="${cover ? 'display:none' : ''}">📖</div>
      </div>
      ${status ? `<span class="status-badge ${sCls}">${esc(sLbl)}</span>` : ''}
      <div class="card-body">
        <div class="card-title">${esc(title)}</div>
        <div class="card-tags">
          ${tags.map(tg => `<span class="tag">${esc(tg)}</span>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderHome() {
  const grid = State.mangaList.map(cardHTML).join('');
  return `
    <div class="page">
      <!-- Hero banner -->
      <div class="hero">
        <div class="hero-content">
          <div class="hero-eyebrow">#1 FREE MANGA READER</div>
          <div class="hero-title">${esc(t('heroTitle'))} <span>${esc(t('heroSub'))}</span></div>
          <p class="hero-desc">${esc(t('heroDesc'))}</p>
          <div class="hero-stats">
            <div><div class="hero-stat-num">50K+</div><div class="hero-stat-lbl">Manga</div></div>
            <div><div class="hero-stat-num">500K+</div><div class="hero-stat-lbl">Chapters</div></div>
            <div><div class="hero-stat-num">100%</div><div class="hero-stat-lbl">Free</div></div>
          </div>
          <button class="btn btn-primary btn-lg" onclick="document.getElementById('search-input').focus()">
            <i class="fa fa-search"></i> ${t('search')}
          </button>
        </div>
      </div>

      <!-- Manga grid -->
      <div class="section-head">
        <div class="section-title">${t(State.searchQuery ? 'search' : 'popular')}</div>
      </div>

      ${grid
        ? `<div class="manga-grid" id="manga-grid">${grid}</div>`
        : `<div class="empty-state"><i class="fa fa-search"></i><h3>${t('noResults')}</h3><p></p></div>`}

      ${State.hasMore && grid
        ? `<div class="load-more-wrap">
             <button class="btn btn-outline btn-lg" onclick="App.loadMore()">
               <i class="fa fa-plus"></i> ${t('loadMore')}
             </button>
           </div>`
        : ''}
    </div>`;
}

function renderMangaDetail() {
  const m      = State.manga;
  if (!m) return errorHTML();
  const cover  = API.coverUrl(m);
  const title  = API.title(m);
  const desc   = API.description(m) || t('noDesc');
  const author = API.author(m);
  const artist = API.artist(m);
  const year   = m.attributes.year || '';
  const status = m.attributes.status || '';
  const sCls   = statusClass[status] || 's-ongoing';
  const sLbl   = t(status) || status;
  const tags   = API.tags(m);
  const fav    = Store.isFav(m.id);
  const read   = Store.getRead();
  const hist   = Store.getHist().find(h => h.mid === m.id);
  const chs    = State.chapters;
  const firstCh= chs[0];

  return `
    <div class="page">
      <div class="detail-wrap">
        <button class="back-btn" onclick="App.navHome()">
          <i class="fa fa-arrow-left"></i> ${t('back')}
        </button>

        <!-- Hero -->
        <div class="detail-hero">
          <div>
            ${cover
              ? `<img class="detail-cover" src="${esc(cover)}" alt="${esc(title)}"
                   onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                 <div class="detail-cover-ph" style="display:none">📖</div>`
              : `<div class="detail-cover-ph">📖</div>`}
          </div>
          <div>
            <div class="detail-title">${esc(title)}</div>

            <div class="detail-meta">
              ${author ? `<span class="meta-chip"><i class="fa fa-pen-nib"></i>${esc(author)}</span>` : ''}
              ${artist && artist !== author ? `<span class="meta-chip"><i class="fa fa-palette"></i>${esc(artist)}</span>` : ''}
              ${year   ? `<span class="meta-chip"><i class="fa fa-calendar"></i>${year}</span>` : ''}
              ${status ? `<span class="status-badge ${sCls}" style="position:relative;top:auto;right:auto;left:auto;display:inline-flex">${esc(sLbl)}</span>` : ''}
            </div>

            <div class="detail-desc" id="detail-desc">
              ${esc(desc)}
              <div class="desc-fade" id="desc-fade"></div>
            </div>
            <button class="btn btn-ghost btn-sm" style="margin-bottom:16px" id="desc-toggle-btn"
              onclick="App.toggleDesc()">
              <i class="fa fa-chevron-down"></i> ${t('readMore')}
            </button>

            <div class="detail-tags">
              ${tags.map(tg => `<span class="tag">${esc(tg)}</span>`).join('')}
            </div>

            <div class="detail-actions">
              ${hist
                ? `<button class="btn btn-primary" onclick="App.readChapter('${hist.cid}')">
                     <i class="fa fa-play"></i> ${t('continueReading')}
                   </button>`
                : firstCh
                  ? `<button class="btn btn-primary" onclick="App.readChapter('${firstCh.id}')">
                       <i class="fa fa-play"></i> ${t('startReading')}
                     </button>`
                  : ''}
              <button class="btn ${fav ? 'btn-primary' : 'btn-outline'}" id="fav-btn"
                onclick="App.toggleFav()">
                <i class="fa fa-heart"></i> ${fav ? t('rmFav') : t('addFav')}
              </button>
            </div>
          </div>
        </div>

        <!-- Chapters -->
        <div class="chapters-wrap">
          <div class="chapters-head">
            <div>
              <div class="section-title" style="font-size:24px">${t('chapters')}</div>
              <div class="chapters-count">${chs.length} ${t('chapters')}</div>
            </div>
            <button class="sort-btn" onclick="App.toggleSort()">
              <i class="fa fa-sort-amount-${State.chSort === 'asc' ? 'up' : 'down'}"></i>
              ${State.chSort === 'asc' ? t('sortAsc') : t('sortDesc')}
            </button>
          </div>

          ${chs.length === 0
            ? `<div class="empty-state" style="padding:40px 0">
                 <i class="fa fa-book-open"></i>
                 <h3>${t('noChapters')}</h3>
               </div>`
            : `<div class="chapter-list">
                 ${chs.map(ch => {
                   const isRead = read.includes(ch.id);
                   const num    = ch.attributes.chapter ? `Ch.${ch.attributes.chapter}` : `${t('chapter')} ?`;
                   const ttl    = ch.attributes.title || '';
                   const date   = fmtDate(ch.attributes.publishAt);
                   return `
                     <div class="chapter-item ${isRead ? 'read-chapter' : ''}"
                          onclick="App.readChapter('${ch.id}')">
                       <span class="ch-num">${esc(num)}</span>
                       <span class="ch-title">${esc(ttl)}</span>
                       <span class="ch-date">${date}</span>
                       <i class="ch-icon fa fa-${isRead ? 'check-circle' : 'chevron-right'}"
                          style="color:${isRead ? 'var(--pr)' : 'var(--dim)'}"></i>
                     </div>`;
                 }).join('')}
               </div>`}
        </div>
      </div>
    </div>`;
}

function renderReader() {
  const ch   = State.chapterObj;
  const data = State.readerData;
  if (!ch || !data) return errorHTML();

  const title   = State.manga ? API.title(State.manga) : '';
  const chNum   = ch.attributes.chapter ? `Ch.${ch.attributes.chapter}` : t('chapter');
  const chs     = State.chapters;
  const idx     = chs.findIndex(c => c.id === ch.id);
  const prevCh  = idx > 0 ? chs[idx - 1] : null;
  const nextCh  = idx >= 0 && idx < chs.length - 1 ? chs[idx + 1] : null;
  const files   = data.files;
  const imgBase = `${data.baseUrl}/data/${data.hash}/`;
  const proxiedImg = (f) => `/img-proxy?url=${encodeURIComponent(imgBase + f)}`;
  const modeToggle = `
    <div class="mode-toggle">
      <button class="mode-btn ${State.readerMode === 'scroll' ? 'active' : ''}"
              onclick="App.setReaderMode('scroll')">📜 ${t('scrollMode')}</button>
      <button class="mode-btn ${State.readerMode === 'page' ? 'active' : ''}"
              onclick="App.setReaderMode('page')">📄 ${t('pageMode')}</button>
    </div>`;

  const navBar = `
    <div class="reader-nav">
      <button class="btn btn-ghost btn-sm"
              onclick="${prevCh ? `App.readChapter('${prevCh.id}')` : ''}"
              ${!prevCh ? 'disabled' : ''}>
        <i class="fa fa-chevron-left"></i> ${t('prevCh')}
      </button>
      <span class="reader-page-info" id="page-info">
        ${State.readerMode === 'page'
          ? `${t('page')} ${State.pageIndex + 1} ${t('of')} ${files.length}`
          : `${files.length} pages`}
      </span>
      <button class="btn btn-ghost btn-sm"
              onclick="${nextCh ? `App.readChapter('${nextCh.id}')` : ''}"
              ${!nextCh ? 'disabled' : ''}>
        ${t('nextCh')} <i class="fa fa-chevron-right"></i>
      </button>
    </div>`;

  if (State.readerMode === 'scroll') {
    return `
      <div class="reader-page">
        <div class="reader-header">
          <button class="btn btn-ghost btn-sm" onclick="App.backFromReader()">
            <i class="fa fa-arrow-left"></i>
          </button>
          <div class="reader-manga-title">${esc(title)} — ${chNum}</div>
          ${modeToggle}
        </div>
        <div class="scroll-pages">
          ${files.map((f, i) =>
            `<img class="page-img" src="${proxiedImg(f)}" alt="Page ${i+1}" loading="lazy">`
          ).join('')}
        </div>
        ${navBar}
      </div>`;
  } else {
    // Page-by-page
    const img = files[State.pageIndex];
    return `
      <div class="reader-page">
        <div class="reader-header">
          <button class="btn btn-ghost btn-sm" onclick="App.backFromReader()">
            <i class="fa fa-arrow-left"></i>
          </button>
          <div class="reader-manga-title">${esc(title)} — ${chNum}</div>
          ${modeToggle}
        </div>
        <div class="tap-zone-left" onclick="event.stopPropagation(); App.changePage(-1)">
          <i class="fa fa-chevron-left"></i>
        </div>
        <div class="tap-zone-right" onclick="event.stopPropagation(); App.changePage(1)">
          <i class="fa fa-chevron-right"></i>
        </div>
        <div class="pager-wrap">
          <div class="pager-img-wrap">
            ${img ? `<img src="${proxiedImg(img)}" alt="Page ${State.pageIndex+1}">` : ''}
          </div>
        </div>
        ${navBar}
      </div>`;
  }
}

function renderFavorites() {
  const favs = Store.getFavs();
  return `
    <div class="page">
      <div class="page-header">
        <h1>❤️ ${t('favorites')}</h1>
        <p>${favs.length} manga saved</p>
      </div>
      ${favs.length === 0
        ? `<div class="empty-state">
             <i class="fa fa-heart"></i>
             <h3>${t('noFav')}</h3>
             <p>${t('loginToSave')}</p>
           </div>`
        : `<div class="manga-grid">
             ${favs.map(f => `
               <div class="manga-card" onclick="App.navManga('${f.id}')">
                 <div class="card-cover-wrap">
                   ${f.cover
                     ? `<img class="card-cover" src="${esc(f.cover)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
                     : ''}
                   <div class="card-cover-placeholder" style="${f.cover ? 'display:none' : ''}">📖</div>
                 </div>
                 <div class="card-body">
                   <div class="card-title">${esc(f.title)}</div>
                   <div class="card-tags"><span class="tag red"><i class="fa fa-heart"></i> Saved</span></div>
                 </div>
               </div>`).join('')}
           </div>`}
    </div>`;
}

function renderHistory() {
  const hist = Store.getHist();
  return `
    <div class="page">
      <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div>
          <h1>🕐 ${t('history')}</h1>
          <p>${hist.length} entries</p>
        </div>
        ${hist.length > 0
          ? `<button class="btn btn-ghost" onclick="App.clearHistory()">
               <i class="fa fa-trash"></i> ${t('clearHist')}
             </button>`
          : ''}
      </div>
      ${hist.length === 0
        ? `<div class="empty-state">
             <i class="fa fa-history"></i>
             <h3>${t('noHist')}</h3>
           </div>`
        : `<div class="history-list">
             ${hist.map(h => `
               <div class="history-item" onclick="App.readChapter('${h.cid}','${h.mid}')">
                 ${h.mc
                   ? `<img class="history-thumb" src="${esc(h.mc)}" alt="${esc(h.mt)}"
                         onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                      <div class="history-thumb-ph" style="display:none">📖</div>`
                   : `<div class="history-thumb-ph">📖</div>`}
                 <div class="history-info">
                   <div class="history-manga">${esc(h.mt)}</div>
                   <div class="history-chapter">${t('chapter')} ${h.cn || '?'}${h.ct ? ` — ${esc(h.ct)}` : ''}</div>
                 </div>
                 <div class="history-date">${timeAgo(h.date)}</div>
                 <button class="history-del" title="Remove"
                   onclick="event.stopPropagation();App.removeHistItem('${h.cid}')">
                   <i class="fa fa-times"></i>
                 </button>
               </div>`).join('')}
           </div>`}
    </div>`;
}

function errorHTML(msg) {
  return `
    <div class="page">
      <div class="empty-state">
        <i class="fa fa-exclamation-circle"></i>
        <h3>Error</h3>
        <p>${msg || t('error')}</p>
        <button class="btn btn-primary" style="margin-top:20px" onclick="App.navHome()">
          <i class="fa fa-home"></i> ${t('home')}
        </button>
      </div>
    </div>`;
}

// =====================================================
// 9. MAIN APP OBJECT
// =====================================================
const App = {

  /* ---------- Navigate to Home ---------- */
  async navHome() {
    State.view   = 'home';
    State.manga  = null;
    if (State.mangaList.length === 0) {
      await this._loadMangaList(true);
    }
    this.render();
    window.scrollTo(0, 0);
  },

  /* ---------- Navigate to Manga Detail ---------- */
  async navManga(id) {
    UI.showLoader();
    try {
      State.view         = 'manga';
      State.manga        = await API.getManga(id);
      State.chapters     = await API.getChapters(id, State.chSort);
      State.descExpanded = false;
      this.render();
      window.scrollTo(0, 0);
    } catch (e) {
      console.error(e);
      UI.toast(t('error'), 'err');
    } finally {
      UI.hideLoader();
    }
  },

  /* ---------- Read a Chapter ---------- */
  async readChapter(chapterId, mangaId) {
    UI.showLoader();
    try {
      // Load manga & chapters if not loaded
      if (mangaId && (!State.manga || State.manga.id !== mangaId)) {
        State.manga    = await API.getManga(mangaId);
        State.chapters = await API.getChapters(mangaId, State.chSort);
      }
      // Find chapter object
      State.chapterObj = State.chapters.find(c => c.id === chapterId)
        || { id: chapterId, attributes: { chapter: null, title: '', publishAt: '' } };

      // Fetch pages
      State.readerData = await API.getPages(chapterId);
      State.pageIndex  = 0;
      State.view       = 'reader';

      // Record in history & mark as read
      Store.markRead(chapterId);
      if (State.manga) Store.addHist(State.manga, State.chapterObj);

      this.render();
      window.scrollTo(0, 0);
    } catch (e) {
      console.error(e);
      UI.toast(t('error'), 'err');
    } finally {
      UI.hideLoader();
    }
  },

  backFromReader() {
    if (State.manga) {
      State.view = 'manga';
      this.render();
    } else {
      this.navHome();
    }
    window.scrollTo(0, 0);
  },

  /* ---------- Load More Manga ---------- */
  async loadMore() {
    State.page++;
    UI.showLoader();
    try {
      const more = await API.getMangaList(State.searchQuery, State.genre, State.page);
      State.mangaList = [...State.mangaList, ...more];
      State.hasMore   = more.length === 20;
    } catch (e) {
      UI.toast(t('error'), 'err');
      State.page--;
    } finally {
      UI.hideLoader();
    }
    this.render();
  },

  /* ---------- Search / Genre ---------- */
  _searchTimer: null,
  onSearchInput(val) {
    State.searchQuery = val;
    clearTimeout(this._searchTimer);
    this._searchTimer = setTimeout(() => this.doSearch(), 500);
  },
  onGenreChange(val) {
    State.genre = val;
    this.doSearch();
  },
  async doSearch() {
    UI.showLoader();
    try {
      State.page      = 0;
      State.mangaList = await API.getMangaList(State.searchQuery, State.genre, 0);
      State.hasMore   = State.mangaList.length === 20;
      State.view      = 'home';
    } catch (e) {
      UI.toast(t('error'), 'err');
    } finally {
      UI.hideLoader();
    }
    this.render();
  },

  /* ---------- Toggle description ---------- */
  toggleDesc() {
    State.descExpanded = !State.descExpanded;
    const el  = document.getElementById('detail-desc');
    const fd  = document.getElementById('desc-fade');
    const btn = document.getElementById('desc-toggle-btn');
    if (el)  el.classList.toggle('expanded', State.descExpanded);
    if (fd)  fd.style.display = State.descExpanded ? 'none' : 'block';
    if (btn) btn.innerHTML =
      `<i class="fa fa-chevron-${State.descExpanded ? 'up' : 'down'}"></i> ${State.descExpanded ? t('readLess') : t('readMore')}`;
  },

  /* ---------- Toggle chapter sort ---------- */
  async toggleSort() {
    State.chSort = State.chSort === 'asc' ? 'desc' : 'asc';
    if (State.manga) {
      UI.showLoader();
      try { State.chapters = await API.getChapters(State.manga.id, State.chSort); } finally { UI.hideLoader(); }
      this.render();
    }
  },

  /* ---------- Favorites ---------- */
  toggleFav() {
    if (!State.user) { UI.openAuthModal('login'); UI.toast(t('loginToSave'), 'inf'); return; }
    if (!State.manga) return;
    if (Store.isFav(State.manga.id)) {
      Store.removeFav(State.manga.id);
      UI.toast(t('favRemoved'), 'inf');
    } else {
      Store.addFav(State.manga);
      UI.toast(t('favAdded'), 'ok');
    }
    // Update button in-place
    const btn = document.getElementById('fav-btn');
    if (btn) {
      const now = Store.isFav(State.manga.id);
      btn.className = `btn ${now ? 'btn-primary' : 'btn-outline'}`;
      btn.innerHTML = `<i class="fa fa-heart"></i> ${now ? t('rmFav') : t('addFav')}`;
    }
  },

  /* ---------- History ---------- */
  clearHistory() { Store.clearHist(); UI.toast(t('histCleared'), 'ok'); this.render(); },
  removeHistItem(cid) { Store.removeHist(cid); this.render(); },

  /* ---------- Reader mode & paging ---------- */
  setReaderMode(mode) {
    State.readerMode = mode;
    State.pageIndex = 0;
    this.render();
    window.scrollTo(0, 0);
  },
  changePage(delta) {
    const len = State.readerData?.files?.length || 0;
    State.pageIndex = Math.max(0, Math.min(len - 1, State.pageIndex + delta));
    this.render();
    window.scrollTo(0, 0);
  },

  /* ---------- Auth ---------- */
  authTab: 'login',
  switchAuthTab(tab) {
    this.authTab = tab;
    UI.renderAuthForm(tab);
  },
  submitAuth() {
    const u  = (document.getElementById('auth-username')?.value || '').trim();
    const p  = document.getElementById('auth-password')?.value  || '';
    const p2 = document.getElementById('auth-confirm')?.value   || '';
    if (!u || !p) { UI.toast(t('fillAll'), 'err'); return; }
    if (this.authTab === 'register') {
      if (p !== p2) { UI.toast(t('pwMismatch'), 'err'); return; }
      const r = Auth.register(u, p);
      if (r.err) { UI.toast(t(r.err), 'err'); return; }
      UI.toast(t('registered'), 'ok');
    } else {
      const r = Auth.login(u, p);
      if (r.err) { UI.toast(t(r.err), 'err'); return; }
      UI.toast(t('loggedIn'), 'ok');
    }
    UI.closeAuthModal();
    UI.renderHeader();
  },
  doLogout() {
    Auth.logout();
    UI.toast(t('loggedOut'), 'inf');
    UI.closeDropdown();
    UI.renderHeader();
    this.render();
  },

  /* ---------- Master render ---------- */
  render() {
    const main = document.getElementById('main');
    if      (State.view === 'home')      main.innerHTML = renderHome();
    else if (State.view === 'manga')     main.innerHTML = renderMangaDetail();
    else if (State.view === 'reader')    main.innerHTML = renderReader();
    else if (State.view === 'favorites') main.innerHTML = renderFavorites();
    else if (State.view === 'history')   main.innerHTML = renderHistory();
    UI.renderHeader();
    UI.updateI18n();
    // Highlight active nav
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const nb = document.getElementById('nav-' + (State.view === 'reader' ? 'home' : State.view));
    if (nb) nb.classList.add('active');
  },

  /* ---------- Internal: load initial manga list ---------- */
  async _loadMangaList(reset = false) {
    if (reset) { State.page = 0; State.mangaList = []; }
    UI.showLoader();
    try {
      const list     = await API.getMangaList(State.searchQuery, State.genre, State.page);
      State.mangaList = reset ? list : [...State.mangaList, ...list];
      State.hasMore   = list.length === 20;
    } catch (e) {
      console.error(e);
      document.getElementById('main').innerHTML = `
        <div class="page">
          <div class="empty-state">
            <i class="fa fa-wifi"></i>
            <h3>Connection Error</h3>
            <p>Could not reach MangaDex API.<br>Check your internet connection and refresh.</p>
            <button class="btn btn-primary" style="margin-top:20px" onclick="location.reload()">
              <i class="fa fa-refresh"></i> Retry
            </button>
          </div>
        </div>`;
    } finally {
      UI.hideLoader();
    }
  },
};

// =====================================================
// 10. UI HELPERS
// =====================================================
const UI = {
  showLoader() { document.getElementById('loader').classList.add('open'); },
  hideLoader() { document.getElementById('loader').classList.remove('open'); },

  toast(msg, type = 'ok') {
    const c = document.getElementById('toasts');
    const d = document.createElement('div');
    d.className = `toast toast-${type}`;
    d.textContent = msg;
    c.appendChild(d);
    setTimeout(() => d.remove(), 3300);
  },

  updateI18n() {
    document.querySelectorAll('[data-i]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i'));
    });
    const si = document.getElementById('search-input');
    if (si) si.placeholder = t('search');
  },

  renderHeader() {
    // Genre select options
    const gs = document.getElementById('genre-select');
    if (gs) {
      gs.innerHTML = `<option value="">${t('allGenres')}</option>` +
        GENRES.map(g => `<option value="${g.id}" ${State.genre === g.id ? 'selected' : ''}>${State.lang === 'ar' ? g.ar : g.en}</option>`).join('');
    }
    // Theme button
    const tb = document.getElementById('theme-btn');
    if (tb) tb.innerHTML = `<i class="fa fa-${State.theme === 'dark' ? 'sun' : 'moon'}"></i>`;
    // Lang button
    const lb = document.getElementById('lang-btn');
    if (lb) lb.textContent = State.lang === 'en' ? 'عر' : 'EN';
    // User area
    const ua = document.getElementById('user-area');
    if (!ua) return;
    if (State.user) {
      ua.innerHTML = `
        <div class="user-area">
          <button class="user-btn" onclick="UI.toggleDropdown()">
            <div class="user-avatar">${State.user.name[0].toUpperCase()}</div>
            <span>${esc(State.user.name)}</span>
            <i class="fa fa-chevron-down" style="font-size:10px;color:var(--muted)"></i>
          </button>
          <div class="dropdown-menu" id="dropdown">
            <button class="dropdown-item" onclick="App.render();App.navHome();"><i class="fa fa-home"></i> ${t('home')}</button>
            <button class="dropdown-item" onclick="UI.closeDropdown();State.view='favorites';App.render();window.scrollTo(0,0)"><i class="fa fa-heart"></i> ${t('favorites')}</button>
            <button class="dropdown-item" onclick="UI.closeDropdown();State.view='history';App.render();window.scrollTo(0,0)"><i class="fa fa-history"></i> ${t('history')}</button>
            <hr class="dropdown-divider">
            <button class="dropdown-item" onclick="App.doLogout()"><i class="fa fa-sign-out-alt"></i> ${t('logout')}</button>
          </div>
        </div>`;
    } else {
      ua.innerHTML = `
        <button class="user-btn" onclick="UI.openAuthModal('login')">
          <div class="user-avatar"><i class="fa fa-user" style="font-size:11px"></i></div>
          <span>${t('login')}</span>
        </button>`;
    }
  },

  toggleDropdown() {
    const d = document.getElementById('dropdown');
    if (d) d.classList.toggle('open');
  },
  closeDropdown() {
    const d = document.getElementById('dropdown');
    if (d) d.classList.remove('open');
  },

  /* AUTH MODAL */
  openAuthModal(tab = 'login') {
    App.authTab = tab;
    document.getElementById('auth-modal').classList.add('open');
    this.renderAuthForm(tab);
  },
  closeAuthModal() {
    document.getElementById('auth-modal').classList.remove('open');
  },
  renderAuthForm(tab) {
    App.authTab = tab;
    const isLogin = tab === 'login';
    document.getElementById('modal-title').textContent    = t(isLogin ? 'welcome' : 'registerTitle');
    document.getElementById('modal-subtitle').textContent = t('authSub');
    const tl = document.getElementById('tab-login');
    const tr = document.getElementById('tab-register');
    if (tl) { tl.textContent = t('login');    tl.className = `modal-tab ${isLogin ? 'active' : ''}`; }
    if (tr) { tr.textContent = t('register'); tr.className = `modal-tab ${!isLogin ? 'active' : ''}`; }
    document.getElementById('auth-form-area').innerHTML = `
      <div class="form-group">
        <label class="form-label">${t('username')}</label>
        <input class="form-input" id="auth-username" type="text" autocomplete="username">
      </div>
      <div class="form-group">
        <label class="form-label">${t('password')}</label>
        <input class="form-input" id="auth-password" type="password" autocomplete="${isLogin ? 'current-password' : 'new-password'}">
      </div>
      ${!isLogin ? `
      <div class="form-group">
        <label class="form-label">${t('confirmPw')}</label>
        <input class="form-input" id="auth-confirm" type="password">
      </div>` : ''}
      <button class="btn btn-primary" style="width:100%;margin-top:8px" onclick="App.submitAuth()">
        <i class="fa fa-${isLogin ? 'sign-in-alt' : 'user-plus'}"></i>
        ${isLogin ? t('loginBtn') : t('registerBtn')}
      </button>`;
    document.getElementById('auth-footer-link').innerHTML = isLogin
      ? `${t('noAccount')} <a href="#" onclick="App.switchAuthTab('register')">${t('register')}</a>`
      : `${t('hasAccount')} <a href="#" onclick="App.switchAuthTab('login')">${t('login')}</a>`;
    setTimeout(() => document.getElementById('auth-username')?.focus(), 80);
  },
};

// =====================================================
// 11. EVENT LISTENERS
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  // Theme button
  document.getElementById('theme-btn').addEventListener('click', () => {
    State.theme = State.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('mv_theme', State.theme);
    document.documentElement.setAttribute('data-theme', State.theme);
    UI.renderHeader();
  });

  // Lang button
  document.getElementById('lang-btn').addEventListener('click', () => {
    State.lang = State.lang === 'en' ? 'ar' : 'en';
    localStorage.setItem('mv_lang', State.lang);
    document.documentElement.setAttribute('data-lang', State.lang);
    document.documentElement.setAttribute('lang', State.lang);
    document.documentElement.setAttribute('dir', State.lang === 'ar' ? 'rtl' : 'ltr');
    App.render();
  });

  // Logo → home
  document.getElementById('logo').addEventListener('click', () => App.navHome());

  // Nav buttons
  document.getElementById('nav-home').addEventListener('click', () => App.navHome());
  document.getElementById('nav-favorites').addEventListener('click', () => {
    State.view = 'favorites'; App.render(); window.scrollTo(0, 0);
  });
  document.getElementById('nav-history').addEventListener('click', () => {
    State.view = 'history'; App.render(); window.scrollTo(0, 0);
  });

  // Search
  document.getElementById('search-input').addEventListener('input', e => App.onSearchInput(e.target.value));
  document.getElementById('search-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') App.doSearch();
  });

  // Genre
  document.getElementById('genre-select').addEventListener('change', e => App.onGenreChange(e.target.value));

  // Modal close
  document.getElementById('modal-close').addEventListener('click', () => UI.closeAuthModal());
  document.getElementById('auth-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('auth-modal')) UI.closeAuthModal();
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', e => {
    if (!e.target.closest('.user-area')) UI.closeDropdown();
  });

  // Scroll-to-top button
  window.addEventListener('scroll', () => {
    document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      UI.closeAuthModal();
      UI.closeDropdown();
    }
    if (State.view === 'reader' && State.readerMode === 'page') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown')  App.changePage(1);
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')    App.changePage(-1);
    }
  });
});

// =====================================================
// 12. INIT
// =====================================================
(async function init() {
  // Apply saved settings
  document.documentElement.setAttribute('data-theme', State.theme);
  document.documentElement.setAttribute('data-lang',  State.lang);
  document.documentElement.setAttribute('lang',       State.lang);
  document.documentElement.setAttribute('dir',        State.lang === 'ar' ? 'rtl' : 'ltr');

  UI.renderHeader();
  UI.updateI18n();

  // Fetch manga
  await App._loadMangaList(true);
  State.view = 'home';
  App.render();
})();
