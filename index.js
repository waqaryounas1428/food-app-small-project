// ================= STATE =================
let currentProduct  = {};
let cart     = JSON.parse(localStorage.getItem('fh_cart')   || '[]');
let wishlist = JSON.parse(localStorage.getItem('fh_wish')   || '[]');
let orders   = JSON.parse(localStorage.getItem('fh_orders') || '[]');
let discount = 0; // percentage

const COUPONS = { 'FOOD10': 10, 'SAVE20': 20, 'BURGER5': 5 };
const views   = ['home', 'product', 'summary', 'tracking'];

// ================= VIEW ROUTER =================
function showView(name, scrollTo) {
    views.forEach(v => {
        document.getElementById('view-' + v).classList.toggle('view-hidden', v !== name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'home' && scrollTo) {
        setTimeout(() => {
            const el = document.getElementById(scrollTo);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
    }
}

// ================= TOAST =================
let toastTimer;
function showToast(msg, type = 'success') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = `toast ${type} show`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ================= PROMO BANNER =================
function dismissPromo() {
    const bar = document.getElementById('promoBar');
    bar.style.transition = 'max-height 0.3s, opacity 0.3s, padding 0.3s';
    bar.style.maxHeight  = '0';
    bar.style.opacity    = '0';
    bar.style.padding    = '0';
    setTimeout(() => bar.remove(), 350);
}

// ================= DARK MODE =================
function toggleDark() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('fh_dark', isDark ? '1' : '');
    document.getElementById('darkToggle').textContent = isDark ? '☀️' : '🌙';
}
if (localStorage.getItem('fh_dark')) {
    document.documentElement.classList.add('dark');
    document.getElementById('darkToggle').textContent = '☀️';
}

// ================= MOBILE NAV =================
function toggleMobileNav() {
    document.getElementById('hamburger').classList.toggle('open');
    document.getElementById('navBar').classList.toggle('open');
    document.getElementById('mobileNavOverlay').classList.toggle('show');
}

// close mobile nav on any nav link click
document.querySelectorAll('.nav-bar a').forEach(a => {
    a.addEventListener('click', () => {
        document.getElementById('hamburger').classList.remove('open');
        document.getElementById('navBar').classList.remove('open');
        document.getElementById('mobileNavOverlay').classList.remove('show');
    });
});

// ================= BACK TO TOP =================
window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    btn.classList.toggle('visible', window.scrollY > 400);
});

// ================= SCROLL REVEAL =================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

function initReveal() {
    document.querySelectorAll('.food-card, .pro-card, .section-title, .pro-section-header, .newsletter-box, .stat-item').forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = (i % 4) * 0.08 + 's';
        revealObserver.observe(el);
    });
}

// ================= CATEGORY FILTER =================
document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;
        document.querySelectorAll('[data-section]').forEach(sec => {
            sec.style.display = (filter === 'all' || sec.dataset.section === filter) ? '' : 'none';
        });
    });
});

// ================= SEARCH =================
document.getElementById('searchInput').addEventListener('keyup', function () {
    const val = this.value.toLowerCase().trim();
    document.querySelectorAll('.filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
    document.querySelectorAll('[data-section]').forEach(s => s.style.display = '');
    document.querySelectorAll('.food-card').forEach(card => {
        const name = card.getAttribute('data-name') || '';
        card.style.display = name.includes(val) ? 'flex' : 'none';
    });
});

// ================= QTY STEPPER =================
function stepQty(btn, delta) {
    const valEl = btn.closest('.qty-stepper').querySelector('.qty-val');
    let val = parseInt(valEl.textContent) + delta;
    valEl.textContent = Math.max(1, val);
}

// ================= PRODUCT VIEW =================
function showProduct(name, img, price, rating) {
    currentProduct = { name, img, price: parseInt(price), rating };
    discount = 0;
    document.getElementById('p-img').src            = img;
    document.getElementById('p-name').textContent   = name;
    document.getElementById('p-price').textContent  = 'Rs ' + price;
    document.getElementById('p-rating').textContent = rating;
    document.getElementById('orderForm').reset();
    document.getElementById('quantity').value = 1;
    document.getElementById('couponMsg').textContent = '';
    document.getElementById('couponMsg').className   = 'coupon-msg';
    document.getElementById('discountLine').style.display = 'none';
    updatePricePreview();
    showView('product');
}

// ================= PRICE PREVIEW =================
function updatePricePreview() {
    const qty   = parseInt(document.getElementById('quantity').value) || 1;
    const base  = currentProduct.price * qty;
    document.getElementById('pricePreview').textContent = 'Rs ' + base;
    if (discount > 0) {
        const final = Math.round(base * (1 - discount / 100));
        document.getElementById('discountedPrice').textContent = 'Rs ' + final;
        document.getElementById('discountLine').style.display = '';
    }
}
document.getElementById('quantity').addEventListener('input', updatePricePreview);

// ================= COUPON =================
function applyCoupon() {
    const code = document.getElementById('coupon').value.trim().toUpperCase();
    const msg  = document.getElementById('couponMsg');
    if (COUPONS[code]) {
        discount = COUPONS[code];
        msg.textContent = `✅ "${code}" applied — ${discount}% off!`;
        msg.className   = 'coupon-msg ok';
        updatePricePreview();
        showToast(`🎉 Coupon applied! ${discount}% off`, 'success');
    } else {
        discount = 0;
        msg.textContent = '❌ Invalid coupon code';
        msg.className   = 'coupon-msg err';
        document.getElementById('discountLine').style.display = 'none';
        updatePricePreview();
    }
}

// ================= ORDER FORM =================
document.getElementById('orderForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const qty      = parseInt(document.getElementById('quantity').value);
    const fullname = document.getElementById('fullname').value.trim();
    const phone    = document.getElementById('phone').value.trim();
    const address  = document.getElementById('address').value.trim();
    const base     = currentProduct.price * qty;
    const total    = discount > 0 ? Math.round(base * (1 - discount / 100)) : base;

    document.getElementById('s-img').src              = currentProduct.img;
    document.getElementById('s-name').textContent     = currentProduct.name;
    document.getElementById('s-price').textContent    = 'Rs ' + currentProduct.price;
    document.getElementById('s-rating').textContent   = currentProduct.rating;
    document.getElementById('s-qty').textContent      = qty;
    document.getElementById('s-total').textContent    = 'Rs ' + total + (discount > 0 ? ` (${discount}% off)` : '');
    document.getElementById('s-fullname').textContent = fullname;
    document.getElementById('s-phone').textContent    = phone;
    document.getElementById('s-address').textContent  = address;

    currentProduct._order = { qty, fullname, phone, address, total };
    showView('summary');
});

