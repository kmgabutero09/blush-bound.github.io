// ==========================================
// 1. GLOBAL VARIABLES
// ==========================================
let cart = []; // Isang variable lang para sa lahat ng cart functions

// ==========================================
// 2. NAVIGATION FUNCTIONS (Page Switching)
// ==========================================

// Function para itago lahat ng active views/overlays
function hideAllPages() {
    const pages = ['product-display', 'mall-view', 'notif-view', 'profile-view', 'message-view', 'cart-page', 'checkout-modal'];
    pages.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

function showHome() {
    hideAllPages();
    document.getElementById('product-display').style.display = 'grid';
    filterItems('all'); // Ipakita muli ang lahat ng produkto
}

function showMall() {
    showHome(); // Ang Mall view ay ang All Products view
    const navTitle = document.getElementById('nav-title');
    if (navTitle) navTitle.innerText = "Chic Mall";
}

function showNotifications() {
    hideAllPages();
    const notifPage = document.getElementById('notif-view');
    if (notifPage) notifPage.style.display = 'block';
}

function showProfile() {
    hideAllPages();
    const profilePage = document.getElementById('profile-view');
    if (profilePage) profilePage.style.display = 'block';
}

function openMessages() {
    hideAllPages();
    const messagePage = document.getElementById('message-view');
    if (messagePage) {
        messagePage.style.display = 'block';
    } else {
        console.log("Directing to Messaging Center...");
    }
}

// ==========================================
// 3. PRODUCT FILTERING
// ==========================================
function filterItems(category) {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Siguraduhin na ang product display ay naka-grid
    document.getElementById('product-display').style.display = 'grid';
}

// ==========================================
// 4. CART CORE FUNCTIONS
// ==========================================
function addToCart(name, price, img) {
    let item = cart.find(i => i.name === name);
    if (item) {
        item.qty++;
    } else {
        cart.push({ name, price, img, qty: 1 });
    }
    
    updateCartCount();

    // Visual feedback: Bounce effect sa cart icon
    const cartIcon = document.querySelector('.fa-cart-shopping');
    if (cartIcon) {
        cartIcon.classList.add('bounce-effect');
        setTimeout(() => cartIcon.classList.remove('bounce-effect'), 500);
    }
}

function updateCartCount() {
    const individualBoxes = document.querySelectorAll('.item-checkbox');
    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {
        const checkbox = individualBoxes[index];
        // Kung walang checkbox pa (render phase), i-assume nating checked muna lahat
        if (!checkbox || checkbox.checked) {
            totalQty += item.qty;
            totalPrice += (item.price * item.qty);
        }
    });

    // Update UI Labels
    const cartTitle = document.getElementById('cart-title-count');
    const totalDisplay = document.getElementById('footer-total-price');
    const checkoutBtnCount = document.getElementById('footer-checkout-count');
    const navBadge = document.getElementById('cart-count');

    if (cartTitle) cartTitle.innerText = totalQty;
    if (totalDisplay) totalDisplay.innerText = "₱" + totalPrice.toLocaleString();
    if (checkoutBtnCount) checkoutBtnCount.innerText = totalQty;
    if (navBadge) navBadge.innerText = totalQty;
}

function renderCart() {
    const list = document.getElementById('cart-items-list');
    if (cart.length === 0) {
        list.innerHTML = '<div class="empty-msg" style="text-align:center; padding:20px;">Your cart is empty.</div>';
        return;
    }

    list.innerHTML = cart.map((item, index) => `
        <div class="cart-item-row">
            <input type="checkbox" class="item-checkbox" checked onchange="updateCartCount()">
            <img src="${item.img}" class="item-img" onerror="this.src='image/placeholder.jpg'">
            <div class="item-details">
                <h4>${item.name}</h4>
                <div class="price-qty-row">
                    <span class="cart-price">₱${item.price}</span>
                    <div class="qty-control">
                        <button onclick="changeQty(${index}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${index}, 1)">+</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function changeQty(index, delta) {
    if (cart[index]) {
        cart[index].qty += delta;
        if (cart[index].qty < 1) cart.splice(index, 1);
    }
    updateCartCount();
    renderCart();
}

function openCart() {
    document.getElementById('cart-page').style.display = 'flex';
    renderCart();
}

function closeCart() {
    document.getElementById('cart-page').style.display = 'none';
}

function toggleSelectAll() {
    const selectAllBox = document.getElementById('select-all');
    const individualBoxes = document.querySelectorAll('.item-checkbox');
    individualBoxes.forEach(box => {
        box.checked = selectAllBox.checked;
    });
    updateCartCount();
}

// ==========================================
// 5. CHECKOUT LOGIC
// ==========================================
function processCheckout() {
    const checkboxes = document.querySelectorAll('.item-checkbox');
    const selectedItems = [];
    let grandTotal = 0;

    cart.forEach((item, index) => {
        if (checkboxes[index] && checkboxes[index].checked) {
            selectedItems.push(item);
            grandTotal += (item.price * item.qty);
        }
    });

    if (selectedItems.length === 0) {
        alert("Pumili muna ng item na bibilhin!");
        return;
    }

    const list = document.getElementById('checkout-items-list');
    list.innerHTML = selectedItems.map(item => `
        <div class="checkout-row" style="display:flex; justify-content:space-between; margin-bottom:10px;">
            <span>${item.name} (x${item.qty})</span>
            <span>₱${(item.price * item.qty).toLocaleString()}</span>
        </div>
    `).join('');

    document.getElementById('modal-grand-total').innerText = "₱" + grandTotal.toLocaleString();
    document.getElementById('checkout-modal').style.display = 'flex';
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function confirmOrder() {
    alert("Salamat! Ang iyong order ay pinoproseso na.");
    cart = []; // Clear cart after order
    updateCartCount();
    closeCheckout();
    showHome();
}