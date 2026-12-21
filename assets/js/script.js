"use strict";

const sidebar = document.querySelector("[data-sidebar]");
const sidebarButton = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarButton) {
  sidebarButton.addEventListener("click", () => {
    const isActive = sidebar.classList.toggle("active");
    sidebarButton.setAttribute("aria-expanded", String(isActive));
  });
}

const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll(".page");

function activatePage(pageName) {
  pages.forEach((page) => {
    page.classList.toggle("active", page.dataset.page === pageName);
  });

  navigationLinks.forEach((link) => {
    const isActive = link.dataset.page === pageName;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  const hash = pageName === "about" ? "" : `#${pageName}`;
  history.replaceState(null, "", `${window.location.pathname}${hash}`);
}

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => activatePage(link.dataset.page));
});

const initialPage = window.location.hash.slice(1);
if (initialPage && document.querySelector(`.page[data-page="${initialPage}"]`)) {
  activatePage(initialPage);
}

const filterButtons = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    filterItems.forEach((item) => {
      item.classList.toggle(
        "hidden",
        selectedCategory !== "all" && item.dataset.category !== selectedCategory
      );
    });
  });
});

const contactForm = document.querySelector("[data-form]");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:harishsemwal581@gmail.com?subject=${subject}&body=${body}`;
  });
}
