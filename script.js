document.addEventListener("DOMContentLoaded", () => {
  /* ======================
     MOBILE NAV LOGIC
  ====================== */
  const hamburger = document.querySelector(".nav__hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const overlay = document.querySelector(".overlay");
  const mobileClose = document.querySelector(".mobile-menu__close");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.add("show");
      overlay.classList.add("show");
    });
  }
  if (mobileClose && mobileMenu) {
    mobileClose.addEventListener("click", () => {
      mobileMenu.classList.remove("show");
      overlay.classList.remove("show");
    });
  }

  if (overlay) {
    overlay.addEventListener("click", () => {
      hamburger?.classList.remove("active");
      mobileMenu?.classList.remove("show");
      overlay.classList.remove("show");
    });
  }

  // Optional: close menu if you click outside
  document.addEventListener("click", (e) => {
    if (
      mobileMenu &&
      hamburger &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      mobileMenu.classList.remove("show");
    }
  });

  /* ======================
     CART LOGIC
  ====================== */
  const qtyEl = document.querySelector(".quantity__number");
  const plusBtn = document.querySelector(".quantity .plus");
  const minusBtn = document.querySelector(".quantity .minus");
  const addBtn = document.querySelector(".add-to-cart");
  const badge = document.querySelector(".nav__badge");

  const cartBtn = document.querySelector(".nav__cart");
  const cartDropdown = document.querySelector(".cart-dropdown");

  const emptyState = document.querySelector(".cart-dropdown .empty");
  const filledState = document.querySelector(".cart-dropdown .filled");
  const cartQuantity = document.querySelector(".cart-item__quantity");
  const cartTotal = document.querySelector(".cart-item__total");
  const deleteBtn = document.querySelector(".cart-item__delete");

  let qty = 0; // current selection in quantity box
  let cartCount = 0; // items currently in cart

  function renderQty() {
    if (qtyEl) qtyEl.textContent = qty;
  }

  function renderBadge() {
    if (badge) {
      badge.textContent = cartCount;
      badge.hidden = cartCount === 0;
    }
  }

  function renderCart() {
    if (!emptyState || !filledState) return;
    if (cartCount === 0) {
      emptyState.hidden = false;
      filledState.hidden = true;
    } else {
      emptyState.hidden = true;
      filledState.hidden = false;
      if (cartQuantity) cartQuantity.textContent = cartCount;
      if (cartTotal) cartTotal.textContent = `$${125 * cartCount}.00`;
    }
  }

  if (plusBtn) {
    plusBtn.addEventListener("click", () => {
      qty += 1;
      renderQty();
    });
  }

  if (minusBtn) {
    minusBtn.addEventListener("click", () => {
      qty = Math.max(0, qty - 1);
      renderQty();
    });
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      if (qty === 0) return;
      cartCount = qty; // overwrite with selected amount
      renderBadge();
      renderCart();

      qty = 0; // reset selector
      renderQty();
      showToast("Item added to cart ✅");
    });
  }

  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      cartCount = 0;
      renderBadge();
      renderCart();
      qty = 0;
      renderQty();
    });
  }

  if (cartBtn && cartDropdown) {
    cartBtn.addEventListener("click", () => {
      cartDropdown.hidden = !cartDropdown.hidden;
      cartDropdown.classList.toggle("open");
    });
  }

  // Initial render
  renderQty();
  renderBadge();
  renderCart();

  /* ======================
     LIGHTBOX + PAGE THUMBNAILS
  ====================== */
  const lightbox = document.querySelector(".lightbox");
  const lightboxMain = document.querySelector(".lightbox__main");
  const lightboxThumbs = document.querySelectorAll(".lightbox__thumbs img");

  const openTrigger = document.querySelector(".product__image");
  const lbCloseBtn = document.querySelector(".lightbox__close");
  const nextBtn = document.querySelector(".lightbox__next");
  const prevBtn = document.querySelector(".lightbox__prev");

  // Page main + thumbs
  const pageMain = document.querySelector(".product__image");
  const pageThumbs = document.querySelectorAll(".product__thumbnails img");

  // Shared index
  let currentIndex = 0;

  function updateLightbox(index) {
    if (!lightboxMain || !lightboxThumbs.length) return;
    const newSrc = lightboxThumbs[index].src.replace("-thumbnail", "");
    lightboxMain.src = newSrc;

    lightboxThumbs.forEach((t) => t.classList.remove("active"));
    if (lightboxThumbs[index]) lightboxThumbs[index].classList.add("active");
  }

  function updatePageImage(index) {
    if (!pageMain || !pageThumbs.length) return;
    const newSrc = pageThumbs[index].src.replace("-thumbnail", "");
    pageMain.src = newSrc;

    pageThumbs.forEach((t) => t.classList.remove("active"));
    if (pageThumbs[index]) pageThumbs[index].classList.add("active");

    currentIndex = index; // keep in sync
  }

  // --- Lightbox Events ---
  if (openTrigger && lightbox) {
    openTrigger.addEventListener("click", () => {
      // Only open lightbox on desktop/tablet
      if (window.matchMedia("(min-width: 701px)").matches) {
        lightbox.classList.add("active");
        lightbox.classList.remove("hidden"); // IMPORTANT: remove .hidden so it can show
        updateLightbox(currentIndex);
      }
    });
  }

  if (lbCloseBtn && lightbox) {
    lbCloseBtn.addEventListener("click", () => {
      lightbox.classList.remove("active");
      lightbox.classList.add("hidden"); // put it back
    });
  }

  if (nextBtn && lightboxThumbs.length) {
    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % lightboxThumbs.length;
      updateLightbox(currentIndex);
      updatePageImage(currentIndex);
    });
  }

  if (prevBtn && lightboxThumbs.length) {
    prevBtn.addEventListener("click", () => {
      currentIndex =
        (currentIndex - 1 + lightboxThumbs.length) % lightboxThumbs.length;
      updateLightbox(currentIndex);
      updatePageImage(currentIndex);
    });
  }

  lightboxThumbs.forEach((thumb, i) => {
    thumb.addEventListener("click", () => {
      currentIndex = i;
      updateLightbox(i);
      updatePageImage(i);
    });
  });

  // --- Page Thumbnails ---
  pageThumbs.forEach((thumb, i) => {
    thumb.addEventListener("click", () => updatePageImage(i));
  });

  /* ======================
     MOBILE IMAGE SLIDER (no thumbnails)
  ====================== */
  const mobilePrev = document.querySelector(".gallery__prev");
  const mobileNext = document.querySelector(".gallery__next");
  // main product image element (same on desktop & mobile)
  const mobileImage = document.querySelector(".product__image");

  // Show arrows only on mobile, hide on desktop
  function setMobileArrowsVisibility() {
    const isMobile = window.matchMedia("(max-width: 700px)").matches;
    if (mobilePrev) mobilePrev.hidden = !isMobile;
    if (mobileNext) mobileNext.hidden = !isMobile;
  }
  setMobileArrowsVisibility();
  window.addEventListener("resize", setMobileArrowsVisibility);

  function goMobile(step) {
    if (!pageThumbs.length || !mobileImage) return;
    const len = pageThumbs.length;
    currentIndex = (currentIndex + step + len) % len;
    // Reuse the same updater so everything stays in sync
    updatePageImage(currentIndex);
    updateLightbox(currentIndex);
  }

  if (mobileNext) {
    mobileNext.addEventListener("click", (e) => {
      e.stopPropagation();
      goMobile(+1);
    });
  }

  if (mobilePrev) {
    mobilePrev.addEventListener("click", (e) => {
      e.stopPropagation();
      goMobile(-1);
    });
  }

  /* ======================
     TOAST
  ====================== */
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
});