// ================= CONFIRM ORDER =================
document.getElementById('confirmOrder').addEventListener('click', function () {
    const o = currentProduct._order;
    const order = {
        id: Date.now(), name: currentProduct.name, img: currentProduct.img,
        price: currentProduct.price, qty: o.qty, total: o.total,
        fullname: o.fullname, phone: o.phone, address: o.address,
        date: new Date().toLocaleString()
    };
    orders.unshift(order);
    localStorage.setItem('fh_orders', JSON.stringify(orders));
    updateHistoryUI();
    showToast(`✅ Order confirmed! Thank you, ${o.fullname}!`, 'success');
    startTracking(o.fullname, currentProduct.name);
});

// ================= ORDER TRACKING =================
function startTracking(name, item) {
    document.getElementById('trackingName').textContent = `${name}'s order: ${item}`;
    const steps    = [1, 2, 3, 4];
    const labels   = ['Order placed!', 'Preparing your food...', 'On the way! 🛵', '🎉 Delivered!'];
    const lines    = document.querySelectorAll('.track-line');
    const stepEls  = steps.map(i => document.getElementById('step' + i));
    const statusEl = document.getElementById('trackingStatus');

    // reset
    stepEls.forEach(s => s.className = 'track-step');
    lines.forEach(l => l.classList.remove('done'));
    statusEl.textContent = '';

    showView('tracking');

    let current = 0;
    stepEls[0].classList.add('done');
    statusEl.textContent = labels[0];

    const interval = setInterval(() => {
        current++;
        if (current >= steps.length) { clearInterval(interval); return; }
        stepEls[current - 1].classList.remove('active');
        stepEls[current - 1].classList.add('done');
        if (lines[current - 1]) lines[current - 1].classList.add('done');
        stepEls[current].classList.add('active');
        statusEl.textContent = labels[current];
        if (current === steps.length - 1) {
            stepEls[current].classList.remove('active');
            stepEls[current].classList.add('done');
            showToast('🏠 Your order has been delivered!', 'success');
        }
    }, 2000);
}

// ================= ADD TO CART =================
document.getElementById('addToCartBtn').addEventListener('click', function () {
    const qty = parseInt(document.getElementById('quantity').value) || 1;
    const existing = cart.find(i => i.name === currentProduct.name);
    if (existing) { existing.qty += qty; }
    else { cart.push({ name: currentProduct.name, img: currentProduct.img, price: currentProduct.price, qty }); }
    saveCart();
    updateCartUI();
    showToast(`🛒 ${currentProduct.name} added to cart!`, 'info');
    showView('home');
    setTimeout(() => toggleCart(), 300);
});

// ================= CART =================
function toggleCart() {
    const open = document.getElementById('cartDrawer').classList.toggle('open');
    document.getElementById('cartOverlay').classList.toggle('show', open);
    if (document.getElementById('wishDrawer').classList.contains('open'))    toggleWishlist();
    if (document.getElementById('historyDrawer').classList.contains('open')) toggleHistory();
}

