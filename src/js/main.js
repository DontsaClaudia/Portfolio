import "../css/styles.css";
import manifest from "../../public/images/manifest.json";
import docManifest from "../../public/documents/manifest.json";
import {
  applyStaticUi,
  getEducation,
  getExperiences,
  getProjects,
  getSiteConfig,
  getSkills,
  initI18n,
  setLangChangeHandler,
  t,
} from "./i18n.js";
import { buildCarousel, buildDetailImages, setImageManifest } from "./projects.js";
import { buildDocumentsSection, setDocumentManifest } from "./documents.js";

setImageManifest(manifest);
setDocumentManifest(docManifest);

let currentIndex = 0;
let projects = getProjects();
const carouselState = {};

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;
  grid.innerHTML = getSkills()
    .map(
      (group) => `
    <div class="sk">
      <div class="sk-cat">${group.category}</div>
      <div class="sk-items">${group.items.map((item) => `<div class="sk-item">${item}</div>`).join("")}</div>
    </div>`
    )
    .join("");
}

function renderList(containerId, items, withDesc = false) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items
    .map(
      (item) => `
    <div class="li">
      <div class="li-date">${item.date}</div>
      <div>
        <div class="li-title">${item.title}</div>
        <div class="li-org">${item.org}</div>
        ${withDesc && item.desc ? `<div class="li-desc">${item.desc}</div>` : ""}
      </div>
    </div>`
    )
    .join("");
}

function renderContact() {
  const primary = document.getElementById("contact-links-primary");
  const secondary = document.getElementById("contact-links-secondary");
  if (!primary || !secondary) return;
  const siteConfig = getSiteConfig();
  const primaryLinks = [];
  const secondaryLinks = [];

  if (siteConfig.cvFile) {
    primaryLinks.push(`
      <a class="clk" href="/${siteConfig.cvFile}" download>
        <div class="dot"></div>
        <span class="clk-label">${t("contact.cv")}</span>
        <span class="clk-val">${t("contact.cvAction")}</span>
      </a>`);
  }

  if (siteConfig.email) {
    primaryLinks.push(`
      <a class="clk" href="mailto:${siteConfig.email}">
        <div class="dot"></div>
        <span class="clk-label">${t("contact.email")}</span>
        <span class="clk-val">${siteConfig.email}</span>
      </a>`);
  }

  secondaryLinks.push(`
    <a class="clk" href="tel:${siteConfig.phone}">
      <div class="dot"></div>
      <span class="clk-label">${t("contact.phone")}</span>
      <span class="clk-val">${siteConfig.phoneDisplay}</span>
    </a>
    <div class="clk">
      <div class="dot"></div>
      <span class="clk-label">${t("contact.location")}</span>
      <span class="clk-val">${siteConfig.location}</span>
    </div>
    <a class="clk" href="${siteConfig.linkedin}" target="_blank" rel="noopener noreferrer">
      <div class="dot"></div>
      <span class="clk-label">${t("contact.linkedin")}</span>
      <span class="clk-val">${t("contact.linkedinCta")}</span>
    </a>
    <a class="clk" href="${siteConfig.github}" target="_blank" rel="noopener noreferrer">
      <div class="dot"></div>
      <span class="clk-label">${t("contact.github")}</span>
      <span class="clk-val">DontsaClaudia →</span>
    </a>`);

  primary.innerHTML = primaryLinks.join("");
  secondary.innerHTML = secondaryLinks.join("");
}

function carouselNav(id, dir) {
  const track = document.getElementById(`track-${id}`);
  if (!track) return;
  const slides = track.children.length;
  if (!carouselState[id]) carouselState[id] = 0;
  carouselState[id] = (carouselState[id] + dir + slides) % slides;
  track.style.transform = `translateX(-${carouselState[id] * 100}%)`;
  document.querySelectorAll(`#car-${id} .carousel-dot`).forEach((dot, i) => {
    dot.classList.toggle("active", i === carouselState[id]);
  });
}

function carouselGo(id, index) {
  const track = document.getElementById(`track-${id}`);
  if (!track) return;
  carouselState[id] = index;
  track.style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll(`#car-${id} .carousel-dot`).forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function openLightbox(src) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.getElementById("lightbox-img").src = "";
}

function renderGrid() {
  const grid = document.getElementById("pg");
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (project, index) => `
    <div class="pc" data-project-index="${index}">
      <div class="pc-img">${buildCarousel(project.id, project.images)}</div>
      <div class="pc-body">
        <div class="pc-tag">${project.tag}</div>
        <div class="pc-title">${project.title}</div>
        <div class="pc-desc">${project.desc.substring(0, 90)}…</div>
        <div class="pills">${project.pills.slice(0, 4).map((pill) => `<span class="pill">${pill}</span>`).join("")}</div>
      </div>
    </div>`
    )
    .join("");
}

function closeDocViewer() {
  const viewer = document.getElementById("doc-viewer");
  const frame = document.getElementById("doc-viewer-frame");
  if (!viewer || !frame) return;
  viewer.hidden = true;
  frame.src = "";
}

