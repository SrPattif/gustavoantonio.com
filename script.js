"use strict";
const themeToggle = document.querySelector(".theme-toggle");
function applyTheme(theme) {
  const dark = theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.title = dark ? "Ativar tema claro" : "Ativar tema escuro";
  document.querySelector('meta[name="theme-color"]').content = dark
    ? "#2b2c35"
    : "#f7f7fa";
}
applyTheme(document.documentElement.dataset.theme);
themeToggle.addEventListener("click", () => {
  const theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
});
window.addEventListener("storage", (event) => {
  if (event.key === "portfolio-theme" || event.key === null)
    applyTheme(event.newValue);
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");
function closeMenu() {
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) closeMenu();
});
window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});
// Schedule at most one visual update per frame.
const progress = document.querySelector(".scroll-progress");
let framePending = false;
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
  framePending = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(updateProgress);
    }
  },
  { passive: true },
);
window.addEventListener("resize", updateProgress);
updateProgress();
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll("a").forEach((link) => {
        if (link.hash === `#${entry.target.id}`)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-15% 0px -55% 0px", threshold: 0 },
);
document
  .querySelectorAll("main section[id]")
  .forEach((section) => sectionObserver.observe(section));
// Native dialogs contain focus, support Escape and restore focus on close.
const modal = document.querySelector("#project-modal");
const fullscreen = document.querySelector("#fullscreen-modal");
const modalImage = document.querySelector("#modal-image");
const fullscreenImage = document.querySelector("#fullscreen-image");
const previous = document.querySelector("#prev-image-btn");
const next = document.querySelector("#next-image-btn");
let activeProject;
let imageIndex = 0;
let projectTrigger;
function updateImage() {
  modalImage.src = activeProject.images[imageIndex];
  modalImage.alt = `${activeProject.title} — documentação visual ${imageIndex + 1}`;
  document.querySelector("#image-counter").textContent =
    `${imageIndex + 1} / ${activeProject.images.length}`;
  previous.hidden = next.hidden = activeProject.images.length < 2;
}
document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    activeProject = projects.find(
      (project) => project.id === Number(button.dataset.projectId),
    );
    if (!activeProject) return;
    projectTrigger = button;
    imageIndex = 0;
    document.querySelector("#modal-title").textContent = activeProject.title;
    // Only local, authored content from projects.js is rendered as HTML.
    document.querySelector("#modal-description").innerHTML =
      activeProject.fullDescription;
    updateImage();
    modal.showModal();
    modal.scrollTop = 0;
    document.querySelector("#close-modal-btn").focus();
  });
});
document
  .querySelector("#close-modal-btn")
  .addEventListener("click", () => modal.close());
modal.addEventListener("close", () => {
  projectTrigger?.focus({ preventScroll: true });
});
previous.addEventListener("click", () => {
  imageIndex =
    (imageIndex - 1 + activeProject.images.length) %
    activeProject.images.length;
  updateImage();
});
next.addEventListener("click", () => {
  imageIndex = (imageIndex + 1) % activeProject.images.length;
  updateImage();
});
document.querySelector("#expand-image").addEventListener("click", () => {
  fullscreenImage.src = modalImage.src;
  fullscreenImage.alt = modalImage.alt;
  fullscreen.showModal();
});
document
  .querySelector("#close-fullscreen-btn")
  .addEventListener("click", () => fullscreen.close());
[modal, fullscreen].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom)
    )
      dialog.close();
  });
});
document.querySelector("#year").textContent = new Date().getFullYear();
