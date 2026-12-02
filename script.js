const PRODUCTS = [
  // Section 1: مختارات العزومات (5 items)
  {
    id: 'fillet-whole',
    section: 'feasts',
    name: 'عرق فلتو بقري بلدي كامل',
    price: 980,
    category: 'اللحوم الطازجة',
    description: 'عرق فلتو بقري بلدي طري تمامًا، مجهز ومربوط بخيط الجزار وجاهز للتحمير أو التقطيع لستيك فيليه فاخر.',
    image: './assets/prod-1.jpg',
    weights: [
      { label: '١ كجم', multiplier: 1 },
      { label: '١.٥ كجم', multiplier: 1.5 },
      { label: '٢ كجم', multiplier: 2 }
    ],
    cuts: ['عرق كامل مربوط', 'ميداليون ستيك', 'تقطيع خاص حسب الطلب']
  },
  {
    id: 'lamb-leg',
    section: 'feasts',
    name: 'فخذ ضاني برقي متبل للشواء',
    price: 890,
    category: 'اللحوم الطازجة',
    description: 'فخذ ضأن برقي طازج من مراعي مطروح، متبل بالأعشاب الطبيعية والروزماري وجاهز للفرن.',
    image: './assets/prod-2.jpg',
    weights: [
      { label: '١.٥ كجم', multiplier: 1 },
      { label: '٢ كجم', multiplier: 1.33 },
      { label: '٢.٥ كجم', multiplier: 1.65 }
    ],
    cuts: ['كامل بالعظم', 'مخلي ومربوط', 'مقطع شرائح']
  },
  {
    id: 'feast-box',
    section: 'feasts',
    name: 'بوكس العزومة الكبير (٤ كجم)',
    price: 1350,
    category: 'بوكسات العزومات',
    description: 'تشكيلة متكاملة للعزومات تشمل ريش ضاني، ستيك إنتركوت، مكعبات موزة، وسجق بلدي طازج.',
    image: './assets/prod-3.jpg',
    weights: [
      { label: '٤ كجم', multiplier: 1 },
      { label: '٦ كجم', multiplier: 1.48 }
    ],
    cuts: ['تقطيع مشاوي', 'تقطيع طواجن ومشاوي']
  },
  {
    id: 'prime-rib',
    section: 'feasts',
    name: 'ضلع برايم ريب معتّق',
    price: 1650,
    category: 'اللحوم الطازجة',
    description: 'قطعة برايم ريب فاخرة معتّقة لمدة ٢١ يومًا لتعزيز الطراوة والنكهة الغنية عند الشواء البطيء.',
    image: './assets/prod-4.jpg',
    weights: [
      { label: '١.٥ كجم', multiplier: 1 },
      { label: '٢ كجم', multiplier: 1.32 }
    ],
    cuts: ['بالعظم كامل', 'شرائح سميكة']
  },
  {
    id: 'grill-assortment',
    section: 'feasts',
    name: 'تشكيلة مشاوي الجزار (٢.٥ كجم)',
    price: 920,
    category: 'بوكسات العزومات',
    description: 'مجموعة مثالية للشواء تضم ريش، كباب حلة، كفتة بلدي متبلة، وشيش لحم طازج.',
    image: './assets/recipe-3.jpg',
    weights: [
      { label: '٢.٥ كجم', multiplier: 1 },
      { label: '٥ كجم', multiplier: 1.95 }
    ],
    cuts: ['جاهز على الشواية', 'تتبيلة خفيفة']
  },

  // Section 2: توصيات الجزار (5 items)
  {
    id: 'ribeye-aged',
    section: 'recommended',
    name: 'ستيك ريب آي بلدي معتّق',
    price: 480,
    category: 'اللحوم الطازجة',
    description: 'شريحة ريب آي غنية بالتعريق الدهني الطبيعي، مثالية للطهي في المقلاة بالزبدة والثوم.',
    image: './assets/prod-6.jpg',
    weights: [
      { label: '٥٠٠ جم', multiplier: 0.5 },
      { label: '١ كجم', multiplier: 1 },
      { label: '٢ كجم', multiplier: 2 }
    ],
    cuts: ['سمك ٢.٥ سم', 'سمك ٣.٥ سم']
  },
  {
    id: 'cote-de-boeuf',
    section: 'recommended',
    name: 'كوت دي بوف بالعظم',
    price: 770,
    category: 'اللحوم الطازجة',
    description: 'قطعة كوت دي بوف سميكة بالعظم مثالية للمشاركة، تقدم تجربة طعم استثنائية لمحبي الستيك.',
    image: './assets/prod-4.jpg',
    weights: [
      { label: '١ كجم', multiplier: 1 },
      { label: '١.٥ كجم', multiplier: 1.48 }
    ],
    cuts: ['بالعظم كامل', 'مجهز للفرن والشواء']
  },
  {
    id: 'shank-cubes',
    section: 'recommended',
    name: 'مكعبات موزة بقري للطواجن',
    price: 385,
    category: 'اللحوم الطازجة',
    description: 'مكعبات موزة بلدي صافية تذوب في الطواجن واليخنات، مقطعة بأحجام متساوية.',
    image: './assets/recipe-2.jpg',
    weights: [
      { label: '٥٠٠ جم', multiplier: 0.5 },
      { label: '١ كجم', multiplier: 1 },
      { label: '٢ كجم', multiplier: 2 }
    ],
    cuts: ['مكعبات متوسطة', 'مكعبات كبيرة للطاجن']
  },
  {
    id: 'minced-lean',
    section: 'recommended',
    name: 'لحم مفروم بلدي قليل الدهن',
    price: 375,
    category: 'اللحوم الطازجة',
    description: 'لحم بقري بلدي مفروم طازج يوميًا بنسبة دهن متوازنة (١٠٪)، مثالي للكفتة والبرجر والصلصات.',
    image: './assets/prod-9.jpg',
    weights: [
      { label: '٥٠٠ جم', multiplier: 0.5 },
      { label: '١ كجم', multiplier: 1 },
      { label: '٢ كجم', multiplier: 2 }
    ],
    cuts: ['فرم ناعم', 'فرم خشن']
  },
  {
    id: 'lamb-chops',
    section: 'recommended',
    name: 'ريش ضاني بلدي للشواء',
    price: 440,
    category: 'اللحوم الطازجة',
    description: 'ريش ضأن بلدي منظفة ومشذبة بعناية، طرية وسريعة النضج على الفحم أو الجريل.',
    image: './assets/prod-10.jpg',
    weights: [
      { label: '٥٠٠ جم', multiplier: 0.5 },
      { label: '١ كجم', multiplier: 1 },
      { label: '٢ كجم', multiplier: 2 }
    ],
    cuts: ['ريش مفردة', 'راك كامل']
  }
];

