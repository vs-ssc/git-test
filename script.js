const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const cartMessage = document.querySelector(".cart-message");
const cart = new Map();

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "開啟選單" : "關閉選單");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "開啟選單");
      siteNav.classList.remove("is-open");
    }
  });
}

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.product;
    const price = Number(button.dataset.price);
    if (!name || !Number.isFinite(price)) return;

    cart.set(name, (cart.get(name) || 0) + 1);
    const count = Array.from(cart.values()).reduce((total, quantity) => total + quantity, 0);
    cartMessage.textContent = `已將「${name}」加入購物袋，目前共 ${count} 件。`;
    button.innerHTML = "已加入 <span aria-hidden=\"true\">✓</span>";
    window.setTimeout(() => {
      button.innerHTML = "加入購物袋 <span aria-hidden=\"true\">＋</span>";
    }, 1200);
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
