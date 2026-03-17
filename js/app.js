document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

const burger        = document.getElementById("burger");
const mobileMenu    = document.getElementById("mobileMenu");
const mobileOverlay = document.getElementById("mobileOverlay");
const mobileClose   = document.getElementById("mobileClose");

function openMenu() {
  mobileMenu.classList.add("open");
  mobileOverlay.classList.add("open");
  burger.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeMenu() {
  mobileMenu.classList.remove("open");
  mobileOverlay.classList.remove("open");
  burger.classList.remove("open");
  document.body.style.overflow = "";
}
burger.addEventListener("click", openMenu);
mobileClose.addEventListener("click", closeMenu);
mobileOverlay.addEventListener("click", closeMenu);
document.querySelectorAll(".mobile-link").forEach(l => l.addEventListener("click", closeMenu));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("✅ ¡Solicitud enviada! Te contactamos en 30 minutos 🚀");
  e.target.reset();
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
    }
  });
});

document.querySelectorAll(".gal-item").forEach(item => {
  item.addEventListener("click", () => {
    const img     = item.querySelector("img");
    const caption = item.querySelector(".gal-item__caption");
    const overlay = document.createElement("div");
    overlay.style.cssText = "position:fixed;inset:0;z-index:500;background:rgba(0,0,0,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;padding:2rem;";
    const image = document.createElement("img");
    image.src = img.src;
    image.style.cssText = "max-width:90vw;max-height:80vh;object-fit:contain;border-radius:12px;";
    const cap = document.createElement("p");
    cap.textContent = caption ? caption.textContent : "";
    cap.style.cssText = "color:rgba(255,255,255,.8);margin-top:1rem;font-size:.9rem;font-family:'Poppins',sans-serif;";
    const close = document.createElement("button");
    close.textContent = "✕";
    close.style.cssText = "position:absolute;top:1.5rem;right:1.5rem;background:rgba(255,255,255,.15);border:none;color:#fff;font-size:1.5rem;width:44px;height:44px;border-radius:50%;cursor:pointer;";
    overlay.appendChild(image);
    overlay.appendChild(cap);
    overlay.appendChild(close);
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    overlay.addEventListener("click", () => { overlay.remove(); document.body.style.overflow = ""; });
  });
});