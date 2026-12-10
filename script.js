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
// Projects flagged `featured: true` in projects.js move to the top with a badge.
const projectGrid = document.querySelector(".project-grid");
projectGrid.querySelectorAll(".project-open").forEach((button) => {
  const project = projects.find(
    (item) => item.id === Number(button.dataset.projectId),
  );
  if (!project?.featured) return;
  const card = button.closest(".project-card");
  const badge = document.createElement("span");
  badge.className = "featured-badge";
  badge.textContent = "Destaque";
  card.classList.add("is-featured");
  card.prepend(badge);
});
[...projectGrid.querySelectorAll(".is-featured")]
  .reverse()
  .forEach((card) => projectGrid.prepend(card));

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
// Zoomable image viewer: wheel, pinch, drag and double click, no dependencies.
const viewer = document.querySelector("#viewer");
const zoomLevel = document.querySelector("#zoom-fit-btn");
const fullscreenPrevious = document.querySelector("#fs-prev-btn");
const fullscreenNext = document.querySelector("#fs-next-btn");
const view = { scale: 1, x: 0, y: 0, fit: 1 };
const pointers = new Map();
let pinch = null;

function applyView() {
  fullscreenImage.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
  zoomLevel.textContent = `${Math.round((view.scale / view.fit) * 100)}%`;
}
function clampView() {
  const { width, height } = viewer.getBoundingClientRect();
  const imageWidth = fullscreenImage.naturalWidth * view.scale;
  const imageHeight = fullscreenImage.naturalHeight * view.scale;
  view.x =
    imageWidth <= width
      ? (width - imageWidth) / 2
      : Math.min(0, Math.max(width - imageWidth, view.x));
  view.y =
    imageHeight <= height
      ? (height - imageHeight) / 2
      : Math.min(0, Math.max(height - imageHeight, view.y));
}
function fitView() {
  if (!fullscreen.open || !fullscreenImage.naturalWidth) return;
  const { width, height } = viewer.getBoundingClientRect();
  view.fit = Math.min(
    width / fullscreenImage.naturalWidth,
    height / fullscreenImage.naturalHeight,
  );
  view.scale = view.fit;
  clampView();
  applyView();
}
function zoomAt(factor, pointX, pointY) {
  const maxScale = Math.max(view.fit * 2, 1.5);
  const scale = Math.min(maxScale, Math.max(view.fit, view.scale * factor));
  const ratio = scale / view.scale;
  view.x = pointX - (pointX - view.x) * ratio;
  view.y = pointY - (pointY - view.y) * ratio;
  view.scale = scale;
  clampView();
  applyView();
}
function zoomAtCenter(factor) {
  const { width, height } = viewer.getBoundingClientRect();
  zoomAt(factor, width / 2, height / 2);
}
function localPoint(event) {
  const bounds = viewer.getBoundingClientRect();
  return [event.clientX - bounds.left, event.clientY - bounds.top];
}
function showFullscreenImage() {
  fullscreenImage.src = activeProject.images[imageIndex];
  fullscreenImage.alt = modalImage.alt;
  fullscreenPrevious.hidden = fullscreenNext.hidden =
    activeProject.images.length < 2;
  if (fullscreenImage.complete) requestAnimationFrame(fitView);
}
fullscreenImage.addEventListener("load", fitView);
window.addEventListener("resize", fitView);

viewer.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : 1);
    zoomAt(Math.exp(-delta * 0.0015), ...localPoint(event));
  },
  { passive: false },
);
viewer.addEventListener("pointerdown", (event) => {
  viewer.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  viewer.classList.add("is-dragging");
  pinch = null;
});
viewer.addEventListener("pointermove", (event) => {
  const last = pointers.get(event.pointerId);
  if (!last) return;
  const current = { x: event.clientX, y: event.clientY };
  pointers.set(event.pointerId, current);
  if (pointers.size === 1) {
    view.x += current.x - last.x;
    view.y += current.y - last.y;
    clampView();
    applyView();
    return;
  }
  const [a, b] = [...pointers.values()];
  const bounds = viewer.getBoundingClientRect();
  const distance = Math.hypot(a.x - b.x, a.y - b.y);
  const middle = {
    x: (a.x + b.x) / 2 - bounds.left,
    y: (a.y + b.y) / 2 - bounds.top,
  };
  if (pinch) {
    view.x += middle.x - pinch.middle.x;
    view.y += middle.y - pinch.middle.y;
    zoomAt(distance / pinch.distance, middle.x, middle.y);
  }
  pinch = { distance, middle };
});
["pointerup", "pointercancel"].forEach((type) =>
  viewer.addEventListener(type, (event) => {
    pointers.delete(event.pointerId);
    pinch = null;
    if (!pointers.size) viewer.classList.remove("is-dragging");
  }),
);
viewer.addEventListener("dblclick", (event) => {
  if (view.scale > view.fit * 1.05) fitView();
  else zoomAt(2.5, ...localPoint(event));
});

document.querySelector("#zoom-in-btn").addEventListener("click", () => zoomAtCenter(1.5));
document.querySelector("#zoom-out-btn").addEventListener("click", () => zoomAtCenter(1 / 1.5));
zoomLevel.addEventListener("click", fitView);
fullscreenPrevious.addEventListener("click", () => {
  previous.click();
  showFullscreenImage();
});
fullscreenNext.addEventListener("click", () => {
  next.click();
  showFullscreenImage();
});
fullscreen.addEventListener("keydown", (event) => {
  const actions = {
    "+": () => zoomAtCenter(1.5),
    "=": () => zoomAtCenter(1.5),
    "-": () => zoomAtCenter(1 / 1.5),
    0: fitView,
    ArrowLeft: () => fullscreenPrevious.hidden || fullscreenPrevious.click(),
    ArrowRight: () => fullscreenNext.hidden || fullscreenNext.click(),
  };
  if (!actions[event.key]) return;
  event.preventDefault();
  actions[event.key]();
});

document.querySelector("#expand-image").addEventListener("click", () => {
  fullscreen.showModal();
  showFullscreenImage();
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
