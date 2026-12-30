// Scroll-reveal animation (Framer-style spring entrance)
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Navbar scroll state + subtle hero parallax
const navbar = document.getElementById("navbar");
const heroBg = document.getElementById("heroBg");

window.addEventListener(
  "scroll",
  () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle("scrolled", scrollY > 40);
    if (heroBg && scrollY < window.innerHeight) {
      heroBg.style.transform = `translate3d(0, ${scrollY * 0.18}px, 0)`;
    }
  },
  { passive: true }
);

// Slide-out Navigation Drawer
const menuToggle = document.getElementById("menuToggle");
const navDrawer = document.getElementById("navDrawer");
const drawerClose = document.getElementById("drawerClose");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerLinks = document.querySelectorAll(".drawer-link");

function setDrawer(open) {
  navDrawer.classList.toggle("open", open);
  navDrawer.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle?.addEventListener("click", () => setDrawer(true));
drawerClose?.addEventListener("click", () => setDrawer(false));
drawerBackdrop?.addEventListener("click", () => setDrawer(false));
drawerLinks.forEach((link) => link.addEventListener("click", () => setDrawer(false)));

// Shared Multi-Photo Gallery & Lightbox Controller
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let activeGalleryController = null;

function initGallery(galleryEl) {
  const mainImg = galleryEl.querySelector(".gallery-active-img");
  const captionEl = galleryEl.querySelector(".gallery-caption");
  const counterEl = galleryEl.querySelector(".gallery-counter");
  const thumbs = Array.from(galleryEl.querySelectorAll(".thumb"));
  const prevBtn = galleryEl.querySelector(".gallery-nav.prev");
  const nextBtn = galleryEl.querySelector(".gallery-nav.next");
  const zoomBtn = galleryEl.querySelector(".gallery-zoom");

  let currentIndex = 0;

  function setSlide(index) {
    currentIndex = (index + thumbs.length) % thumbs.length;
    const activeThumb = thumbs[currentIndex];
    const src = activeThumb.dataset.src;
    const caption = activeThumb.dataset.caption;

    mainImg.src = src;
    captionEl.textContent = caption;
    counterEl.textContent = `${currentIndex + 1} / ${thumbs.length}`;
    thumbs.forEach((t, i) => t.classList.toggle("active", i === currentIndex));

    if (lightbox.classList.contains("open") && activeGalleryController === controller) {
      lightboxImg.src = src;
      lightboxCaption.textContent = caption;
    }
  }

  const controller = {
    prev: () => setSlide(currentIndex - 1),
    next: () => setSlide(currentIndex + 1),
    open: () => {
      activeGalleryController = controller;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      setSlide(currentIndex);
    },
  };

  thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => setSlide(i)));
  prevBtn?.addEventListener("click", controller.prev);
  nextBtn?.addEventListener("click", controller.next);
  zoomBtn?.addEventListener("click", controller.open);
  mainImg?.addEventListener("click", controller.open);
}

document.querySelectorAll("[data-gallery]").forEach(initGallery);

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

lightboxClose?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => activeGalleryController?.prev());
lightboxNext?.addEventListener("click", () => activeGalleryController?.next());

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") activeGalleryController?.prev();
  if (e.key === "ArrowRight") activeGalleryController?.next();
});