const REVIEWS = [
  {
    author: 'أحمد المنشاوي',
    quote: 'التغليف المبرد ممتاز جدًا واللحمة وصلت طازجة ووزنها مظبوط بالمللي. تجربة راقية جدًا.',
    date: 'القاهرة · منذ يومين'
  },
  {
    author: 'سارة عبد الرحمن',
    quote: 'عرق الفلتو والريش الضاني كانوا أكثر من رائعين في عزومة العائلة، والتقطيع نظيف ومرتب.',
    date: 'الجيزة · منذ ٥ أيام'
  },
  {
    author: 'كريم الشهاوي',
    quote: 'أول مرة أطلب ستيك معتّق أونلاين وتطلع النتيجة زي المطاعم المتخصصة بالضبط.',
    date: 'الشيخ زايد · منذ أسبوع'
  },
  {
    author: 'منى الديب',
    quote: 'المفروم قليل الدهن نضيف جدًا ومفيهوش أي زفارة، والالتزام بموعد التوصيل يستحق التقدير.',
    date: 'التجمع الخامس · منذ أسبوعين'
  },
  {
    author: 'طارق جلال',
    quote: 'بوكس العزومة وفر عليّ وقت كبير جدًا وكل قطعة مكتوب عليها اسمها وتاريخ الذبح.',
    date: 'الإسكندرية · منذ ٣ أسابيع'
  }
];

