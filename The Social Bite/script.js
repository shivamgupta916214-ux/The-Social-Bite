/* =====================================================
   The Social Bite - script.js
   Features: section ids + smooth scroll, menu filter,
   search, cart (add / + / - / remove / clear), total,
   cart badge, saved cart (localStorage), button actions
   ===================================================== */

/* ---------- 1. Section ids (so nav links work) ---------- */
(function setSectionIds() {
    const map = {
        ".about": "about",
        ".menu": "menu",
        ".service": "services",
        ".footer": "contact"
    };
    Object.keys(map).forEach(function (sel) {
        const el = document.querySelector(sel);
        if (el && !el.id) el.id = map[sel];
    });

    // "Home" link -> scroll to top
    document.querySelectorAll('a[href="#home"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // Footer quick links use "#": make them scroll to the right section
    const footerTargets = ["#", "#about", "#menu", "#services", "#contact"];
    document.querySelectorAll(".footer-links ul li a").forEach(function (a, i) {
        a.addEventListener("click", function (e) {
            e.preventDefault();
            if (i === 0) {
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                const target = document.querySelector(footerTargets[i]);
                if (target) target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
})();


/* ---------- 2. Menu filter + search ---------- */
let currentCategory = "all";

function applyFilters() {
    const searchBar = document.querySelector(".search-bar");
    const query = searchBar ? searchBar.value.trim().toLowerCase() : "";

    document.querySelectorAll(".food-list").forEach(function (card) {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const matchCategory =
            currentCategory === "all" || card.classList.contains(currentCategory);
        const matchSearch = name.includes(query);
        card.style.display = matchCategory && matchSearch ? "" : "none";
    });
}

function filterFood(category) {
    currentCategory = category;

    // highlight the active category button
    document.querySelectorAll(".all-btn").forEach(function (btn) {
        const isActive = btn.getAttribute("onclick").includes("'" + category + "'");
        btn.style.backgroundColor = isActive ? "white" : "";
        btn.style.color = isActive ? "black" : "";
    });

    applyFilters();
}

const searchInput = document.querySelector(".search-bar");
if (searchInput) searchInput.addEventListener("input", applyFilters);

filterFood("all");


/* ---------- 3. Cart ---------- */
let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("socialBiteCart")) || [];
} catch (e) {
    cart = [];
}

function saveCart() {
    try {
        localStorage.setItem("socialBiteCart", JSON.stringify(cart));
    } catch (e) { /* storage not available, ignore */ }
}

function getTotal() {
    return cart.reduce(function (sum, item) {
        return sum + item.price * item.qty;
    }, 0);
}

function getCount() {
    return cart.reduce(function (sum, item) {
        return sum + item.qty;
    }, 0);
}

/* cart panel + styles are created by JS, so no HTML/CSS change needed */
(function buildCartPanel() {
    const style = document.createElement("style");
    style.textContent = `
        .cart-icon { cursor: pointer; }
        .cart-badge {
            position: absolute; top: -6px; right: -10px;
            background: #e67e22; color: #fff; font-size: 12px; font-weight: bold;
            min-width: 20px; height: 20px; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
        }
        #cartPanel {
            position: fixed; top: 0; right: -420px; width: 380px; max-width: 100%;
            height: 100%; background: #111; color: #fff; z-index: 1000;
            box-shadow: -5px 0 20px rgba(0,0,0,0.6); transition: right 0.3s;
            display: flex; flex-direction: column;
        }
        #cartPanel.open { right: 0; }
        #cartPanel .cart-head {
            display: flex; justify-content: space-between; align-items: center;
            padding: 20px; border-bottom: 1px solid #333;
        }
        #cartPanel .cart-head h2 { color: #e67e22; }
        #cartPanel .cart-close {
            background: none; border: none; color: #fff; font-size: 28px; cursor: pointer;
        }
        #cartItems { flex: 1; overflow-y: auto; padding: 15px 20px; }
        .cart-empty { text-align: center; color: #aaa; margin-top: 40px; }
        .cart-row {
            display: flex; justify-content: space-between; align-items: center;
            gap: 10px; padding: 12px 0; border-bottom: 1px solid #222;
        }
        .cart-row .info { flex: 1; }
        .cart-row .info h4 { color: #e67e22; margin-bottom: 4px; }
        .cart-row .info span { color: #ddd; font-size: 14px; }
        .qty-box { display: flex; align-items: center; gap: 8px; }
        .qty-box button {
            width: 28px; height: 28px; border-radius: 50%; border: 1px solid #e67e22;
            background: #181818; color: #fff; cursor: pointer; font-size: 16px;
        }
        .qty-box button:hover { background: #e67e22; }
        .remove-btn {
            background: none; border: none; color: #ff6b6b; cursor: pointer; font-size: 18px;
        }
        #cartPanel .cart-foot { padding: 20px; border-top: 1px solid #333; }
        #cartPanel .cart-foot .sum {
            display: flex; justify-content: space-between; font-size: 20px;
            font-weight: bold; margin-bottom: 15px;
        }
        #cartPanel .cart-foot button {
            width: 100%; padding: 12px; margin-top: 8px; border-radius: 10px;
            border: 2px solid #fff; background: #e67e22; color: #fff;
            font-size: 16px; cursor: pointer;
        }
        #cartPanel .cart-foot button:hover { background: #fff; color: #000; }
        #cartOverlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.5);
            z-index: 999; display: none;
        }
        #cartOverlay.open { display: block; }
        .toast {
            position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
            background: #e67e22; color: #fff; padding: 12px 24px; border-radius: 30px;
            z-index: 2000; font-weight: bold; box-shadow: 0 5px 15px rgba(0,0,0,0.5);
        }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement("div");
    overlay.id = "cartOverlay";
    overlay.addEventListener("click", toggleCart);

    const panel = document.createElement("div");
    panel.id = "cartPanel";
    panel.innerHTML = `
        <div class="cart-head">
            <h2>Your Cart</h2>
            <button class="cart-close" aria-label="Close cart">&times;</button>
        </div>
        <div id="cartItems"></div>
        <div class="cart-foot">
            <div class="sum"><span>Total</span><span id="panelTotal">₹ 0</span></div>
            <button id="checkoutBtn">Place Order</button>
            <button id="clearCartBtn">Clear Cart</button>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(panel);

    panel.querySelector(".cart-close").addEventListener("click", toggleCart);

    document.getElementById("clearCartBtn").addEventListener("click", function () {
        cart = [];
        updateCart();
    });

    document.getElementById("checkoutBtn").addEventListener("click", function () {
        if (cart.length === 0) {
            showToast("Cart is empty!");
            return;
        }
        alert("Thank you! Your order of ₹ " + getTotal() + " has been placed.");
        cart = [];
        updateCart();
        toggleCart();
    });

    // badge on the cart icon
    const icon = document.querySelector(".cart-icon");
    if (icon) {
        const badge = document.createElement("span");
        badge.className = "cart-badge";
        badge.id = "cartBadge";
        badge.textContent = "0";
        icon.appendChild(badge);
    }
})();

function toggleCart() {
    document.getElementById("cartPanel").classList.toggle("open");
    document.getElementById("cartOverlay").classList.toggle("open");
}

function showToast(message) {
    const old = document.querySelector(".toast");
    if (old) old.remove();
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = message;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1800);
}

function addToCart(name, price) {
    const found = cart.find(function (item) { return item.name === name; });
    if (found) {
        found.qty += 1;
    } else {
        cart.push({ name: name, price: price, qty: 1 });
    }
    updateCart();
    showToast(name + " added to cart");
}

function changeQty(name, change) {
    const item = cart.find(function (i) { return i.name === name; });
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(function (i) { return i.name !== name; });
    }
    updateCart();
}

function removeItem(name) {
    cart = cart.filter(function (i) { return i.name !== name; });
    updateCart();
}

function updateCart() {
    const total = getTotal();

    // navbar total + badge
    const totalBox = document.querySelector(".cart-total");
    if (totalBox) totalBox.textContent = "Total Amount: ₹ " + total;

    const badge = document.getElementById("cartBadge");
    if (badge) badge.textContent = getCount();

    document.getElementById("panelTotal").textContent = "₹ " + total;

    // list inside the panel
    const list = document.getElementById("cartItems");
    list.innerHTML = "";

    if (cart.length === 0) {
        list.innerHTML = '<p class="cart-empty">Your cart is empty 🛒</p>';
    } else {
        cart.forEach(function (item) {
            const row = document.createElement("div");
            row.className = "cart-row";
            row.innerHTML = `
                <div class="info">
                    <h4></h4>
                    <span>₹ ${item.price} x ${item.qty} = ₹ ${item.price * item.qty}</span>
                </div>
                <div class="qty-box">
                    <button class="minus">−</button>
                    <strong>${item.qty}</strong>
                    <button class="plus">+</button>
                </div>
                <button class="remove-btn" title="Remove">🗑</button>
            `;
            row.querySelector("h4").textContent = item.name; // safe text
            row.querySelector(".minus").addEventListener("click", function () {
                changeQty(item.name, -1);
            });
            row.querySelector(".plus").addEventListener("click", function () {
                changeQty(item.name, 1);
            });
            row.querySelector(".remove-btn").addEventListener("click", function () {
                removeItem(item.name);
            });
            list.appendChild(row);
        });
    }

    saveCart();
}

// "Add to Cart" buttons
document.querySelectorAll(".add-to-cart").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const card = btn.closest(".food-list");
        const name = card.querySelector("h3").textContent.trim();
        const price = parseInt(
            card.querySelector("span").textContent.replace(/[^\d]/g, ""),
            10
        );
        addToCart(name, price);
    });
});

