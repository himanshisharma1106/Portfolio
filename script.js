const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navMenu");


// ==================== THEME ====================

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
      document.body.classList.contains("dark") ? "☀" : "☾";

    localStorage.setItem(
      "hs-theme",
      document.body.classList.contains("dark")
        ? "dark"
        : "light"
    );
  });

  if (localStorage.getItem("hs-theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
  }
}


// ==================== MOBILE MENU ====================

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}


// ==================== REVEAL ANIMATION ====================

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach(el => {
  observer.observe(el);
});


// ==================== MINI STATS ====================

const stats = document.querySelector(".mini-stats");

if (stats) {

  const counters = stats.querySelectorAll("[data-count]");

  counters.forEach(counter => {

    const target = Number(counter.getAttribute("data-count"));

    let current = 0;

    const increment = target / 30;

    const updateCounter = () => {

      current += increment;

      if (current < target) {

        counter.textContent =
          target === 100
            ? Math.floor(current) + "+"
            : Math.floor(current);

        requestAnimationFrame(updateCounter);

      } else {

        counter.textContent =
          target === 100
            ? "100+"
            : target;
      }
    };

    updateCounter();
  });
}


// ==================== CERTIFICATE MODAL ====================

const modal = document.getElementById("certModal");
const modalTitle = document.getElementById("modalTitle");
const modalOrg = document.getElementById("modalOrg");
const modalDetail = document.getElementById("modalDetail");
const modalImage = document.getElementById("modalImage");

if (modal) {

  document.querySelectorAll(".cert-card").forEach(card => {

    card.addEventListener("click", () => {

      if (modalTitle) {
        modalTitle.textContent = card.dataset.title || "";
      }

      if (modalOrg) {
        modalOrg.textContent = card.dataset.org || "";
      }

      if (modalDetail) {
        modalDetail.textContent = card.dataset.detail || "";
      }

      if (modalImage) {
        modalImage.src = card.dataset.img || "";
        modalImage.alt =
          (card.dataset.title || "") + " certificate";
      }

      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "hidden";
    });
  });


  // CLOSE MODAL

  document.querySelectorAll("[data-close]").forEach(el => {

    el.addEventListener("click", () => {

      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");

      document.body.style.overflow = "";
    });
  });


  // ESCAPE KEY

  document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");

      document.body.style.overflow = "";
    }
  });
}


// ==================== COPY EMAIL ====================

const copyBtn = document.getElementById("copyEmail");
const toast = document.getElementById("toast");

if (copyBtn && toast) {

  copyBtn.addEventListener("click", async () => {

    try {

      await navigator.clipboard.writeText(
        copyBtn.dataset.email
      );

      toast.textContent =
        "Email copied to clipboard.";

    } catch {

      toast.textContent =
        copyBtn.dataset.email;
    }

    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  });
}
