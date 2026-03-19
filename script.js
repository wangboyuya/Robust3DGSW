const PROJECT_LINKS = {
  arxiv: "",
  page: "#top",
  code: ""
};

function setupProjectLinks() {
  const links = document.querySelectorAll("[data-link]");
  links.forEach((element) => {
    const key = element.dataset.link;
    const href = PROJECT_LINKS[key];

    if (href) {
      element.setAttribute("href", href);
      if (key !== "page") {
        element.setAttribute("target", "_blank");
      }
      return;
    }

    element.classList.add("is-disabled");
    element.setAttribute("aria-disabled", "true");
    element.setAttribute("tabindex", "-1");
    element.removeAttribute("href");

    const badge = document.createElement("span");
    badge.className = "coming-soon";
    badge.textContent = "Coming Soon";
    element.appendChild(badge);
  });
}

function setupRevealAnimation() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -32px 0px"
    }
  );

  items.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 60, 360)}ms`;
    observer.observe(item);
  });
}

function setupBibtexCopy() {
  const button = document.getElementById("copy-bibtex");
  const feedback = document.getElementById("copy-feedback");
  const source = document.getElementById("bibtex-entry");

  if (!button || !feedback || !source) {
    return;
  }

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.textContent);
      feedback.textContent = "Copied.";
    } catch (error) {
      feedback.textContent = "Copy failed.";
    }

    window.setTimeout(() => {
      feedback.textContent = "";
    }, 1800);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupProjectLinks();
  setupRevealAnimation();
  setupBibtexCopy();
});