const RECIPES = [
  {
    id: 'ribeye-butter',
    title: 'طريقة تحضير ستيك الريب آي بالزبدة والأعشاب',
    image: './assets/recipe-1.jpg',
    time: '٢٠ دقيقة',
    summary: 'اترك الستيك يصل لدرجة حرارة الغرفة، تبّله بملح البحر والفلفل الأسود، ثم اشوه في مقلاة ساخنة جدًا مع الزبدة والثوم والروزماري لمدة ٣ دقائق لكل وجه.'
  },
  {
    id: 'shank-tagine',
    title: 'أسرار طاجن الموزة البقري بالبصل المكرمل',
    image: './assets/recipe-2.jpg',
    time: '٩٠ دقيقة',
    summary: 'شوّح مكعبات الموزة أولًا لإغلاق المسام، ثم أضف البصل المكرمل ومرق العظم وورق اللورا وادخله فرنًا هادئًا حتى يذوب اللحم.'
  },
  {
    id: 'lamb-rosemary',
    title: 'طريقة شوي ريش الضأن بتتبيلة الروزماري والثوم',
    image: './assets/recipe-3.jpg',
    time: '٣٥ دقيقة',
    summary: 'انقع الريش في زيت الزيتون مع الثوم المهروس والروزماري وقشر الليمون لمدة ساعتين، ثم اشوها على حرارة متوسطة لتحتفظ بعصارتها.'
  },
  {
    id: 'roast-control',
    title: 'كيف تتحكم في درجة تسوية اللحم في الفرن',
    image: './assets/hero-butcher.jpg',
    time: 'دليل الجزار',
    summary: 'استخدم مقياس حرارة اللحم للحصول على تسوية مثالية، واحرص دائمًا على إراحة اللحم ١٠ دقائق بعد خروجه من الفرن قبل التقطيع.'
  }
];

let cart = [
  {
    id: 'ribeye-aged',
    name: 'ستيك ريب آي بلدي معتّق',
    weight: '١ كجم',
    cut: 'سمك ٢.٥ سم',
    price: 480,
    qty: 1,
    image: './assets/prod-6.jpg'
  }
];

let activeProduct = null;
let selectedWeightIndex = 0;
let selectedCutIndex = 0;
let autoScrollTimer = null;
let isPaused = false;

function formatPrice(value) {
  return `${Math.round(value).toLocaleString('ar-EG')} ج.م`;
}

