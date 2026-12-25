const DAD_WHATSAPP_NUMBER = "919045178193";

// 0. Branded Opening Splash Screen
window.addEventListener("load", () => {
  const loader = document.getElementById("page-loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("loader-hidden");
    }, 1300);
  }
});

const filterButtons = document.querySelectorAll(".filter-btn");
const medCards = document.querySelectorAll(".med-card");
const searchInput = document.getElementById("med-search");

let activeCategory = "all";

// 1. Combined Category Filter + Live Search
function updateMedicineDisplay() {
  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

  medCards.forEach((card) => {
    const category = card.getAttribute("data-category");
    const text = card.innerText.toLowerCase();

    const matchesCategory = activeCategory === "all" || category === activeCategory;
    const matchesSearch = text.includes(query);

    card.style.display = matchesCategory && matchesSearch ? "flex" : "none";
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    activeCategory = btn.getAttribute("data-category");
    updateMedicineDisplay();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", updateMedicineDisplay);
}

// 2. Product Image Zoom Modal
const modal = document.getElementById("img-modal");
const modalImg = document.getElementById("modal-img");
const modalCaption = document.getElementById("modal-caption");
const closeBtn = document.querySelector(".modal-close");

document.querySelectorAll(".med-img-box img").forEach((img) => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
    modalCaption.innerText = img.alt;
  });
});

if (closeBtn) {
  closeBtn.addEventListener("click", () => (modal.style.display = "none"));
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
}

// 3. Smooth Counter Animation on Scroll
const counters = document.querySelectorAll(".stat-number");
let counted = false;

function runCounters() {
  const statsSection = document.querySelector(".stats-bar");
  if (!statsSection || counted) return;

  const top = statsSection.getBoundingClientRect().top;
  if (top < window.innerHeight - 50) {
    counted = true;
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let current = 0;
      const step = Math.ceil(target / 40);

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          counter.innerText = target;
          clearInterval(timer);
        } else {
          counter.innerText = current;
        }
      }, 30);
    });
  }
}

window.addEventListener("scroll", runCounters);
runCounters();

// 4. Scroll-Reveal Animation for All Cards & Sections
const revealTargets = document.querySelectorAll(
  ".highlight-card, .stats-bar, .leader-card, .med-card, .franchise-box, .contact-info, .contact-form"
);

const scrollObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${(index % 3) * 0.12}s`;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => {
  el.classList.add("reveal-on-scroll");
  scrollObserver.observe(el);
});

// 5. Auto-fill inquiry form when clicking "Enquire"
document.querySelectorAll(".enquire-med-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const medName = btn.getAttribute("data-med");
    document.getElementById("subject-med").value = `Product Inquiry: ${medName}`;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
});

// 6. Forward Inquiry Form directly to WhatsApp
document.getElementById("inquiry-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const sender = document.getElementById("sender-name").value.trim();
  const phone = document.getElementById("sender-phone").value.trim();
  const subject = document.getElementById("subject-med").value.trim() || "General Inquiry";
  const message = document.getElementById("sender-msg").value.trim();

  const whatsappText =
    `Hello Bionoxa Pharmaceuticals,%0A` +
    `*Name:* ${encodeURIComponent(sender)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Subject:* ${encodeURIComponent(subject)}%0A` +
    `*Message:* ${encodeURIComponent(message)}`;

  document.getElementById("form-feedback").innerText =
    `Opening WhatsApp to send your inquiry to Dr. Vijay Kumar...`;

  window.open(`https://wa.me{DAD_WHATSAPP_NUMBER}?text=${whatsappText}`, "_blank");
  e.target.reset();
});
