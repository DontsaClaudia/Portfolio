import { t } from "./i18n.js";

let documentManifest = {};

export function setDocumentManifest(manifest) {
  documentManifest = manifest;
}

export function getProjectDocuments(projectId) {
  return documentManifest[projectId] || [];
}

export function docPath(projectId, file) {
  return `./documents/${projectId}/${encodeURIComponent(file)}`;
}

export function buildDocumentsSection(projectId, links = []) {
  const docs = getProjectDocuments(projectId);
  const hasLinks = links.length > 0;
  if (!docs.length && !hasLinks) {
    return `
    <div class="modal-sec">${t("docs.title")}</div>
    <p class="doc-empty">${t("docs.empty").replace("{projectId}", projectId)}</p>`;
  }

  const list = docs
    .map((doc) => {
      const href = docPath(projectId, doc.file);
      if (doc.type === "pdf") {
        return `
      <button type="button" class="doc-link doc-link-pdf" data-doc-src="${href}" data-doc-label="${doc.label}">
        <span class="doc-icon">PDF</span>
        <span class="doc-label">${doc.label}</span>
        <span class="doc-action">${t("docs.view")}</span>
      </button>`;
      }
      return `
      <a class="doc-link doc-link-dl" href="${href}" download>
        <span class="doc-icon">↓</span>
        <span class="doc-label">${doc.label}</span>
        <span class="doc-action">${t("docs.download")}</span>
      </a>`;
    })
    .join("");

  const external = links
    .map(
      (link) => `
      <a class="doc-link doc-link-ext" href="${link.url}" target="_blank" rel="noopener noreferrer">
        <span class="doc-icon">↗</span>
        <span class="doc-label">${link.label}</span>
        <span class="doc-action">${t("docs.open")}</span>
      </a>`
    )
    .join("");

  const viewer =
    docs.some((d) => d.type === "pdf")
      ? `
    <div class="doc-viewer" id="doc-viewer" hidden>
      <div class="doc-viewer-head">
        <span id="doc-viewer-title"></span>
        <button type="button" class="doc-viewer-close" id="doc-viewer-close">${t("docs.close")}</button>
      </div>
      <iframe id="doc-viewer-frame" title="Document PDF"></iframe>
    </div>`
      : "";

  return `
    <div class="modal-sec">${t("docs.title")}</div>
    <div class="doc-list">${external}${list}</div>${viewer}`;
}
