// ─── Cart Management ─────────────────────────────────────────
const Cart = {
  items: JSON.parse(localStorage.getItem('stylo_cart') || '[]'),

  save() {
    localStorage.setItem('stylo_cart', JSON.stringify(this.items));
    this.updateBadge();
    this.dispatchUpdate();
  },

  dispatchUpdate() {
    document.dispatchEvent(new CustomEvent('cartUpdated', { detail: this.getSummary() }));
  },

  add(productId, size = 'M', color = null, qty = 1) {
    const product = getProductById(productId);
    if (!product || !product.inStock) return false;

    const key = `${productId}-${size}`;
    const existing = this.items.find(i => i.key === key);

    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      this.items.push({
        key, id: productId, size, color: color || product.colors[0],
        qty, name: product.name, brand: product.brand,
        price: product.price, image: product.image
      });
    }
    this.save();
    return true;
  },

  remove(key) {
    this.items = this.items.filter(i => i.key !== key);
    this.save();
  },

  updateQty(key, qty) {
    const item = this.items.find(i => i.key === key);
    if (!item) return;
    if (qty < 1) { this.remove(key); return; }
    item.qty = Math.min(qty, 10);
    this.save();
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  subtotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  discount() {
    const original = this.items.reduce((sum, i) => {
      const p = getProductById(i.id);
      return sum + (p ? p.originalPrice * i.qty : i.price * i.qty);
    }, 0);
    return Math.max(0, original - this.subtotal());
  },

  shipping() {
    return this.subtotal() >= 999 ? 0 : 79;
  },

  total() {
    return this.subtotal() + this.shipping();
  },

  getSummary() {
    return {
      count: this.count(),
      subtotal: this.subtotal(),
      discount: this.discount(),
      shipping: this.shipping(),
      total: this.total()
    };
  },

  clear() {
    this.items = [];
    this.save();
  },

  updateBadge() {
    const count = this.count();
    document.querySelectorAll('.cart-badge').forEach(el => {
      el.textContent = count;
      el.classList.toggle('show', count > 0);
    });
  }
};

// Initialize badge on load
document.addEventListener('DOMContentLoaded', () => Cart.updateBadge());

// ─── Wishlist ─────────────────────────────────────────────────
const Wishlist = {
  items: JSON.parse(localStorage.getItem('stylo_wishlist') || '[]'),

  save() { localStorage.setItem('stylo_wishlist', JSON.stringify(this.items)); },

  toggle(id) {
    const idx = this.items.indexOf(id);
    if (idx > -1) { this.items.splice(idx, 1); this.save(); return false; }
    else { this.items.push(id); this.save(); return true; }
  },

  has(id) { return this.items.includes(id); }
};

// ─── Auth State ───────────────────────────────────────────────
const Auth = {
  user: JSON.parse(localStorage.getItem('stylo_user') || 'null'),

  login(name, email, password) {
    const users = JSON.parse(localStorage.getItem('stylo_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, msg: 'Invalid email or password.' };
    this.user = { name: found.name, email: found.email, avatar: found.avatar };
    localStorage.setItem('stylo_user', JSON.stringify(this.user));
    return { success: true };
  },

  register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('stylo_users') || '[]');
    if (users.find(u => u.email === email)) return { success: false, msg: 'Email already registered.' };
    const newUser = { name, email, password, avatar: name[0].toUpperCase(), createdAt: Date.now() };
    users.push(newUser);
    localStorage.setItem('stylo_users', JSON.stringify(users));
    this.user = { name, email, avatar: name[0].toUpperCase() };
    localStorage.setItem('stylo_user', JSON.stringify(this.user));
    return { success: true };
  },

  logout() {
    this.user = null;
    localStorage.removeItem('stylo_user');
    window.location.href = 'index.html';
  },

  isLoggedIn() { return !!this.user; }
};

// ─── Toast Notification ───────────────────────────────────────
function showToast(msg, type = 'success', icon = '✓') {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon"></span><span class="toast-msg"></span>`;
    document.body.appendChild(toast);
  }

  toast.querySelector('.toast-icon').textContent = icon;
  toast.querySelector('.toast-msg').textContent = msg;
  toast.className = `toast toast-${type} show`;

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─── Scroll Reveal ────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));
}

// ─── Navbar Scroll ────────────────────────────────────────────
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }
}