function renderProducts(sectionName, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = PRODUCTS.filter((p) => p.section === sectionName);
  container.innerHTML = items
    .map(
      (p) => `
      <article class="product-card" data-product-id="${p.id}" tabindex="0" role="button" aria-label="عرض تفاصيل ${p.name}">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">${formatPrice(p.price)}</p>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('.product-card').forEach((card) => {
    const open = () => openQuickView(card.dataset.productId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderReviews() {
  const track = document.getElementById('reviews-track');
  if (!track) return;
  const starSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
  track.innerHTML = REVIEWS.map(
    (r) => `
    <article class="review-card">
      <div class="review-card-top">
        <div class="review-author-row">
          <span class="review-author">${r.author}</span>
          <span class="review-verified">✓ عميل موثق</span>
        </div>
        <div class="stars-row" aria-label="تقييم 5 من 5">${starSvg.repeat(5)}</div>
        <p class="review-quote">"${r.quote}"</p>
      </div>
      <span class="review-date">${r.date}</span>
    </article>
  `
  ).join('');
}

function renderRecipes() {
  const grid = document.getElementById('recipes-grid');
  if (!grid) return;
  grid.innerHTML = RECIPES.map(
    (r) => `
    <article class="recipe-card" data-recipe-id="${r.id}" tabindex="0" role="button">
      <div class="recipe-img-wrap">
        <img src="${r.image}" alt="${r.title}" loading="lazy">
      </div>
      <h3 class="recipe-title">${r.title}</h3>
    </article>
  `
  ).join('');

  grid.querySelectorAll('.recipe-card').forEach((card) => {
    card.addEventListener('click', () => openRecipeModal(card.dataset.recipeId));
  });
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  activeProduct = product;
  selectedWeightIndex = 0;
  selectedCutIndex = 0;

  document.getElementById('qv-image').src = product.image;
  document.getElementById('qv-image').alt = product.name;
  document.getElementById('qv-title').textContent = product.name;
  document.getElementById('qv-desc').textContent = product.description;

  const renderOptions = () => {
    const weightObj = product.weights[selectedWeightIndex];
    const unitPrice = product.price * weightObj.multiplier;
    document.getElementById('qv-price').textContent = formatPrice(unitPrice);

    const wWrap = document.getElementById('qv-weights');
    wWrap.innerHTML = product.weights
      .map(
        (w, i) =>
          `<button type="button" class="option-pill ${i === selectedWeightIndex ? 'active' : ''}" data-idx="${i}">${w.label}</button>`
      )
      .join('');
    wWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedWeightIndex = Number(btn.dataset.idx);
        renderOptions();
      });
    });

    const cWrap = document.getElementById('qv-cuts');
    cWrap.innerHTML = product.cuts
      .map(
        (c, i) =>
          `<button type="button" class="option-pill ${i === selectedCutIndex ? 'active' : ''}" data-idx="${i}">${c}</button>`
      )
      .join('');
    cWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCutIndex = Number(btn.dataset.idx);
        renderOptions();
      });
    });
  };

  renderOptions();
  document.getElementById('quickview-modal').classList.add('open');
}

function openRecipeModal(recipeId) {
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return;
  document.getElementById('recipe-modal-img').src = recipe.image;
  document.getElementById('recipe-modal-img').alt = recipe.title;
  document.getElementById('recipe-modal-title').textContent = recipe.title;
  document.getElementById('recipe-modal-time').textContent = `وقت التحضير: ${recipe.time}`;
  document.getElementById('recipe-modal-summary').textContent = recipe.summary;
  document.getElementById('recipe-modal').classList.add('open');
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalQty;
  countEl.style.display = totalQty > 0 ? 'block' : 'none';

  const itemsWrap = document.getElementById('cart-items');
  if (cart.length === 0) {
    itemsWrap.innerHTML = `<p style="text-align:center;color:var(--navy-muted);margin-top:40px;">سلة التسوق فارغة حاليًا.</p>`;
  } else {
    itemsWrap.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <div style="font-family:var(--font-serif);font-size:1rem;color:var(--navy);">${item.name}</div>
          <div style="font-family:var(--font-ui);font-size:0.78rem;color:var(--navy-muted);">${item.weight} · ${item.cut}</div>
          <div style="font-family:var(--font-ui);font-size:0.85rem;margin-top:4px;">${formatPrice(item.price * item.qty)}</div>
        </div>
        <div class="qty-controls">
          <button type="button" data-action="dec" data-idx="${idx}" aria-label="إنقاص الكمية">-</button>
          <span>${item.qty}</span>
          <button type="button" data-action="inc" data-idx="${idx}" aria-label="زيادة الكمية">+</button>
        </div>
      </div>
    `
      )
      .join('');

    itemsWrap.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        if (btn.dataset.action === 'inc') {
          cart[idx].qty += 1;
        } else {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        updateCartUI();
      });
    });
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
}

function setupMegaMenus() {
  const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-link');
    item.addEventListener('mouseenter', () => item.classList.add('open'));
    item.addEventListener('mouseleave', () => item.classList.remove('open'));
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = item.classList.contains('open');
      dropdownItems.forEach((other) => other.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item.has-dropdown')) {
      dropdownItems.forEach((item) => item.classList.remove('open'));
    }
  });
}

function setupReviewsCarousel() {
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');
  const pauseBtn = document.getElementById('reviews-pause');

  const scrollStep = (dir) => {
    const step = Math.max(track.clientWidth * 0.5, 280);
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  prevBtn.addEventListener('click', () => scrollStep(1));
  nextBtn.addEventListener('click', () => scrollStep(-1));

  const startAuto = () => {
    if (autoScrollTimer) clearInterval(autoScrollTimer);
    autoScrollTimer = setInterval(() => {
      if (isPaused) return;
      if (Math.abs(track.scrollLeft) + track.clientWidth >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollStep(-1);
      }
    }, 4500);
  };

  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? '▶ تشغيل' : '❚❚ إيقاف مؤقت';
  });

  startAuto();
}

