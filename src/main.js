import "./styles.css";

document.documentElement.classList.add("js");

function initNavBar() {
  const nav = document.querySelector("[data-nav-bar]");
  if (!nav) return;
  const toggle = nav.querySelector("[data-nav-toggle]");
  const panel = nav.querySelector("#nav-bar-panel");

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
  };

  toggle?.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  panel?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  const onScroll = () => {
    nav.classList.toggle("is-stuck", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
  );

  items.forEach((el) => io.observe(el));
}

function initForms() {
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const company = form.querySelector('[name="company"]');
      if (company && company.value) return;

      form.classList.add("is-submitted");
      const btn = form.querySelector('button[type="submit"]');
      if (btn && !btn.dataset.originalText) {
        btn.dataset.originalText = btn.textContent || "";
        btn.textContent = "Thanks. We'll come back to you with a quote.";
        btn.disabled = true;
      }
    });
  });
}

function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = year;
  });
}

initNavBar();
initReveal();
initForms();
initYear();