// ─── Particle Canvas (Bubble Visuals) ─────────────────────────
function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, particles = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 20;
      this.r = Math.random() * 3 + 1;
      this.speed = Math.random() * 0.5 + 0.2;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.hue = Math.random() > 0.5 ? 258 : 330; // purple or pink
      this.xDrift = (Math.random() - 0.5) * 0.4;
      this.pulseSpeed = Math.random() * 0.02 + 0.01;
      this.pulsePhase = Math.random() * Math.PI * 2;
    }

    update(t) {
      this.y -= this.speed;
      this.x += this.xDrift;
      this.pulsePhase += this.pulseSpeed;
      const pulse = Math.sin(this.pulsePhase) * 0.3;
      this.currentOpacity = Math.max(0, this.opacity + pulse * 0.2);

      if (this.y < -20) this.reset();
    }

    draw() {
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 3);
      grad.addColorStop(0, `hsla(${this.hue}, 80%, 70%, ${this.currentOpacity})`);
      grad.addColorStop(1, `hsla(${this.hue}, 80%, 70%, 0)`);

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  resize();
  window.addEventListener('resize', resize);

  // Create particles
  for (let i = 0; i < 80; i++) particles.push(new Particle());

  let t = 0;
  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    t++;
    particles.forEach(p => { p.update(t); p.draw(); });
    requestAnimationFrame(animate);
  };
  animate();
}

// ─── Product Card Renderer ─────────────────────────────────────
function renderProductCard(product) {
  const disc = getDiscount(product.originalPrice, product.price);
  const badgeMap = {
    sale: '<span class="badge badge-sale-tag">Sale</span>',
    new: '<span class="badge badge-new-tag">New</span>',
    trending: '<span class="badge badge-trending">🔥 Hot</span>'
  };
  const badge = product.badge ? badgeMap[product.badge] || '' : '';
  const inWishlist = Wishlist.has(product.id);

  return `
    <div class="product-card reveal" data-id="${product.id}" onclick="viewProduct(${product.id})">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-badges">${badge}${!product.inStock ? '<span class="badge badge-sold-out">Sold Out</span>' : ''}</div>
        <div class="product-actions-hover">
          <button class="product-quick-btn wishlist-btn ${inWishlist ? 'active' : ''}" 
            onclick="toggleWishlist(event, ${product.id})" title="Wishlist">
            ${inWishlist ? '♥' : '♡'}
          </button>
          <button class="product-quick-btn" onclick="quickView(event,${product.id})" title="Quick View">👁</button>
          <button class="product-quick-btn" onclick="shareProduct(event,${product.id})" title="Share">↗</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(product.rating))}${product.rating%1>=0.5?'★':''}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price-row">
          <div class="price-wrap">
            <span class="price">${formatPrice(product.price)}</span>
            <span class="price-original">${formatPrice(product.originalPrice)}</span>
            <span class="price-off">${disc}% off</span>
          </div>
          <button class="btn-add-cart" id="cart-btn-${product.id}"
            onclick="addToCartFromCard(event, ${product.id})" 
            title="Add to Cart" ${!product.inStock ? 'disabled' : ''}>
            +
          </button>
        </div>
      </div>
    </div>
  `;
}

// ─── Product Actions ──────────────────────────────────────────
function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

function addToCartFromCard(e, id) {
  e.stopPropagation();
  const product = getProductById(id);
  if (!product || !product.inStock) return;

  const added = Cart.add(id, product.sizes[2] || product.sizes[0]);
  if (added) {
    const btn = document.getElementById(`cart-btn-${id}`);
    if (btn) {
      btn.textContent = '✓';
      btn.classList.add('added');
      setTimeout(() => { btn.textContent = '+'; btn.classList.remove('added'); }, 1500);
    }
    showToast(`${product.name.split('—')[0].trim()} added to cart!`, 'success', '🛍️');
  }
}

function toggleWishlist(e, id) {
  e.stopPropagation();
  const added = Wishlist.toggle(id);
  const btn = e.currentTarget;
  btn.classList.toggle('active', added);
  btn.textContent = added ? '♥' : '♡';
  const product = getProductById(id);
  showToast(
    added ? `Added to wishlist!` : `Removed from wishlist`,
    'success', added ? '♥' : '♡'
  );
}

function quickView(e, id) {
  e.stopPropagation();
  viewProduct(id);
}

function shareProduct(e, id) {
  e.stopPropagation();
  const product = getProductById(id);
  if (navigator.share) {
    navigator.share({ title: product.name, text: `Check out ${product.name}`, url: `product.html?id=${id}` });
  } else {
    navigator.clipboard.writeText(window.location.origin + `/product.html?id=${id}`);
    showToast('Link copied to clipboard!', 'success', '📋');
  }
}

// ─── Init on DOM Ready ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initNavbar();
  setTimeout(initScrollReveal, 100);
});