function saveCart() { localStorage.setItem('fh_cart', JSON.stringify(cart)); }

function updateCartUI() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = count;
    const container  = document.getElementById('cartItems');
    const totalEl    = document.getElementById('cartTotal');
    const checkoutEl = document.getElementById('cartCheckout');

    if (cart.length === 0) {
        container.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        totalEl.style.display = checkoutEl.style.display = 'none';
        return;
    }
    container.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Rs ${item.price} × ${item.qty} = <strong>Rs ${item.price * item.qty}</strong></p>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${idx})">✕</button>
        </div>`).join('');
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById('totalAmount').textContent = 'Rs ' + total;
    totalEl.style.display = 'flex';
    checkoutEl.style.display = 'block';
}

function removeFromCart(idx) {
    const name = cart[idx].name;
    cart.splice(idx, 1);
    saveCart(); updateCartUI();
    showToast(`🗑️ ${name} removed from cart`, 'error');
}

function checkoutCart() {
    if (!cart.length) return;
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    orders.unshift({
        id: Date.now(), name: cart.map(i => i.name).join(', '),
        img: cart[0].img, price: 0, qty: cart.reduce((s,i)=>s+i.qty,0),
        total, fullname: 'Cart Order', phone: '-', address: '-',
        date: new Date().toLocaleString()
    });
    localStorage.setItem('fh_orders', JSON.stringify(orders));
    cart = []; saveCart(); updateCartUI(); updateHistoryUI(); toggleCart();
    showToast(`✅ Cart order placed! Total: Rs ${total}`, 'success');
}

// ================= WISHLIST =================
function toggleWishlist() {
    const open = document.getElementById('wishDrawer').classList.toggle('open');
    document.getElementById('wishOverlay').classList.toggle('show', open);
    if (document.getElementById('cartDrawer').classList.contains('open'))    toggleCart();
    if (document.getElementById('historyDrawer').classList.contains('open')) toggleHistory();
}

function toggleWish(name, img, price, rating, btn) {
    const idx = wishlist.findIndex(i => i.name === name);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        btn.textContent = '🤍'; btn.classList.remove('active');
        showToast(`💔 Removed from favourites`, 'error');
    } else {
        wishlist.push({ name, img, price: parseInt(price), rating });
        btn.textContent = '❤️'; btn.classList.add('active');
        showToast(`❤️ Added to favourites!`, 'success');
    }
    localStorage.setItem('fh_wish', JSON.stringify(wishlist));
    updateWishUI();
}

function updateWishUI() {
    document.getElementById('wishCount').textContent = wishlist.length;
    const container = document.getElementById('wishItems');
    if (!wishlist.length) { container.innerHTML = '<p class="cart-empty">No favourites yet.</p>'; return; }
    container.innerHTML = wishlist.map((item, idx) => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.rating} &nbsp; Rs ${item.price}</p>
            </div>
            <button class="cart-item-remove" onclick="removeWish(${idx})">✕</button>
        </div>`).join('');
}

function removeWish(idx) {
    const name = wishlist[idx].name;
    wishlist.splice(idx, 1);
    localStorage.setItem('fh_wish', JSON.stringify(wishlist));
    updateWishUI(); syncWishButtons();
    showToast(`💔 ${name} removed from favourites`, 'error');
}

function syncWishButtons() {
    document.querySelectorAll('.wish-btn').forEach(btn => {
        const name = (btn.closest('.food-card') || {}).getAttribute?.('data-name') || '';
        const inWish = wishlist.some(i => i.name.toLowerCase() === name);
        btn.textContent = inWish ? '❤️' : '🤍';
        btn.classList.toggle('active', inWish);
    });
}

// ================= ORDER HISTORY =================
function toggleHistory() {
    const open = document.getElementById('historyDrawer').classList.toggle('open');
    document.getElementById('historyOverlay').classList.toggle('show', open);
    if (document.getElementById('cartDrawer').classList.contains('open'))  toggleCart();
    if (document.getElementById('wishDrawer').classList.contains('open'))  toggleWishlist();
}

function updateHistoryUI() {
    const container = document.getElementById('historyItems');
    if (!orders.length) { container.innerHTML = '<p class="cart-empty">No orders yet.</p>'; return; }
    container.innerHTML = orders.map(o => `
        <div class="history-item">
            <h4>${o.name}</h4>
            <p>Qty: ${o.qty} &nbsp;|&nbsp; <span class="h-total">Rs ${o.total}</span></p>
            <p>${o.fullname} &nbsp;|&nbsp; ${o.phone}</p>
            <p class="h-date">${o.date}</p>
        </div>`).join('');
}

// ================= INIT =================
updateCartUI();
updateWishUI();
updateHistoryUI();
syncWishButtons();
initReveal();
showView('home');