function setupModalsAndDrawers() {
  // Cart drawer
  const cartDrawer = document.getElementById('cart-drawer-backdrop');
  document.getElementById('open-cart-btn').addEventListener('click', () => cartDrawer.classList.add('open'));
  document.getElementById('close-cart-btn').addEventListener('click', () => cartDrawer.classList.remove('open'));
  cartDrawer.addEventListener('click', (e) => {
    if (e.target === cartDrawer) cartDrawer.classList.remove('open');
  });

  // Quick view add to cart
  document.getElementById('qv-add-btn').addEventListener('click', () => {
    if (!activeProduct) return;
    const weightObj = activeProduct.weights[selectedWeightIndex];
    const cutLabel = activeProduct.cuts[selectedCutIndex];
    const unitPrice = Math.round(activeProduct.price * weightObj.multiplier);
    const existing = cart.find(
      (c) => c.id === activeProduct.id && c.weight === weightObj.label && c.cut === cutLabel
    );
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: activeProduct.id,
        name: activeProduct.name,
        weight: weightObj.label,
        cut: cutLabel,
        price: unitPrice,
        qty: 1,
        image: activeProduct.image
      });
    }
    updateCartUI();
    document.getElementById('quickview-modal').classList.remove('open');
    cartDrawer.classList.add('open');
  });

  // Search modal
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const renderSearch = (query) => {
    const q = query.trim();
    const matches = q
      ? PRODUCTS.filter((p) => p.name.includes(q) || p.category.includes(q))
      : PRODUCTS.slice(0, 4);
    searchResults.innerHTML = matches.length
      ? matches
          .map(
            (p) => `
          <div class="product-card" data-search-id="${p.id}" style="flex-direction:row;gap:12px;align-items:center;border:1px solid var(--border-subtle);padding:8px;background:var(--bg-white);">
            <img src="${p.image}" alt="${p.name}" style="width:56px;height:56px;object-fit:cover;">
            <div>
              <div style="font-family:var(--font-serif);font-size:0.95rem;">${p.name}</div>
              <div style="font-family:var(--font-ui);font-size:0.82rem;color:var(--navy-muted);">${formatPrice(p.price)}</div>
            </div>
          </div>
        `
          )
          .join('')
      : `<p style="grid-column:1/-1;text-align:center;color:var(--navy-muted);">لا توجد منتجات مطابقة لبحثك.</p>`;

    searchResults.querySelectorAll('[data-search-id]').forEach((el) => {
      el.addEventListener('click', () => {
        searchModal.classList.remove('open');
        openQuickView(el.dataset.searchId);
      });
    });
  };

  document.getElementById('open-search-btn').addEventListener('click', () => {
    searchModal.classList.add('open');
    renderSearch('');
    setTimeout(() => searchInput.focus(), 50);
  });
  searchInput.addEventListener('input', (e) => renderSearch(e.target.value));

  // Close all modals
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
    const closeBtn = backdrop.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => backdrop.classList.remove('open'));
    }
  });

  // Mobile nav toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  mobileBtn.addEventListener('click', () => {
    mobileDrawer.classList.toggle('open');
  });

  // Policies popover
  const policiesBtn = document.getElementById('policies-trigger');
  const policiesPopover = document.getElementById('policies-popover');
  policiesBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    policiesPopover.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.policies-wrap')) {
      policiesPopover.classList.remove('open');
    }
  });

  // Newsletter form
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterStatus = document.getElementById('newsletter-status');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    if (!email) return;
    newsletterStatus.textContent = `تم تسجيل ${email} في القائمة البريدية بنجاح.`;
    newsletterForm.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts('feasts', 'feasts-grid');
  renderProducts('recommended', 'recommended-grid');
  renderReviews();
  renderRecipes();
  updateCartUI();
  setupMegaMenus();
  setupReviewsCarousel();
  setupModalsAndDrawers();
});
