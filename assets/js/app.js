/* ==========================================================================
   SOUBKY — Prototype app
   ========================================================================== */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const presentRoot = document.getElementById('presentRoot');
  const toastEl = document.getElementById('toast');
  const cleanMode = new URLSearchParams(location.search).has('clean');
  const forcedTheme = new URLSearchParams(location.search).get('theme');

  const SEED_CART = { 'mixer-set-th': 1, 'shattaf-grohe': 2 };

  const state = {
    theme: (forcedTheme && THEMES.some(t => t.id === forcedTheme)) ? forcedTheme : (localStorage.getItem('sb-theme') || 'sobeky'),
    cart: loadCart(),
    coupon: '',
    brands: [],
    sort: 'featured',
    menu: false,
    present: false,
    orderPlaced: false,
    orderNo: 'SB-1985-0421',
    lastTotal: 0,
    pdpQty: 1,
    tracked: true
  };

  /* ---------- helpers ---------- */
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem('sb-cart'));
      if (raw && typeof raw === 'object') return raw;
    } catch (e) { /* ignore */ }
    return Object.assign({}, SEED_CART);
  }
  function saveCart() {
    try { localStorage.setItem('sb-cart', JSON.stringify(state.cart)); } catch (e) { /* ignore */ }
  }
  function icon(name, cls) {
    return `<svg class="ic ${cls || ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  }
  function waLink(msg) {
    return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg || 'السلام عليكم، عايز أستفسر عن منتجات السبكي')}`;
  }
  function theme() { return themeById(state.theme); }
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = raw.split('?');
    return { path: path || '/', params: new URLSearchParams(qs || '') };
  }
  function cartItems() {
    return Object.keys(state.cart)
      .filter(id => state.cart[id] > 0)
      .map(id => ({ product: findProduct(id), qty: state.cart[id] }))
      .filter(x => x.product);
  }
  function cartCount() {
    return cartItems().reduce((s, x) => s + x.qty, 0);
  }
  function totals() {
    const items = cartItems();
    const sub = items.reduce((s, x) => s + x.product.price * x.qty, 0);
    const discount = state.coupon === 'SOBKY10' ? Math.round(sub * 0.1) : 0;
    const shipping = sub === 0 || sub >= STORE.freeShip ? 0 : STORE.shipCost;
    return { sub, discount, shipping, total: sub - discount + shipping, count: items.length };
  }
  function stars(n) {
    let out = '<span class="stars">';
    for (let i = 0; i < 5; i++) out += icon('star');
    out += '</span>';
    return out;
  }
  function toast(msg) {
    toastEl.innerHTML = icon('check') + `<span>${msg}</span>`;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }
  function addToCart(id, qty) {
    state.cart[id] = (state.cart[id] || 0) + (qty || 1);
    saveCart();
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = cartCount();
      el.style.display = cartCount() ? 'grid' : 'none';
    });
    toast('تمت إضافة المنتج للسلة');
    if (parseHash().path === '/cart') render(true);
  }
  function refreshBadges() {
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = cartCount();
      el.style.display = cartCount() ? 'grid' : 'none';
    });
  }
  function go(hash) {
    if (location.hash === hash) { render(true); return; }
    location.hash = hash;
  }

  /* ---------- shared UI ---------- */
  function header() {
    const t = theme();
    const { path } = parseHash();
    const q = parseHash().params.get('q') || '';
    const isShop = path.startsWith('/shop');
    const isCart = path === '/cart';
    const isTrack = path === '/track';
    const brandName = 'السبكي';
    return `
    <div class="topline">
      <div class="wrap">
        <div class="topline-group">
          <span class="topline-item">${icon('truck', 'ic--sm')} توصيل لكل محافظات مصر</span>
          <span class="topline-item">${icon('clock', 'ic--sm')} خدمة العملاء 8 ص — 7 م</span>
          <a class="topline-link" href="#/track" data-nav="#/track">${icon('box', 'ic--sm')} تتبّع طلبك</a>
        </div>
        <div class="topline-group">
          <span class="topline-item">${icon('cash', 'ic--sm')} خصم 10% بكود <b style="letter-spacing:.08em">SOBKY10</b></span>
        </div>
      </div>
    </div>
    <header class="header">
      <div class="wrap header-main">
        <button class="icon-btn header-menu-btn" data-menu-open aria-label="القائمة">${icon('menu')}</button>
        <a class="brand brand--${t.logoMod}" href="#/" data-nav="#/" aria-label="${STORE.nameFull} — الرئيسية">
          <img class="brand-mark brand-mark--${t.logoMod}" src="${t.logo}" alt="${STORE.nameFull}">
          <span class="brand-text"><b>${brandName}</b><span>أدوات صحية وسباكة</span></span>
        </a>
        <form class="header-search" id="searchForm" role="search">
          <input id="searchInput" type="search" name="q" value="${q.replace(/"/g, '&quot;')}" placeholder="ابحث عن خلاط، شاور، حوض، ماركة…" aria-label="بحث">
          <button type="submit" aria-label="ابحث">${icon('search')}</button>
        </form>
        <div class="header-actions">
          <div class="header-phone">
            <span class="ph-ic">${icon('phone', 'ic--sm')}</span>
            <span><small>اتصل بينا</small><b dir="ltr">${STORE.phone}</b></span>
          </div>
          <a class="btn btn--wa" href="${waLink()}" target="_blank" rel="noopener">${icon('wa')} <span>اطلب واتساب</span></a>
          <button class="icon-btn" data-personal aria-label="حسابي">${icon('user')}</button>
          <button class="icon-btn" data-nav="#/cart" aria-label="السلة" style="position:relative">
            ${icon('cart')}
            <span class="badge-count" data-cart-count style="${cartCount() ? '' : 'display:none'}">${cartCount()}</span>
          </button>
        </div>
      </div>
      <nav class="navbar" aria-label="أقسام الموقع">
        <div class="wrap">
          <div class="nav-links">
            <a href="#/" data-nav="#/" class="${path === '/' ? 'active' : ''}">الرئيسية</a>
            <a href="#/shop" data-nav="#/shop" class="${isShop ? 'active' : ''}">المتجر</a>
            <a href="#/shop/supplies" data-nav="#/shop/supplies">تأسيس</a>
            <a href="#/shop/mixers" data-nav="#/shop/mixers">تشطيب</a>
            <a href="#/shop?tag=sale" data-nav="#/shop?tag=sale">العروض</a>
            <a href="#/shop/bathtubs" data-nav="#/shop/bathtubs">بانيوهات</a>
            <a href="#/shop/accessories" data-nav="#/shop/accessories">إكسسوارات</a>
            <a href="#/shop/parts" data-nav="#/shop/parts">قطع غيار</a>
            <a href="#/track" data-nav="#/track" class="${isTrack ? 'active' : ''}">تتبع الطلب</a>
          </div>
          <span class="nav-note">${icon('shield', 'ic--sm')} ضمان الوكيل على كل منتج</span>
        </div>
      </nav>
    </header>`;
  }

  function footer() {
    const t = theme();
    return `
    <footer class="footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <div class="footer-brand footer-brand--${t.logoMod}">
              <img src="${t.logo}" alt="${STORE.nameFull}">
              <span class="brand-text" style="color:var(--footer-ink)"><b>${STORE.nameFull}</b><span>SINCE ${STORE.since}</span></span>
            </div>
            <p class="footer-about">أدوات صحية وسباكة أصلية من قلب السبتية. بنجهّز بيوت المصريين من 1985 بأسعار الجملة واستشارة فنية مجانية.</p>
            <div class="footer-meta">
              <span>${icon('pin', 'ic--sm')} ${STORE.address}</span>
              <span>${icon('clock', 'ic--sm')} ${STORE.hours}</span>
            </div>
            <div class="footer-social">
              <a href="${waLink()}" target="_blank" rel="noopener" aria-label="واتساب">${icon('wa', 'ic--sm')}</a>
              <a href="${STORE.facebook}" target="_blank" rel="noopener" aria-label="فيسبوك">${icon('fb', 'ic--sm')}</a>
              <a href="#" data-coming aria-label="إنستجرام">${icon('ig', 'ic--sm')}</a>
              <a href="#" data-coming aria-label="تيك توك">${icon('tiktok', 'ic--sm')}</a>
            </div>
          </div>
          <div>
            <h4>روابط سريعة</h4>
            <div class="footer-links">
              <a href="#/" data-nav="#/">الرئيسية</a>
              <a href="#/shop" data-nav="#/shop">كل المنتجات</a>
              <a href="#/shop?tag=sale" data-nav="#/shop?tag=sale">العروض</a>
              <a href="#/track" data-nav="#/track">تتبع الطلب</a>
              <a href="#" data-coming>سياسة الاستبدال</a>
              <a href="#" data-coming>عن السبكي</a>
            </div>
          </div>
          <div>
            <h4>الأقسام</h4>
            <div class="footer-links">
              ${CATEGORIES.slice(0, 6).map(c => `<a href="#/shop/${c.id}" data-nav="#/shop/${c.id}">${c.name}</a>`).join('')}
            </div>
          </div>
          <div>
            <h4>خليك على تواصل</h4>
            <p>اعرف أول ما يوصل جديد، والعروض الحصرية قبل الكل.</p>
            <form class="newsletter" id="newsletterForm">
              <input type="email" required placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني">
              <button type="submit" aria-label="اشترك">${icon('arrow', 'ic--sm')}</button>
            </form>
            <div class="pay-row">
              <span class="pay-chip">CASH</span>
              <span class="pay-chip">VISA</span>
              <span class="pay-chip">VODAFONE CASH</span>
              <span class="pay-chip">INSTAPAY</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 ${STORE.nameFull} — جميع الحقوق محفوظة.</span>
          <span class="made">${icon('pin', 'ic--sm')} ${STORE.address}</span>
        </div>
      </div>
    </footer>`;
  }

  /* ---------- home ---------- */
  function hero() {
    const t = theme();
    const chip = (text, ic, pos) => text ? `<div class="art-chip art-chip--${pos}">${icon(ic)} <span>${text}</span></div>` : '';
    return `
    <section class="hero hero--${t.id}">
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <span class="hero-kicker">${t.heroKicker}</span>
          <h1>${t.heroTitle} <em>${t.heroEm}</em></h1>
          <p class="hero-text">${t.heroText}</p>
          <div class="hero-cta">
            <a class="btn btn--lg" href="#/shop" data-nav="#/shop">${t.cta1} ${icon('arrow')}</a>
            <a class="btn btn--ghost btn--lg" href="${waLink()}" target="_blank" rel="noopener">${icon('wa')} ${t.cta2}</a>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><b>+40</b><span>سنة خبرة</span></div>
            <div class="hero-stat"><b>+10 آلاف</b><span>عميل يثق فينا</span></div>
            <div class="hero-stat"><b>2</b><span>فرع في القاهرة</span></div>
          </div>
        </div>
        <div class="hero-art">
          <span class="art-ring"></span>
          <div class="art-main"><img src="assets/products/${t.art}" alt="منتج مميز من ${STORE.nameFull}"></div>
          ${chip(t.chip1[0], t.chip1[1], 1)}
          ${chip(t.chip2[0], t.chip2[1], 2)}
          ${t.stamp ? `<div class="hero-stamp">${t.stamp === '1985' ? '<b>1985</b>منذ' : t.stamp}</div>` : ''}
        </div>
      </div>
    </section>`;
  }

  function productCard(p) {
    const badgeCls = p.badgeTone ? `card-badge--${p.badgeTone}` : '';
    return `
    <article class="card">
      <div class="card-media">
        <a href="#/product/${p.id}" data-nav="#/product/${p.id}" aria-label="${p.name}">
          <img src="assets/products/${p.img}" alt="${p.name}">
        </a>
        ${p.badge ? `<span class="card-badge ${badgeCls}">${p.badge}</span>` : ''}
        <button class="card-wish" data-wish aria-label="أضف للمفضلة">${icon('heart')}</button>
      </div>
      <div class="card-body">
        <span class="card-brand">${p.brand}</span>
        <a class="card-title" href="#/product/${p.id}" data-nav="#/product/${p.id}">${p.name}</a>
        <div class="card-rating">${stars()} <b>${p.rating}</b> <span class="rv">(${p.reviews} تقييم)</span></div>
        <div class="card-foot">
          <div class="price">
            <b>${egp(p.price)}<small>ج.م</small></b>
            ${p.old ? `<s>${egp(p.old)} ج.م</s>` : ''}
          </div>
          <button class="card-add" data-add="${p.id}" aria-label="أضف ${p.name} للسلة">${icon('plus')}</button>
        </div>
      </div>
    </article>`;
  }

  function homeScreen() {
    return `
    <div class="screen">
      ${hero()}
      <div class="trust">
        <div class="wrap trust-grid">
          <div class="trust-item"><span class="trust-ic">${icon('truck')}</span><div><b>توصيل سريع</b><span>القاهرة والجيزة خلال 48 ساعة</span></div></div>
          <div class="trust-item"><span class="trust-ic">${icon('shield')}</span><div><b>منتجات أصلية</b><span>ضمان الوكيل مع كل قطعة</span></div></div>
          <div class="trust-item"><span class="trust-ic">${icon('cash')}</span><div><b>دفع عند الاستلام</b><span>أو فودافون كاش وإنستاباي</span></div></div>
          <div class="trust-item"><span class="trust-ic">${icon('refresh')}</span><div><b>استبدال سهل</b><span>خلال 14 يوم من الاستلام</span></div></div>
        </div>
      </div>

      <section class="sec">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <span class="eyebrow">تسوّق حسب القسم</span>
              <h2>كل حاجة لحمامك ومطبخك</h2>
              <p>من قطع التأسيس لحد آخر إكسسوار — اختار القسم وابدأ.</p>
            </div>
            <a class="linkmore" href="#/shop" data-nav="#/shop">كل الأقسام ${icon('arrow')}</a>
          </div>
          <div class="cats">
            ${CATEGORIES.map(c => `
              <a class="cat" href="#/shop/${c.id}" data-nav="#/shop/${c.id}">
                <span class="cat-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${CAT_ICONS[c.icon] || CAT_ICONS.gear}</svg></span>
                <b>${c.name}</b>
                <span>${c.count} منتج</span>
              </a>`).join('')}
          </div>
        </div>
      </section>

      <section class="sec sec--tint sec--tight">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <span class="eyebrow">مختارة بعناية</span>
              <h2>الأكثر مبيعاً الشهر ده</h2>
              <p>القطع اللي عملاؤنا بيرجعوا يطلبوها تاني — بأسعار جملة.</p>
            </div>
            <a class="linkmore" href="#/shop" data-nav="#/shop">شوف الكل ${icon('arrow')}</a>
          </div>
          <div class="pgrid">${PRODUCTS.slice(0, 8).map(productCard).join('')}</div>
        </div>
      </section>

      <section class="sec">
        <div class="wrap promo">
          <div class="promo-main">
            <div class="promo-copy">
              <span class="promo-kicker">عرض الشهر · لفترة محدودة</span>
              <h3 class="promo-title">خصم <b>25%</b> على أطقم الخلاطات</h3>
              <p>اطلب طقم الحمام الكامل واستفيد بخصم إضافي عند الدفع بكود <b style="letter-spacing:.08em">KIT25</b></p>
              <a class="btn btn--sm" href="#/shop/mixers" data-nav="#/shop/mixers">اشتري دلوقتي ${icon('arrow', 'ic--sm')}</a>
            </div>
            <img class="promo-img" src="assets/products/p-mixer-set.jpg" alt="طقم خلاطات">
          </div>
          <div class="promo-side">
            <div>
              <span class="side-ic">${icon('cash')}</span>
              <span class="eyebrow" style="margin-top:14px">تقسيط مريح</span>
              <h3>قسّمها على 12 شهر<br>بدون فوايد</h3>
              <p>مع البطاقات البنكية المشاركة — بدون أي رسوم إضافية.</p>
            </div>
            <button class="btn btn--sm btn--ghost" style="color:var(--panel-ink);border-color:rgba(255,255,255,.25)" data-coming>اعرف أكتر</button>
          </div>
        </div>
      </section>

      <section class="sec sec--tight" style="padding-top:0">
        <div class="wrap">
          <div class="brands">
            ${BRANDS.map(b => `<span>${b}</span>`).join('')}
          </div>
        </div>
      </section>

      <section class="sec sec--tint" style="padding-top:0">
        <div class="wrap" style="padding-top:clamp(44px,6vw,72px)">
          <div class="sec-head">
            <div>
              <span class="eyebrow">ليه السبكي؟</span>
              <h2>الفرق مش في السعر بس…</h2>
            </div>
          </div>
          <div class="why">
            <div class="why-card">
              <span class="why-num">01</span>
              <span class="why-ic">${icon('shield')}</span>
              <h3>خبرة من 1985</h3>
              <p>أربعين سنة في السوق خلّتنا نعرف القطعة اللي بتعيش سنوات والقطعة اللي بتعمّل مشكلة بعد شهر. بنبيع اللي نرضاه لبيوتنا.</p>
            </div>
            <div class="why-card">
              <span class="why-num">02</span>
              <span class="why-ic">${icon('cash')}</span>
              <h3>أسعار جملة بدون وسيط</h3>
              <p>بنشتري من المصنع والوكيل مباشرة، فالسعر بيوصلك أقل من السوق — وبفواتير رسمية وضمان معتمد.</p>
            </div>
            <div class="why-card">
              <span class="why-num">03</span>
              <span class="why-ic">${icon('headset')}</span>
              <h3>استشارة فنية مجانية</h3>
              <p>مش عارف المقاس أو النوع؟ ابعت صورة المكان على الواتساب وإحنا نرشّحلك الأنسب قبل ما تشتري.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="sec">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <span class="eyebrow">آراء العملاء</span>
              <h2>ناس بتثق فينا</h2>
            </div>
            <span class="ph-count">${stars()} 4.9 من 5 · 1,240 تقييم</span>
          </div>
          <div class="reviews">
            ${REVIEWS.map(r => `
              <div class="review">
                <div class="review-quote">”</div>
                ${stars()}
                <p>${r.text}</p>
                <div class="reviewer">
                  <span class="avatar">${r.name.split(' ').slice(-2).map(w => w[0]).join('')}</span>
                  <div><b>${r.name}</b><span>${r.role}</span></div>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <section class="sec" style="padding-top:0">
        <div class="wrap">
          <div class="visit">
            <div class="visit-copy">
              <span class="eyebrow">الفرع الرئيسي</span>
              <h2>تعالى زورنا في السبتية</h2>
              <p>هتلاقي كل حاجة تحت سقف واحد، وفريق يساعدك تختار صح. ولو مش فاضي، ابعتلنا على الواتساب وإحنا نجهّز الطلب.</p>
              <ul class="visit-info">
                <li>${icon('pin')} ${STORE.address}</li>
                <li>${icon('clock')} ${STORE.hours}</li>
                <li>${icon('phone')} <b dir="ltr">${STORE.phone} · ${STORE.landline}</b></li>
              </ul>
              <div class="visit-cta">
                <a class="btn btn--sm" href="${waLink()}" target="_blank" rel="noopener">${icon('wa')} كلّمنا واتساب</a>
                <a class="btn btn--sm btn--ghost" style="color:var(--panel-ink);border-color:rgba(255,255,255,.25)" href="https://maps.google.com/?q=30.062464,31.241539" target="_blank" rel="noopener">${icon('pin')} الاتجاهات</a>
              </div>
            </div>
            <div class="visit-map">
              <span class="map-pin">${icon('pin')}</span>
              <span class="map-tag">السبكي<span>السوق — السبتية</span></span>
            </div>
          </div>
        </div>
      </section>
    </div>`;
  }

  /* ---------- shop ---------- */
  function shopScreen() {
    const { path, params } = parseHash();
    const slug = path.startsWith('/shop/') ? path.split('/')[2] : '';
    const cat = slug && CATEGORIES.some(c => c.id === slug) ? slug : 'all';
    const tag = params.get('tag') || '';
    const q = (params.get('q') || '').trim().toLowerCase();

    let list = PRODUCTS.slice();
    if (cat !== 'all') list = list.filter(p => p.cat === cat);
    if (tag === 'sale') list = list.filter(p => p.badgeTone === 'sale');
    if (tag === 'new') list = list.filter(p => p.badgeTone === 'new');
    if (tag === 'hot') list = list.filter(p => p.badgeTone === 'hot');
    if (state.brands.length) list = list.filter(p => state.brands.includes(p.brand));
    if (q) list = list.filter(p => (p.name + ' ' + p.brand + ' ' + catName(p.cat)).toLowerCase().includes(q));

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    const title = cat === 'all' ? 'كل المنتجات' : catName(cat);
    const activeCat = CATEGORIES.find(c => c.id === cat);

    return `
    <div class="screen">
      <div class="page-head">
        <div class="wrap">
          <nav class="crumbs"><a href="#/" data-nav="#/">الرئيسية</a><span class="sep">/</span><a href="#/shop" data-nav="#/shop">المتجر</a>${cat !== 'all' ? `<span class="sep">/</span><span>${title}</span>` : ''}</nav>
          <div class="ph-row">
            <div>
              <h1>${q ? `نتائج البحث عن «${q}»` : title}</h1>
              <p class="ph-sub">${activeCat ? `كل قطع ${activeCat.name} المتوفرة عندنا — أصلية وبضمان.` : 'اختار من تشكيلة الأدوات الصحية والسباكة، وفلتر حسب الماركة والسعر.'}</p>
            </div>
            <span class="ph-count">${list.length} منتج متوفر</span>
          </div>
        </div>
      </div>

      <div class="wrap shop-layout">
        <aside class="filters ${state.filtersOpen ? 'mobile-open' : ''}">
          <button class="btn btn--ghost filter-toggle" data-filter-toggle>${icon('filter')} الفلاتر</button>
          <div class="filters-body">
            <div class="filter-box">
              <h4>الأقسام ${icon('chev')}</h4>
              <div class="filter-list">
                <a href="#/shop" data-nav="#/shop" class="${cat === 'all' ? 'active' : ''}">كل المنتجات <span>${PRODUCTS.length}</span></a>
                ${CATEGORIES.map(c => `<a href="#/shop/${c.id}" data-nav="#/shop/${c.id}" class="${cat === c.id ? 'active' : ''}">${c.name} <span>${c.count}</span></a>`).join('')}
              </div>
            </div>
            <div class="filter-box">
              <h4>الماركة ${icon('chev')}</h4>
              <div class="filter-list">
                ${BRANDS.slice(0, 8).map(b => `
                  <label class="check-row"><input type="checkbox" data-brand value="${b}" ${state.brands.includes(b) ? 'checked' : ''}> ${b}</label>`).join('')}
              </div>
            </div>
            <div class="filter-box">
              <h4>السعر ${icon('chev')}</h4>
              <div class="range-row">
                <input type="number" placeholder="من" value="0" aria-label="أقل سعر">
                <span style="color:var(--muted)">—</span>
                <input type="number" placeholder="إلى" value="20000" aria-label="أعلى سعر">
              </div>
              <button class="btn btn--ghost btn--sm btn--block" style="margin-top:10px" data-coming>تطبيق</button>
            </div>
            <div class="filter-help">
              <b>مش لاقي اللي بتدور عليه؟</b>
              <p>ابعتلنا صورة أو مقاس على الواتساب وإحنا نجيبهولك.</p>
              <a class="btn btn--sm" href="${waLink()}" target="_blank" rel="noopener">${icon('wa')} اسأل فني</a>
            </div>
          </div>
        </aside>

        <div>
          <div class="shop-toolbar">
            <div class="chips">
              <a class="chip ${!tag ? 'active' : ''}" href="#/shop${cat !== 'all' ? '/' + cat : ''}" data-nav="#/shop${cat !== 'all' ? '/' + cat : ''}">الكل</a>
              <a class="chip ${tag === 'hot' ? 'active' : ''}" href="#/shop?tag=hot" data-nav="#/shop?tag=hot">الأكثر مبيعاً</a>
              <a class="chip ${tag === 'new' ? 'active' : ''}" href="#/shop?tag=new" data-nav="#/shop?tag=new">وصل حديثاً</a>
              <a class="chip ${tag === 'sale' ? 'active' : ''}" href="#/shop?tag=sale" data-nav="#/shop?tag=sale">عروض</a>
            </div>
            <div class="sort-wrap">
              <span>ترتيب:</span>
              <select data-sort aria-label="ترتيب المنتجات">
                <option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>الأكثر تميزاً</option>
                <option value="price-asc" ${state.sort === 'price-asc' ? 'selected' : ''}>السعر: من الأقل</option>
                <option value="price-desc" ${state.sort === 'price-desc' ? 'selected' : ''}>السعر: من الأعلى</option>
                <option value="rating" ${state.sort === 'rating' ? 'selected' : ''}>الأعلى تقييماً</option>
              </select>
            </div>
          </div>
          ${list.length ? `<div class="pgrid pgrid--3">${list.map(productCard).join('')}</div>` : `
            <div class="panel empty-cart">
              <div class="ec-ic">${icon('search')}</div>
              <h3>مفيش نتائج مطابقة</h3>
              <p>جرّب كلمة بحث تانية أو شوف كل المنتجات.</p>
              <a class="btn" href="#/shop" data-nav="#/shop">كل المنتجات</a>
            </div>`}
          ${list.length > 3 ? `<div class="pagination"><a href="#" class="active">1</a><a href="#" data-coming>2</a><a href="#" data-coming>3</a><a href="#" data-coming>${icon('arrow', 'ic--sm')}</a></div>` : ''}
        </div>
      </div>
    </div>`;
  }

  /* ---------- product ---------- */
  function productScreen(id) {
    const p = findProduct(id);
    const t = theme();
    const sameCat = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).map(x => x.img);
    const gallery = [p.img, ...sameCat, 'p-shattaf.jpg', 'p-acc-chrome.jpg', 'p-bidet.jpg'].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4);
    const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const fallback = PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
    const rel = related.length >= 2 ? related : fallback;
    return `
    <div class="screen">
      <div class="wrap">
        <nav class="crumbs" style="padding-top:18px"><a href="#/" data-nav="#/">الرئيسية</a><span class="sep">/</span><a href="#/shop" data-nav="#/shop">المتجر</a><span class="sep">/</span><a href="#/shop/${p.cat}" data-nav="#/shop/${p.cat}">${catName(p.cat)}</a><span class="sep">/</span><span>${p.name}</span></nav>
      </div>
      <div class="wrap pdp">
        <div class="gallery">
          <div class="gallery-main">
            ${p.badge ? `<span class="card-badge ${p.badgeTone ? 'card-badge--' + p.badgeTone : ''}">${p.badge}</span>` : ''}
            <img id="pdpMainImg" src="assets/products/${p.img}" alt="${p.name}">
          </div>
          <div class="gallery-thumbs">
            ${gallery.map((g, i) => `<button class="gallery-thumb ${i === 0 ? 'active' : ''}" data-thumb="assets/products/${g}" aria-label="صورة ${i + 1}"><img src="assets/products/${g}" alt=""></button>`).join('')}
          </div>
          <div class="pdp-perks">
            <span class="pdp-perk">${icon('shield')} ضمان الوكيل الرسمي لمدة ${p.specs.find(s => s[0] === 'الضمان') ? p.specs.find(s => s[0] === 'الضمان')[1] : 'سنتين'}</span>
            <span class="pdp-perk">${icon('truck')} توصيل للقاهرة والجيزة خلال 48 ساعة</span>
            <span class="pdp-perk">${icon('refresh')} استبدال خلال 14 يوم لو مش مطابق</span>
          </div>
        </div>

        <div class="pdp-info">
          <span class="pdp-brand">${p.brand} · ${p.sku}</span>
          <h1>${p.name}</h1>
          <div class="pdp-rating">${stars()} <b>${p.rating}</b> <span>(${p.reviews} تقييم)</span> <span style="color:var(--brand);font-weight:700">· متوفر في الفرع</span></div>
          <div class="pdp-price">
            <b>${egp(p.price)}<small> ج.م</small></b>
            ${p.old ? `<s>${egp(p.old)} ج.م</s><span class="save-pill">وفّر ${egp(p.old - p.price)} ج.م</span>` : ''}
          </div>
          <div class="instal">${icon('cash')} أو قسّطها على 12 شهر بـ ${egp(Math.round(p.price / 12))} ج.م شهرياً</div>
          <p class="pdp-desc">${p.desc}</p>

          <div class="opt-label">اختر اللون / التشطيب</div>
          <div class="swatches">
            ${p.colors.map((c, i) => `<button class="swatch ${i === 0 ? 'active' : ''}" data-color><i style="background:${c.h}"></i>${c.n}</button>`).join('')}
          </div>

          <div class="buy-row">
            <div class="qty">
              <button data-pdp-minus aria-label="تقليل">${icon('minus', 'ic--sm')}</button>
              <span id="pdpQty">1</span>
              <button data-pdp-plus aria-label="زيادة">${icon('plus', 'ic--sm')}</button>
            </div>
            <button class="btn" data-pdp-add="${p.id}">${icon('cart')} أضف للسلة</button>
            <a class="btn btn--wa" href="${waLink('عايز أستفسر عن: ' + p.name)}" target="_blank" rel="noopener">${icon('wa')}</a>
          </div>

          <div class="pdp-perks">
            <span class="pdp-perk">${icon('box')} الشحن يحسب حسب المحافظة — مجاني فوق ${egp(STORE.freeShip)} ج.م</span>
            <span class="pdp-perk">${icon('phone')} محتاج مساعدة؟ اتصل على <b dir="ltr" style="color:var(--ink)">${STORE.phone}</b></span>
          </div>

          <div class="acc">
            <details open>
              <summary>المواصفات ${icon('chev')}</summary>
              <div class="acc-body">
                <table class="spec-table">
                  ${p.specs.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')}
                  <tr><td>كود المنتج</td><td>${p.sku}</td></tr>
                  <tr><td>الماركة</td><td>${p.brand}</td></tr>
                </table>
              </div>
            </details>
            <details>
              <summary>الشحن والتوصيل ${icon('chev')}</summary>
              <div class="acc-body">توصيل داخل القاهرة والجيزة خلال 24–48 ساعة. المحافظات الأخرى من 2–4 أيام عمل. الشحن مجاني للطلبات فوق ${egp(STORE.freeShip)} ج.م، وغير كده ${STORE.shipCost} ج.م. تقدر تتابع طلبك من صفحة تتبع الطلب.</div>
            </details>
            <details>
              <summary>الضمان والاستبدال ${icon('chev')}</summary>
              <div class="acc-body">كل المنتجات أصلية وبضمان الوكيل. الاستبدال متاح خلال 14 يوم بشرط عدم الاستخدام وسلامة التغليف. قطع الغيار متوفرة في الفرع.</div>
            </details>
          </div>

          <div class="share-row">${icon('share', 'ic--sm')} شارك المنتج:
            <a href="#" data-coming style="color:var(--brand)">فيسبوك</a> ·
            <a href="${waLink('شوف المنتج ده: ' + p.name)}" target="_blank" rel="noopener" style="color:var(--brand)">واتساب</a>
          </div>
        </div>
      </div>

      <section class="sec sec--tint">
        <div class="wrap">
          <div class="sec-head">
            <div><span class="eyebrow">يكمّل اختيارك</span><h2>منتجات مشابهة</h2></div>
            <a class="linkmore" href="#/shop/${p.cat}" data-nav="#/shop/${p.cat}">شوف القسم ${icon('arrow')}</a>
          </div>
          <div class="pgrid">${rel.map(productCard).join('')}</div>
        </div>
      </section>
    </div>`;
  }

  /* ---------- cart / checkout ---------- */
  function cartRows() {
    const items = cartItems();
    if (!items.length) {
      return `<div class="panel empty-cart">
        <div class="ec-ic">${icon('cart')}</div>
        <h3>سلتك فاضية</h3>
        <p>ابدأ تسوّق وشوف تشكيلة الأدوات الصحية والسباكة.</p>
        <a class="btn" href="#/shop" data-nav="#/shop">تسوّق دلوقتي</a>
      </div>`;
    }
    return `<div class="panel">
      <div class="panel-title">منتجات الطلب <span>${items.length} صنف</span></div>
      ${items.map(x => `
        <div class="cart-item">
          <a class="cart-thumb" href="#/product/${x.product.id}" data-nav="#/product/${x.product.id}"><img src="assets/products/${x.product.img}" alt="${x.product.name}"></a>
          <div class="cart-info">
            <a href="#/product/${x.product.id}" data-nav="#/product/${x.product.id}"><b>${x.product.name}</b></a>
            <span>${x.product.brand} · ${x.product.sku}</span>
            <div class="price"><b>${egp(x.product.price)} ج.م</b>${x.product.old ? `<s>${egp(x.product.old)}</s>` : ''}</div>
          </div>
          <div class="cart-actions">
            <button class="cart-remove" data-remove="${x.product.id}" aria-label="حذف">${icon('trash')}</button>
            <div class="cart-qty">
              <button data-cart-minus="${x.product.id}" aria-label="تقليل">${icon('minus', 'ic--sm')}</button>
              <span>${x.qty}</span>
              <button data-cart-plus="${x.product.id}" aria-label="زيادة">${icon('plus', 'ic--sm')}</button>
            </div>
          </div>
        </div>`).join('')}
      <div class="coupon-row">
        <input id="couponInput" placeholder="عندك كود خصم؟ اكتبه هنا" value="${state.coupon}" aria-label="كود الخصم">
        <button class="btn btn--ghost btn--sm" data-coupon>تطبيق</button>
      </div>
      ${state.coupon === 'SOBKY10' ? `<div style="font-size:10.5px;color:var(--brand);margin-top:8px">${icon('check', 'ic--sm')} تم تطبيق كود SOBKY10 — خصم 10%</div>` : ''}
    </div>`;
  }

  function cartScreen() {
    if (state.orderPlaced) return successScreen();
    const items = cartItems();
    const t = totals();
    const pct = Math.min(100, Math.round((t.sub / STORE.freeShip) * 100));
    return `
    <div class="screen">
      <div class="page-head">
        <div class="wrap">
          <nav class="crumbs"><a href="#/" data-nav="#/">الرئيسية</a><span class="sep">/</span><span>السلة</span></nav>
          <h1>إتمام الطلب</h1>
        </div>
      </div>
      <div class="wrap" style="padding-block:clamp(24px,4vw,38px)">
        <div class="steps">
          <span class="step active"><i>1</i><span>السلة</span></span><span class="step-sep"></span>
          <span class="step"><i>2</i><span>الشحن والدفع</span></span><span class="step-sep"></span>
          <span class="step"><i>3</i><span>التأكيد</span></span>
        </div>

        ${items.length ? `
        <div class="cart-layout">
          <div>
            ${cartRows()}
            <div class="panel">
              <div class="panel-title">بيانات الشحن <span>التوصيل داخل القاهرة والجيزة</span></div>
              <form class="form-grid" id="checkoutForm">
                <div class="field"><label>الاسم بالكامل</label><input required value="محمد عبد الرحمن"></div>
                <div class="field"><label>رقم الموبايل</label><input required inputmode="tel" value="012 2999 2099"></div>
                <div class="field"><label>المحافظة</label>
                  <select>${GOVS.map(g => `<option ${g === 'القاهرة' ? 'selected' : ''}>${g}</option>`).join('')}</select>
                </div>
                <div class="field"><label>المدينة / الحي</label><input required value="السبتية"></div>
                <div class="field field--full"><label>العنوان بالتفصيل</label><input required value="43 شارع عزب — الدور الثاني"></div>
                <div class="field field--full"><label>ملاحظات على الطلب (اختياري)</label><textarea placeholder="مثال: يرجى الاتصال قبل التوصيل…"></textarea></div>
              </form>
            </div>
            <div class="panel">
              <div class="panel-title">طريقة الدفع</div>
              <div class="pay-list">
                <label class="pay-opt"><input type="radio" name="pay" checked><div><b>كاش عند الاستلام</b><span>ادفع للمندوب أول ما يوصلك الطلب</span></div><span class="pay-ic">${icon('cash', 'ic--sm')}</span></label>
                <label class="pay-opt"><input type="radio" name="pay"><div><b>فودافون كاش / إنستاباي</b><span>تحويل فوري على رقم المتجر</span></div><span class="pay-ic">${icon('phone', 'ic--sm')}</span></label>
                <label class="pay-opt"><input type="radio" name="pay"><div><b>بطاقة بنكية</b><span>فيزا / ماستركارد — دفع آمن</span></div><span class="pay-ic">${icon('cash', 'ic--sm')}</span></label>
              </div>
            </div>
          </div>

          <aside class="summary">
            <div class="panel">
              <div class="panel-title">ملخص الطلب</div>
              <div class="sum-row"><span>الإجمالي الفرعي (${items.length} صنف)</span><b>${egp(t.sub)} ج.م</b></div>
              ${t.discount ? `<div class="sum-row"><span>خصم SOBKY10</span><b style="color:var(--brand)">− ${egp(t.discount)} ج.م</b></div>` : ''}
              <div class="sum-row"><span>الشحن</span>${t.shipping === 0 ? '<b class="free">مجاني</b>' : `<b>${egp(t.shipping)} ج.م</b>`}</div>
              ${t.sub < STORE.freeShip ? `
                <div class="ship-progress"><i style="width:${pct}%"></i></div>
                <div style="font-size:10px;color:var(--muted);margin-bottom:6px">فاضل ${egp(STORE.freeShip - t.sub)} ج.م وتاخد شحن مجاني</div>` : `
                <div style="font-size:10px;color:var(--brand);margin:6px 0;display:flex;align-items:center;gap:5px">${icon('check', 'ic--sm')} طلبك مؤهل للشحن المجاني</div>`}
              <div class="sum-row total"><span>الإجمالي</span><b>${egp(t.total)} ج.م</b></div>
              <button class="btn btn--block" data-place-order>تأكيد الطلب ${icon('arrow')}</button>
              <div class="summary-note">${icon('shield')} بياناتك محمية، ومفيش أي رسوم مخفية. هنتواصل معاك لتأكيد الطلب.</div>
            </div>
            <div class="panel" style="display:flex;align-items:center;gap:10px">
              <span class="trust-ic">${icon('headset')}</span>
              <div style="font-size:11px"><b style="display:block">محتاج مساعدة في الطلب؟</b><span style="color:var(--muted)">اتصل بينا <b dir="ltr">${STORE.phone}</b></span></div>
            </div>
          </aside>
        </div>` : `
        <div style="max-width:660px;margin-inline:auto">
          ${cartRows()}
          <div style="text-align:center;margin-top:18px"><a class="btn btn--ghost" href="#/shop" data-nav="#/shop">${icon('arrow')} رجوع للمتجر</a></div>
        </div>`}
      </div>
    </div>`;
  }

  function successScreen() {
    const t = totals();
    const total = state.lastTotal || t.total;
    return `
    <div class="screen">
      <div class="wrap">
        <div class="success">
          <div class="success-ic">${icon('check')}</div>
          <span class="eyebrow eyebrow--plain">تم تأكيد الطلب بنجاح</span>
          <h1>شكراً يا فندم… طلبك في إيد أمينة</h1>
          <p>هنتواصل معاك على الموبايل خلال دقائق لتأكيد العنوان وميعاد التوصيل.</p>
          <div class="order-no">${icon('box', 'ic--sm')} رقم الطلب: <b>${state.orderNo}</b></div>
          <div class="success-card">
            <div class="sum-row"><span>طريقة الدفع</span><b>كاش عند الاستلام</b></div>
            <div class="sum-row"><span>عنوان التوصيل</span><b>السبتية — القاهرة</b></div>
            <div class="sum-row"><span>ميعاد التوصيل المتوقع</span><b>خلال 48 ساعة</b></div>
            <div class="sum-row"><span>إجمالي الطلب</span><b>${egp(total)} ج.م</b></div>
          </div>
          <div class="btn-row">
            <a class="btn" href="#/track" data-nav="#/track">${icon('truck')} تتبّع الطلب</a>
            <a class="btn btn--ghost" href="#/" data-nav="#/">متابعة التسوّق</a>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ---------- tracking ---------- */
  function trackScreen() {
    const order = findProduct('mixer-set-th');
    const shower = findProduct('shattaf-grohe');
    return `
    <div class="screen">
      <div class="page-head">
        <div class="wrap">
          <nav class="crumbs"><a href="#/" data-nav="#/">الرئيسية</a><span class="sep">/</span><span>تتبع الطلب</span></nav>
          <h1>تتبّع طلبك</h1>
          <p class="ph-sub">اكتب رقم الطلب ورقم الموبايل اللي طلبت بيه، وهنقولك وصل لفين.</p>
        </div>
      </div>
      <div class="wrap track-wrap">
        <div class="track-card">
          <form class="track-form" id="trackForm">
            <div class="field"><label>رقم الطلب</label><input name="order" value="${state.orderNo}" placeholder="SB-1985-0000"></div>
            <div class="field"><label>رقم الموبايل</label><input name="phone" value="012 2999 2099" placeholder="01xxxxxxxxx"></div>
            <button class="btn" type="submit">${icon('search')} تتبّع</button>
          </form>
          ${state.tracked ? `
          <div class="track-body">
            <div class="track-head">
              <div><b>طلب رقم ${state.orderNo}</b><span>تم الطلب يوم 10 ديسمبر 2026 · 2 صنف</span></div>
              <span class="status-pill">مع مندوب التوصيل</span>
            </div>
            <div class="timeline">
              <div class="tl-item done">
                <span class="tl-dot">${icon('check')}</span>
                <div><b>تم استلام الطلب</b><span>اليوم 9:12 ص</span><p>وصلنا طلبك وبدأنا تجهيزه.</p></div>
              </div>
              <div class="tl-item done">
                <span class="tl-dot">${icon('box')}</span>
                <div><b>جاري التجهيز والتغليف</b><span>اليوم 11:40 ص</span><p>تم تجهيز القطع وفحصها قبل الشحن.</p></div>
              </div>
              <div class="tl-item active">
                <span class="tl-dot">${icon('truck')}</span>
                <div><b>مع مندوب التوصيل</b><span>اليوم 3:05 م</span><p>المندوب في الطريق إليك — هيتصل قبل الوصول بـ 15 دقيقة.</p></div>
              </div>
              <div class="tl-item">
                <span class="tl-dot">${icon('pin')}</span>
                <div><b>تم التسليم</b><span>متوقع: غداً قبل 6 م</span><p>الدفع عند الاستلام — ${egp(11500)} ج.م.</p></div>
              </div>
            </div>
            <div class="track-items">
              <div class="track-item"><img src="assets/products/${order.img}" alt=""> <span>${order.name} × 1</span><b class="ti-price">${egp(order.price)} ج.م</b></div>
              <div class="track-item"><img src="assets/products/${shower.img}" alt=""> <span>${shower.name} × 2</span><b class="ti-price">${egp(shower.price * 2)} ج.م</b></div>
            </div>
            <div class="track-help">${icon('headset', 'ic--sm')} في مشكلة في الطلب؟ كلّمنا وإحنا نحلها.
              <a class="btn btn--sm btn--wa" href="${waLink('استفسار عن الطلب ' + state.orderNo)}" target="_blank" rel="noopener">${icon('wa')} واتساب</a>
            </div>
          </div>` : ''}
        </div>
      </div>
    </div>`;
  }

  /* ---------- presentation panel ---------- */
  function presentation() {
    const { path } = parseHash();
    return `
    <div class="present ${state.present ? 'is-open' : ''}">
      ${state.present ? `
      <div class="present-panel">
        <div class="present-head">
          <div><b>هويات المتجر — 7 اتجاهات</b><span>كل هوية بلوجو مختلف من اللي بعتّهم</span></div>
          <button class="present-close" data-present-toggle aria-label="إغلاق">${icon('close', 'ic--sm')}</button>
        </div>
        <div class="present-grid">
          ${THEMES.map(t => `
            <button class="theme-card ${state.theme === t.id ? 'is-active' : ''}" data-theme-pick="${t.id}" data-logo="${t.logoMod}">
              <img src="${t.logo}" alt="">
              <span class="tc-body"><span class="tc-name">${t.name}</span><span class="tc-note">${t.note}</span></span>
              ${t.recommended ? '<span class="tc-rec">مقترح</span>' : ''}
            </button>`).join('')}
        </div>
        <div class="present-sub">الشاشات — جاهزة للعرض</div>
        <div class="present-screens">
          ${SCREENS.map(s => `<button data-nav="${s.route}" class="${path === s.route.replace('#', '') || (s.id === 'home' && path === '/') ? 'is-active' : ''}">${s.label}</button>`).join('')}
        </div>
        <div class="present-foot">
          <span>UI/UX Prototype · v1</span>
          <button data-clean-view>فتح نسخة نظيفة ↗</button>
        </div>
      </div>` : ''}
      <button class="present-fab" data-present-toggle>
        <span class="dots">
          <i style="background:#0f8a4b"></i><i style="background:#0b0b0b"></i><i style="background:#c8102e"></i><i style="background:#d4af37"></i><i style="background:#f97316"></i><i style="background:#c9a45c"></i><i style="background:#12294a"></i>
        </span>
        الهويات · 7
        ${icon('chev', 'arrow ic--sm')}
      </button>
    </div>`;
  }

  /* ---------- drawer ---------- */
  function drawer() {
    const t = theme();
    return `
    <div class="drawer-overlay ${state.menu ? 'is-open' : ''}" data-menu-close></div>
    <aside class="drawer ${state.menu ? 'is-open' : ''}" aria-label="القائمة">
      <div class="drawer-head">
        <a class="brand brand--${t.logoMod}" href="#/" data-nav="#/" data-menu-close>
          <img class="brand-mark brand-mark--${t.logoMod}" src="${t.logo}" alt="">
          <span class="brand-text"><b>السبكي</b><span>أدوات صحية وسباكة</span></span>
        </a>
        <button class="icon-btn" data-menu-close aria-label="إغلاق">${icon('close')}</button>
      </div>
      <div class="drawer-menu">
        <a href="#/" data-nav="#/" data-menu-close>الرئيسية ${icon('arrow')}</a>
        <a href="#/shop" data-nav="#/shop" data-menu-close>كل المنتجات ${icon('arrow')}</a>
        ${CATEGORIES.slice(0, 8).map(c => `<a href="#/shop/${c.id}" data-nav="#/shop/${c.id}" data-menu-close>${c.name} ${icon('arrow')}</a>`).join('')}
        <a href="#/cart" data-nav="#/cart" data-menu-close>السلة (${cartCount()}) ${icon('arrow')}</a>
        <a href="#/track" data-nav="#/track" data-menu-close>تتبع الطلب ${icon('arrow')}</a>
      </div>
      <div class="drawer-foot">
        <a class="drawer-phone" href="tel:${STORE.phoneRaw}">${icon('phone', 'ic--sm')} ${STORE.phone}</a>
        <a class="btn btn--wa btn--block" href="${waLink()}" target="_blank" rel="noopener">${icon('wa')} اطلب على واتساب</a>
      </div>
    </aside>`;
  }

  /* ---------- render ---------- */
  function render(keepScroll) {
    const y = window.scrollY;
    const { path } = parseHash();
    document.documentElement.dataset.theme = state.theme;
    const t = theme();

    let screen;
    if (path === '/' || path === '') screen = homeScreen();
    else if (path.startsWith('/shop')) screen = shopScreen();
    else if (path.startsWith('/product/')) screen = productScreen(path.split('/')[2]);
    else if (path === '/cart') screen = cartScreen();
    else if (path === '/track') screen = trackScreen();
    else screen = homeScreen();

    app.innerHTML = `${header()}${screen}${footer()}${drawer()}`;
    presentRoot.innerHTML = presentation();
    if (!cleanMode) document.body.classList.remove('hide-present');
    document.title = `${STORE.nameFull} — أدوات صحية وسباكة`;

    if (keepScroll) requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-nav],[data-add],[data-wish],[data-theme-pick],[data-present-toggle],[data-menu-open],[data-menu-close],[data-personal],[data-coming],[data-coupon],[data-place-order],[data-filter-toggle],[data-thumb],[data-color],[data-pdp-plus],[data-pdp-minus],[data-pdp-add],[data-cart-plus],[data-cart-minus],[data-remove],[data-clean-view]');
    if (!el) return;

    if (el.matches('[data-nav]')) {
      e.preventDefault();
      const dest = el.getAttribute('data-nav');
      if (el.hasAttribute('data-menu-close')) state.menu = false;
      if (el.closest('.present-panel')) state.present = false;
      go(dest);
      return;
    }
    if (el.matches('[data-theme-pick]')) {
      const id = el.getAttribute('data-theme-pick');
      state.theme = id;
      localStorage.setItem('sb-theme', id);
      render(true);
      return;
    }
    if (el.matches('[data-present-toggle]')) {
      state.present = !state.present;
      presentRoot.innerHTML = presentation();
      return;
    }
    if (el.matches('[data-clean-view]')) {
      window.open(location.pathname + '?clean=1' + location.hash, '_blank');
      return;
    }
    if (el.matches('[data-menu-open]')) { state.menu = true; document.body.classList.add('no-scroll'); render(true); return; }
    if (el.matches('[data-menu-close]')) { state.menu = false; document.body.classList.remove('no-scroll'); render(true); return; }
    if (el.matches('[data-personal]')) { toast('حساب العميل هيتضاف في النسخة القادمة'); return; }
    if (el.matches('[data-coming]')) { e.preventDefault(); toast('الميزة دي هتتضاف في المرحلة الجاية'); return; }
    if (el.matches('[data-add]')) { addToCart(el.getAttribute('data-add'), 1); return; }
    if (el.matches('[data-wish]')) { el.classList.toggle('is-on'); toast(el.classList.contains('is-on') ? 'اتضاف للمفضلة' : 'اتشال من المفضلة'); return; }

    if (el.matches('[data-thumb]')) {
      const src = el.getAttribute('data-thumb');
      const main = document.getElementById('pdpMainImg');
      if (main) main.src = src;
      document.querySelectorAll('[data-thumb]').forEach(t => t.classList.remove('active'));
      el.classList.add('active');
      return;
    }
    if (el.matches('[data-color]')) {
      document.querySelectorAll('[data-color]').forEach(s => s.classList.remove('active'));
      el.classList.add('active');
      return;
    }
    if (el.matches('[data-pdp-plus]')) { state.pdpQty++; document.getElementById('pdpQty').textContent = state.pdpQty; return; }
    if (el.matches('[data-pdp-minus]')) { state.pdpQty = Math.max(1, state.pdpQty - 1); document.getElementById('pdpQty').textContent = state.pdpQty; return; }
    if (el.matches('[data-pdp-add]')) {
      const id = el.getAttribute('data-pdp-add');
      addToCart(id, state.pdpQty);
      state.pdpQty = 1;
      const q = document.getElementById('pdpQty');
      if (q) q.textContent = '1';
      return;
    }
    if (el.matches('[data-cart-plus]')) {
      const id = el.getAttribute('data-cart-plus');
      state.cart[id] = (state.cart[id] || 0) + 1; saveCart(); refreshBadges(); render(true); return;
    }
    if (el.matches('[data-cart-minus]')) {
      const id = el.getAttribute('data-cart-minus');
      state.cart[id] = Math.max(0, (state.cart[id] || 0) - 1);
      if (!state.cart[id]) delete state.cart[id];
      saveCart(); refreshBadges(); render(true); return;
    }
    if (el.matches('[data-remove]')) {
      delete state.cart[el.getAttribute('data-remove')];
      saveCart(); refreshBadges(); render(true); toast('تم حذف المنتج من السلة'); return;
    }
    if (el.matches('[data-filter-toggle]')) {
      state.filtersOpen = !state.filtersOpen;
      el.closest('.filters').classList.toggle('mobile-open', state.filtersOpen);
      return;
    }
    if (el.matches('[data-coupon]')) {
      const input = document.getElementById('couponInput');
      const code = (input.value || '').trim().toUpperCase();
      if (code === 'SOBKY10') {
        state.coupon = 'SOBKY10';
        render(true);
        toast('تم تطبيق خصم 10%');
      } else {
        toast('كود الخصم غير صحيح — جرّب SOBKY10');
      }
      return;
    }
    if (el.matches('[data-place-order]')) {
      state.orderNo = 'SB-1985-' + Math.floor(1000 + Math.random() * 8999);
      state.lastTotal = totals().total;
      state.orderPlaced = true;
      state.cart = {};
      saveCart();
      refreshBadges();
      render();
      toast('تم تأكيد طلبك بنجاح');
      return;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-brand]')) {
      const b = e.target.value;
      state.brands = e.target.checked ? state.brands.concat(b) : state.brands.filter(x => x !== b);
      render(true);
      return;
    }
    if (e.target.matches('[data-sort]')) {
      state.sort = e.target.value;
      render(true);
    }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.id === 'searchForm') {
      const q = document.getElementById('searchInput').value.trim();
      go(q ? `#/shop?q=${encodeURIComponent(q)}` : '#/shop');
      return;
    }
    if (f.id === 'trackForm') {
      state.tracked = true;
      render(true);
      toast('تم العثور على طلبك');
      return;
    }
    if (f.id === 'newsletterForm') {
      f.reset();
      toast('تم تسجيل بريدك — هنبعتلك العروض');
      return;
    }
    if (f.id === 'checkoutForm') {
      state.orderNo = 'SB-1985-' + Math.floor(1000 + Math.random() * 8999);
      state.lastTotal = totals().total;
      state.orderPlaced = true;
      state.cart = {};
      saveCart();
      refreshBadges();
      render();
      toast('تم تأكيد طلبك بنجاح');
    }
  });

  window.addEventListener('hashchange', () => {
    state.menu = false;
    document.body.classList.remove('no-scroll');
    render();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.menu) {
      state.menu = false;
      document.body.classList.remove('no-scroll');
      render(true);
    }
  });

  if (cleanMode) document.body.classList.add('hide-present');
  render();
})();