function openDocViewer(src, label) {
  const viewer = document.getElementById("doc-viewer");
  const frame = document.getElementById("doc-viewer-frame");
  const title = document.getElementById("doc-viewer-title");
  if (!viewer || !frame) return;
  title.textContent = label;
  frame.src = src;
  viewer.hidden = false;
  viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderModal() {
  const project = projects[currentIndex];
  document.getElementById("prevBtn").disabled = currentIndex === 0;
  document.getElementById("nextBtn").disabled = currentIndex === projects.length - 1;

  document.getElementById("mc").innerHTML = `
    <div class="modal-tag">${project.tag}</div>
    <div class="modal-title">${project.title}</div>
    <div class="modal-desc">${project.desc}</div>
    <div class="pills" style="margin-bottom:2rem">${project.pills.map((pill) => `<span class="pill">${pill}</span>`).join("")}</div>
    <div class="modal-vis">${buildDetailImages(project.images)}<div class="modal-vis-cap">${t("modal.capture")} - ${project.title}</div></div>
    ${buildDocumentsSection(project.id, project.links || [])}
    <div class="modal-sec">${t("modal.steps")}</div>
    <div class="modal-steps">${project.steps.map((step) => `<div class="modal-step"><p><strong>${step.t}</strong> - ${step.p}</p></div>`).join("")}</div>
    <div class="modal-sec">${t("modal.keyPoints")}</div>
    <div class="modal-cards">${project.cards.map((card) => `<div class="modal-card"><h4>${card.t}</h4><p>${card.p}</p></div>`).join("")}</div>
  `;
}

function openModal(index) {
  currentIndex = index;
  renderModal();
  document.getElementById("modal").classList.add("open");
  document.getElementById("modal").scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  closeDocViewer();
  document.getElementById("modal").classList.remove("open");
  document.body.style.overflow = "";
}

function navigateProject(direction) {
  closeDocViewer();
  currentIndex = Math.max(0, Math.min(projects.length - 1, currentIndex + direction));
  renderModal();
  document.getElementById("modal").scrollTop = 0;
}

function renderAll() {
  projects = getProjects();
  applyStaticUi();
  renderSkills();
  renderList("experience-list", getExperiences(), true);
  renderList("education-list", getEducation());
  renderContact();
  renderGrid();

  const modalOpen = document.getElementById("modal").classList.contains("open");
  if (modalOpen) renderModal();
}

function bindEvents() {
  const navPill = document.querySelector(".nav-pill");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  const closeNav = () => {
    navPill?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  navToggle?.addEventListener("click", () => {
    const open = navPill?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.getElementById("btn-projects")?.addEventListener("click", () => scrollToSection("projects"));
  document.getElementById("btn-contact-nav")?.addEventListener("click", () => scrollToSection("contact"));
  document.getElementById("back-btn")?.addEventListener("click", closeModal);
  document.getElementById("prevBtn")?.addEventListener("click", () => navigateProject(-1));
  document.getElementById("nextBtn")?.addEventListener("click", () => navigateProject(1));
  document.getElementById("lightbox")?.addEventListener("click", closeLightbox);
  document.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);

  document.getElementById("pg")?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-index]");
    if (!card) return;
    openModal(Number(card.dataset.projectIndex));
  });

  document.getElementById("modal")?.addEventListener("click", (event) => {
    const docBtn = event.target.closest("[data-doc-src]");
    if (docBtn) {
      openDocViewer(docBtn.dataset.docSrc, docBtn.dataset.docLabel);
      return;
    }
    if (event.target.closest("#doc-viewer-close")) closeDocViewer();
  });

  document.addEventListener("click", (event) => {
    const carouselBtn = event.target.closest("[data-carousel][data-dir]");
    if (carouselBtn) {
      event.stopPropagation();
      carouselNav(carouselBtn.dataset.carousel, Number(carouselBtn.dataset.dir));
      return;
    }

    const carouselDot = event.target.closest("[data-carousel][data-index]");
    if (carouselDot) {
      event.stopPropagation();
      carouselGo(carouselDot.dataset.carousel, Number(carouselDot.dataset.index));
      return;
    }

    if (event.target.tagName === "IMG" && event.target.closest(".modal-vis")) {
      event.stopPropagation();
      openLightbox(event.target.src);
    }
  });

  document.addEventListener("keydown", (event) => {
    const modalOpen = document.getElementById("modal").classList.contains("open");
    const lightboxOpen = document.getElementById("lightbox").classList.contains("open");

    if (event.key === "Escape") {
      if (lightboxOpen) closeLightbox();
      else if (modalOpen) closeModal();
      else closeNav();
    }
    if (modalOpen && event.key === "ArrowLeft") navigateProject(-1);
    if (modalOpen && event.key === "ArrowRight") navigateProject(1);
  });
}

function init() {
  initI18n();
  setLangChangeHandler(renderAll);
  renderAll();
  bindEvents();
}

init();