updateCart();


/* ---------- 4. Other buttons ---------- */

// Explore Menu -> scroll to menu
const exploreBtn = document.querySelector(".explore");
if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });
}

// Book a Table -> scroll to contact details
const bookBtn = document.querySelector(".book-btn");
if (bookBtn) {
    bookBtn.addEventListener("click", function () {
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
        showToast("Call us to book your table!");
    });
}





// Open Login and Register Modal   new 

function openAuth(type) {

    closeAuth();

    if (type === "login") {
        document.getElementById("loginModal").style.display = "flex";
    }

    else if (type === "register") {
        document.getElementById("registerModal").style.display = "flex";
    }

}


// Close Modal

function closeAuth() {

    document.getElementById("loginModal").style.display = "none";

    document.getElementById("registerModal").style.display = "none";

}


// Close Modal When Clicking Outside

window.addEventListener("click", function(event) {

    if (event.target.classList.contains("auth-modal")) {
        closeAuth();
    }

});


// Login Form

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Login form submitted successfully!");

    this.reset();

    closeAuth();

});


// Register Form

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = this.querySelectorAll("input");

    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;

    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;
    }

    alert("Registration form submitted successfully!");

    this.reset();

    closeAuth();

});

// Navbar Login Button
document.querySelectorAll(".login").forEach(function(button) {
    button.addEventListener("click", function() {
        openAuth("login");
    });
});

// Navbar SignUp Button
document.querySelectorAll(".signup").forEach(function(button) {
    button.addEventListener("click", function() {
        openAuth("register");
    });
});