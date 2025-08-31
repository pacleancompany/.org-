// FILE: script.js (نسخه نهایی)

// قیمت‌ها const PRICE_SINGLE = 60000; const PRICE_BULK = 49800;

let cart = { single: 0, bulk: 0 };

// افزایش تعداد function incQty(type) { let input = document.getElementById(qty${capitalize(type)}); input.value = parseInt(input.value) + 1; }

// کاهش تعداد function decQty(type) { let input = document.getElementById(qty${capitalize(type)}); if (parseInt(input.value) > 1) { input.value = parseInt(input.value) - 1; } }

// افزودن به سبد خرید function addToCart(type) { let qty = parseInt(document.getElementById(qty${capitalize(type)}).value); cart[type] += qty; updateCartBtn(); showToast("به سبد اضافه شد"); }

// خرید سریع function buyNow(type) { let qty = parseInt(document.getElementById(qty${capitalize(type)}).value); let price = type === 'single' ? PRICE_SINGLE : PRICE_BULK; let total = qty * price; alert(خرید سریع انجام شد!\nتعداد: ${qty}\nمبلغ کل: ${formatPrice(total)} تومان); }

// بروزرسانی دکمه سبد خرید function updateCartBtn() { let totalItems = cart.single + cart.bulk; document.getElementById("cartBtn").innerText = 🛒 سبد (${totalItems}); }

// نمایش پیام کوتاه (Toast) function showToast(msg) { const toast = document.getElementById("toast"); toast.innerText = msg; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 3000); }

// ابزارهای کمکی function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function formatPrice(num) { return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

// ایونت اولیه updateCartBtn();