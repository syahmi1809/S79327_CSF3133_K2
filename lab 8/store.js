document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const toastInstance = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
      cartBadge.textContent = totalCount;
    }

    if (cartItemsList) {
      if (cart.length === 0) {
        cartItemsList.innerHTML = '<li class="list-group-item text-muted">Your cart is currently empty.</li>';
      } else {
        cartItemsList.innerHTML = cart
          .map(
            (item) => `
              <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <div class="fw-semibold">${item.name}</div>
                  <small class="text-muted">RM ${item.price.toFixed(2)} &times; ${item.qty}</small>
                </div>
                <span class="fw-semibold">RM ${(item.price * item.qty).toFixed(2)}</span>
              </li>
            `
          )
          .join("");
      }
    }

    if (cartTotalEl) {
      cartTotalEl.textContent = `RM ${totalPrice.toFixed(2)}`;
    }
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = parseFloat(btn.getAttribute("data-price")) || 0;

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toastBody && toastInstance) {
        toastBody.textContent = `${name} added to cart.`;
        toastInstance.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      contactForm.classList.add("was-validated");
    });
  }
});