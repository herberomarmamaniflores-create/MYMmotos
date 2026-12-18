// Configuración editable: agrega el número internacional sin signos, espacios ni símbolos.
// Ejemplo: "59170000000". Los enlaces oficiales pueden agregarse en los campos de redes sociales.
const SITE_CONFIG = {
  whatsappNumber: "",
  socialLinks: {
    Facebook: "https://www.facebook.com/profile.php?id=100066317511181&mibextid=ZbWKwL",
    Instagram: "https://www.instagram.com/mymtalleresbajaj?knvt=MXdhdGpodjd6YnZiYg==",
    TikTok: "https://www.tiktok.com/@tallermym_1?_r=1&_t=ZS-9C8el9IL08i",
    YouTube: ""
  }
};

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const toast = document.querySelector(".toast");
const branchModal = document.querySelector("#branch-modal");
const branchOptions = document.querySelectorAll(".branch-options button");
let toastTimer;
let branchConsultMessage = "Hola, quiero consultar repuestos disponibles en MYM.";

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  mainNav.classList.remove("open");
}

function openBranchModal(message, category = "") {
  branchConsultMessage = message;
  if (!branchModal) return;

  branchOptions.forEach(option => {
    const unavailableInPeru = (category === "cascos" || category === "maleteros") && option.dataset.branch === "Av. Perú";
    option.hidden = unavailableInPeru;
  });

  branchModal.classList.add("open");
  branchModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeBranchModal() {
  if (!branchModal) return;
  branchModal.classList.remove("open");
  branchModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMenu();
  });
}

document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const message = link.dataset.whatsapp || "Hola, quiero recibir información sobre MYM.";

    if (!SITE_CONFIG.whatsappNumber) {
      showToast("El número de WhatsApp oficial todavía no está configurado.");
      return;
    }

    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

document.querySelectorAll("[data-social]").forEach(link => {
  const network = link.dataset.social;
  const url = SITE_CONFIG.socialLinks[network];

  if (!url) {
    link.addEventListener("click", event => {
      event.preventDefault();
      showToast(`El perfil oficial de ${network} todavía no está configurado.`);
    });
  } else {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav a[href^='#']")];

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0.01 });

  sections.forEach(section => observer.observe(section));
}

const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll(".branch-consult").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openBranchModal(link.dataset.whatsapp || "Hola, quiero consultar repuestos disponibles en MYM.", link.dataset.category || "");
  });
});

branchOptions.forEach(option => {
  option.addEventListener("click", () => {
    const branch = option.dataset.branch;
    const number = option.dataset.whatsappNumber;
    const message = `${branchConsultMessage} Mi consulta es para la sucursal MYM - ${branch}.`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    closeBranchModal();
  });
});

document.querySelectorAll("[data-close-modal]").forEach(control => {
  control.addEventListener("click", closeBranchModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeBranchModal();
});
