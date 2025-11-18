// ==UserScript==
// @name         Inject Trust Badge
// @namespace    abscale.de
// @version      1.0
// @description  Inject a trust badge section on mobile between the product gallery and the product information
// @author       Mohamed Hamid
// @match        *://abscale-shop.myshopify.com/products/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function () {
  "use strict";

  function renderBadge() {
    const isMobile = window.innerWidth < 750;
    if (!isMobile) return;

    // Inject styling
    if (!document.querySelector("#trust-badge-style")) {
        const style = document.createElement('style');
        style.id = "trust-badge-style";
        style.textContent = `
            #trust-badge {
                display: flex;
                align-items: center;
                justify-content: center;
                background: #000;
                color: #fff;
                gap: 1rem;
                margin: 1.5rem -1.5rem;
                padding: 6px 1.5rem;
                width: calc(100% + 3rem);
            }

            #trust-badge img {
                height: auto;
                width: 90px;
            }

            #trust-badge p {
                font-size: 1.5rem;
                font-weight: 600;
                margin: 0;
            }
        `;
        document.head.appendChild(style);
    }

    // Prevent duplicates
    if (document.querySelector("#trust-badge")) return;

    const product_info_wrapper = document.querySelector(".product__info-wrapper");
    if (!product_info_wrapper) return;

    const el = document.createElement("div");
    el.id = "trust-badge";

    const img = document.createElement("img");
    img.loading = "lazy";
    img.width = 90;
    img.src = "https://assets.ablyft.com/67778079/2gSYDQXXUTKhMQ278gfCryQLH7jmnO7DZVmV3BRz.png";

    const textEl = document.createElement("p");
    textEl.textContent = "Mehr als 100.000 zufriedene Kunden";

    el.append(img, textEl);

    product_info_wrapper.parentElement.insertBefore(el, product_info_wrapper);
  }

  renderBadge();

  window.addEventListener("resize", () => {
    const isMobile = window.innerWidth < 750;
    const badge = document.querySelector("#trust-badge");

    if (!isMobile && badge) {
      badge.remove();
      return;
    }

    renderBadge();
  });
})();