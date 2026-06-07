import { siteConfig, skills, experiences, education } from "./config.js";
import { projects } from "./projects.js";
import {
  siteConfigEn,
  skillsEn,
  experiencesEn,
  educationEn,
  uiEn,
} from "./locales/en.js";
import { projectsEn } from "./locales/projects.en.js";

const STORAGE_KEY = "portfolio-lang";

const uiFr = {
  nav: {
    logo: "Mon Portfolio",
    about: "Profil",
    skills: "Compétences",
    projects: "Projets",
    exp: "Expériences",
    education: "Formation",
    contactLink: "Contact",
    contact: "Me contacter",
    menu: "Menu",
  },
  hero: {
    label: "Portfolio",
    tagline: 'Analyser. Visualiser. <em>Décider.</em>',
    avatarAlt: "Photo de Claudia Babette DONTSA WEMBE",
    btnProjects: "Voir mes projets",
    btnCv: "Télécharger mon CV",
    btnContact: "Me contacter",
  },
  sections: {
    skillsLabel: "Ce que je maîtrise",
    skillsTitle: "Compétences",
    projectsLabel: "Mes réalisations",
    projectsTitle: "Projets",
    projectsHint: "- cliquer pour en savoir plus",
    expLabel: "Parcours professionnel",
    expTitle: "Expériences",
    educationLabel: "Parcours académique",
    educationTitle: "Formation",
    contactLabel: "Alternance",
    contactTitle: "Recherche d'alternance",
  },
  contact: {
    email: "Email",
    phone: "Téléphone",
    location: "Localisation",
    linkedin: "LinkedIn",
    linkedinCta: "Voir profil →",
    github: "GitHub",
    cv: "CV",
    cvAction: "Télécharger →",
  },
  modal: {
    back: "← Retour aux projets",
    prev: "← Précédent",
    next: "Suivant →",
    steps: "Étapes du projet",
    keyPoints: "Points clés",
    capture: "Capture",
  },
  docs: {
    title: "Documents & justificatifs",
    empty:
      'Aucun document publié pour ce projet. Ajoutez un PDF dans <code>public/documents/a-importer/{projectId}/</code> puis lancez <code>npm run sync-documents</code>.',
    view: "Consulter →",
    download: "Télécharger",
    open: "Ouvrir",
    close: "Fermer",
  },
  lightbox: {
    close: "Fermer",
    hint: "Clic ou Échap pour fermer",
  },
  footer: {
    degree: "BUT3 Science des données - VCOD",
  },
  meta: {
    title: siteConfig.fullTitle,
    description: siteConfig.description,
    ogDescription:
      "Étudiante en Science des données - Visualisation - Outils décisionnels - Recherche d'alternance septembre 2026",
  },
};

const locales = {
  fr: {
    ui: uiFr,
    siteConfig,
    skills,
    experiences,
    education,
    projects,
    htmlLang: "fr",
    ogLocale: "fr_FR",
  },
  en: {
    ui: uiEn,
    siteConfig: { ...siteConfig, ...siteConfigEn },
    skills: skillsEn,
    experiences: experiencesEn,
    education: educationEn,
    projects: projectsEn,
    htmlLang: "en",
    ogLocale: "en_US",
  },
};

let currentLang = localStorage.getItem(STORAGE_KEY) || "fr";
if (!locales[currentLang]) currentLang = "fr";

let onChange = null;

function getNested(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}

export function getLang() {
  return currentLang;
}

export function t(key) {
  return getNested(locales[currentLang].ui, key) ?? key;
}

export function getSiteConfig() {
  return locales[currentLang].siteConfig;
}

export function getSkills() {
  return locales[currentLang].skills;
}

export function getExperiences() {
  return locales[currentLang].experiences;
}

export function getEducation() {
  return locales[currentLang].education;
}

export function getProjects() {
  return locales[currentLang].projects;
}

export function setLangChangeHandler(handler) {
  onChange = handler;
}

export function setLang(lang) {
  if (!locales[lang] || lang === currentLang) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  applyPageMeta();
  updateLangButtons();
  onChange?.();
}

function updateLangButtons() {
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

export function applyPageMeta() {
  const { ui, htmlLang, ogLocale } = locales[currentLang];
  document.documentElement.lang = htmlLang;
  document.title = ui.meta.title;

  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = ui.meta.description;

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = ui.meta.title;

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.content = ui.meta.ogDescription;

  const ogLocaleMeta = document.querySelector('meta[property="og:locale"]');
  if (ogLocaleMeta) ogLocaleMeta.content = ogLocale;
}

export function applyStaticUi() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = t(el.dataset.i18n);
    if (value) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const value = t(el.dataset.i18nHtml);
    if (value) el.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = t(el.dataset.i18nAria);
    if (!value) return;
    if (el.tagName === "IMG") el.alt = value;
    else el.setAttribute("aria-label", value);
  });

  const cfg = getSiteConfig();
  const cvBtn = document.getElementById("btn-cv");
  if (cvBtn && cfg.cvFile) cvBtn.href = `/${cfg.cvFile}`;

  const heroSub = document.querySelector("[data-content='hero.sub']");
  if (heroSub) heroSub.textContent = cfg.bio;
  const heroRole = document.querySelector("[data-content='hero.role']");
  if (heroRole) heroRole.textContent = cfg.role ?? cfg.tagline;
  const heroDispo = document.querySelector("[data-content='hero.availability']");
  if (heroDispo) heroDispo.textContent = cfg.availability;
  const contactIntro = document.querySelector("[data-content='contact.intro']");
  if (contactIntro) contactIntro.textContent = cfg.contactIntro;

  updateLangButtons();
}

export function initI18n() {
  applyPageMeta();
  applyStaticUi();

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
}
