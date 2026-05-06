// ===== PRODUCT DATA =====
const PRODUCTS = [
  { id: 1, name: 'Cashmere Overcoat', cat: 'Outerwear', price: 289, old: 389, rating: 4.8, reviews: 124, img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop', isNew: false, best: true },
  { id: 2, name: 'Silk Evening Dress', cat: 'Dresses', price: 199, old: 299, rating: 4.9, reviews: 89, img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop', isNew: true, best: true },
  { id: 3, name: 'Tailored Wool Blazer', cat: 'Outerwear', price: 245, old: 320, rating: 4.7, reviews: 156, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop', isNew: false, best: false },
  { id: 4, name: 'Leather Crossbody Bag', cat: 'Accessories', price: 175, old: 225, rating: 4.6, reviews: 201, img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop', isNew: false, best: true },
  { id: 5, name: 'Merino Turtleneck', cat: 'Tops', price: 120, old: 160, rating: 4.5, reviews: 178, img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop', isNew: false, best: false },
  { id: 6, name: 'Gold Chain Necklace', cat: 'Accessories', price: 89, old: 129, rating: 4.8, reviews: 245, img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop', isNew: true, best: true },
  { id: 7, name: 'Structured Leather Tote', cat: 'Accessories', price: 225, old: 295, rating: 4.7, reviews: 167, img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=500&fit=crop', isNew: false, best: true },
  { id: 8, name: 'Velvet Cocktail Dress', cat: 'Dresses', price: 265, old: 350, rating: 4.9, reviews: 78, img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop', isNew: true, best: false },
  { id: 9, name: 'Wool Trench Coat', cat: 'Outerwear', price: 345, old: 450, rating: 4.8, reviews: 98, img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop', isNew: true, best: false },
  { id: 10, name: 'Silk Blouse', cat: 'Tops', price: 155, old: 210, rating: 4.5, reviews: 189, img: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop', isNew: false, best: false },
  { id: 11, name: 'Cashmere Scarf', cat: 'Accessories', price: 85, old: 115, rating: 4.6, reviews: 312, img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=500&fit=crop', isNew: false, best: true },
  { id: 12, name: 'Wrap Maxi Dress', cat: 'Dresses', price: 215, old: 280, rating: 4.7, reviews: 112, img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop', isNew: true, best: true }
];

const CATEGORIES = [
  { name: 'Outerwear', img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=400&fit=crop' },
  { name: 'Dresses', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop' },
  { name: 'Tops', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop' },
  { name: 'Accessories', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop' }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('ln_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('ln_wish') || '[]');

function save() {
  localStorage.setItem('ln_cart', JSON.stringify(cart));
  localStorage.setItem('ln_wish', JSON.stringify(wishlist));
}

// ===== TOAST =====
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = '<i class="fas fa-check-circle" style="color:var(--gold)"></i> ' + msg;
  document.getElementById('toasts').appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

// ===== STARS =====
function stars(r) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(r)) s += '<i class="fas fa-star"></i>';
    else if (i - r < 1) s += '<i class="fas fa-star-half-alt"></i>';
    else s += '<i class="far fa-star"></i>';
  }
  return s;
}

// ===== PRODUCT CARD =====
function cardHTML(p) {
  const liked = wishlist.includes(p.id);
  const disc = Math.round((1 - p.price / p.old) * 100);
  return `<div class="card">
    <div class="card-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      ${p.isNew ? '<span class="card-badge badge-new">New</span>' : ''}
      ${disc > 0 ? '<span class="card-badge badge-sale" style="top:' + (p.isNew ? '36px' : '10px') + '">-' + disc + '%</span>' : ''}
      <button class="card-heart ${liked ? 'liked' : ''}" onclick="toggleWish(${p.id})">
        <i class="${liked ? 'fas' : 'far'} fa-heart"></i>
      </button>
    </div>
    <div class="card-body">
      <div class="card-cat">${p.cat}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-price">
        <span class="price-now">$${p.price}</span>
        <span class="price-old">$${p.old}</span>
      </div>
      <div class="card-stars">${stars(p.rating)} <span>${p.rating} (${p.reviews})</span></div>
      <button class="add-btn" onclick="addToCart(${p.id})">
        <i class="fas fa-shopping-bag"></i> Add to Cart
      </button>
    </div>
  </div>`;
}

// ===== RENDER =====
function render() {
  // Categories
  const cg = document.getElementById('catsGrid');
  if (cg) cg.innerHTML = CATEGORIES.map(c =>
    `<div class="cat"><img src="${c.img}" alt="${c.name}" loading="lazy"><div class="cat-label">${c.name}</div></div>`
  ).join('');

  // Bestsellers
  const bg = document.getElementById('bestGrid');
  if (bg) bg.innerHTML = PRODUCTS.filter(p => p.best).slice(0, 4).map(cardHTML).join('');

  // New arrivals
  const ng = document.getElementById('newGrid');
  if (ng) ng.innerHTML = PRODUCTS.filter(p => p.isNew).slice(0, 4).map(cardHTML).join('');
}

// ===== CART =====
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  save(); updateBadge(); renderCart();
  toast('Added to cart ✓');
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  save(); updateBadge(); renderCart();
}

function updateBadge() {
  const count = cart.reduce((a, i) => a + i.qty, 0);
  const b = document.getElementById('cartBadge');
  b.textContent = count;
  b.style.display = count ? 'flex' : 'none';
}

function toggleCart() {
  document.getElementById('drawer').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('open');
  renderCart();
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if (!cart.length) {
    body.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-bag"></i><p>Your bag is empty</p></div>';
    foot.innerHTML = '';
    return;
  }
  body.innerHTML = cart.map((item, idx) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return '';
    return `<div class="cart-item">
      <img src="${p.img}" alt="${p.name}">
      <div class="ci-info">
        <h4>${p.name}</h4>
        <div class="ci-price">$${(p.price * item.qty).toFixed(2)} × ${item.qty}</div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${idx})"><i class="fas fa-trash-alt"></i></button>
    </div>`;
  }).join('');

  const total = cart.reduce((sum, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  foot.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>$${total.toFixed(2)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${total > 200 ? 'Free' : '$12.99'}</span></div>
    <div class="summary-row total"><span>Total</span><span>$${(total > 200 ? total : total + 12.99).toFixed(2)}</span></div>
    <button class="btn" style="width:100%;justify-content:center;margin-top:12px" onclick="checkout()">Checkout</button>`;
}

function checkout() {
  if (!cart.length) return;
  cart = [];
  save(); updateBadge(); toggleCart();
  toast('Order placed successfully! 🎉');
}

// ===== WISHLIST =====
function toggleWish(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) { wishlist.splice(idx, 1); toast('Removed from wishlist'); }
  else { wishlist.push(id); toast('Added to wishlist ♥'); }
  save(); render();
}

// ===== CHATBOT =====
const FAQ = {
  "delivery": "We deliver in 3-5 business days. Free shipping on orders over $200!",
  "return": "You can return items within 30 days. Items must be unused with original tags.",
  "payment": "We accept Credit/Debit Cards, UPI, Net Banking, and Cash on Delivery.",
  "contact": "Email: hello@luxenoir.com | Phone: +1 800 LUXE NOIR | Mon-Fri 9AM-6PM",
  "track": "You can track your order using the tracking link sent to your email after shipping.",
  "size": "Check our size guide on each product page. We recommend ordering your usual size.",
  "discount": "Use code SAVE10 at checkout for 10% off your first order!",
  "exchange": "Exchanges are free! Contact us within 30 days of delivery.",
  "hello": "Hi there! How can I help you today? 😊",
  "hi": "Hello! Welcome to LUXE NOIR. How can I assist you?",
  "thanks": "You're welcome! Is there anything else I can help with?",
  "bye": "Goodbye! Thank you for visiting LUXE NOIR. Have a wonderful day! ✨"
};

function chatReply(text) {
  const lower = text.toLowerCase();
  for (const key in FAQ) {
    if (lower.includes(key)) return FAQ[key];
  }
  return "I'd be happy to help! Could you try asking about delivery, returns, payments, sizing, or tracking? You can also email us at hello@luxenoir.com 😊";
}

function addChatMsg(text, type) {
  const msgs = document.getElementById('chatMsgs');
  const div = document.createElement('div');
  div.className = 'msg msg-' + type;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function askChip(el) {
  const chips = document.getElementById('chips');
  if (chips) chips.style.display = 'none';
  addChatMsg(el.textContent, 'user');
  setTimeout(() => addChatMsg(chatReply(el.textContent), 'bot'), 400);
}

function sendChat() {
  const input = document.getElementById('chatIn');
  const text = input.value.trim();
  if (!text) return;
  const chips = document.getElementById('chips');
  if (chips) chips.style.display = 'none';
  addChatMsg(text, 'user');
  input.value = '';
  setTimeout(() => addChatMsg(chatReply(text), 'bot'), 400);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function () {
  render();
  updateBadge();

  // Cart events
  document.getElementById('cartBtn').addEventListener('click', toggleCart);
  document.getElementById('closeCart').addEventListener('click', toggleCart);
  document.getElementById('overlay').addEventListener('click', toggleCart);

  // Chatbot toggle
  document.getElementById('chatToggle').addEventListener('click', function () {
    document.getElementById('chatbox').classList.toggle('open');
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
