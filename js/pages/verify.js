import { api } from "../api.js";
import { renderLayout } from "../layout.js";
import { escapeHtml, statusBadge } from "../utils.js";

export function renderVerifyPage() {
  renderLayout({
    activePath: "/verify",
    title: "Verify Certificate",
    contentHtml: `
      <div class="main-narrow">
        <div class="page-header">
          <div>
            <h1 class="page-title">Verify Certificate</h1>
            <p class="page-subtitle">Enter a Certificate ID to confirm its validity and issuance details.</p>
          </div>
        </div>

        <div class="card">
          <form id="verify-form" class="form-stack" novalidate>
            <div class="form-group">
              <label for="verify-id" class="form-label">Certificate ID <span class="required-mark">*</span></label>
              <div class="input-inline">
                <input
                  id="verify-id"
                  name="certificateId"
                  type="text"
                  class="form-control"
                  placeholder="e.g. #CERT-0101"
                  required
                />
                <button type="submit" class="btn btn-primary">Verify</button>
              </div>
              <div class="field-error" id="err-verify-id"></div>
            </div>
          </form>

          <div class="sample-bar">
            <span>Sample IDs:</span>
            <button type="button" class="sample-chip" data-sample-cert="#CERT-0101">#CERT-0101 (Valid)</button>
            <button type="button" class="sample-chip" data-sample-cert="#CERT-0103">#CERT-0103 (Revoked)</button>
          </div>

          <div id="verify-result" aria-live="polite"></div>
        </div>
      </div>
    `
  });

  const form = document.getElementById("verify-form");
  const input = document.getElementById("verify-id");
  const errorEl = document.getElementById("err-verify-id");
  const resultEl = document.getElementById("verify-result");

  async function runVerify() {
    const rawId = input.value.trim();
    if (!rawId) {
      errorEl.textContent = "Please enter a Certificate ID.";
      input.classList.add("is-invalid");
      resultEl.innerHTML = "";
      return;
    }

    errorEl.textContent = "";
    input.classList.remove("is-invalid");

    const certificate = await api.verifyCertificate(rawId);
    if (!certificate) {
      resultEl.innerHTML = `
        <div class="alert alert-danger" role="alert">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px;">
            <p class="alert-title" style="margin:0;">Certificate Not Found</p>
            ${statusBadge("Not Found")}
          </div>
          <p class="alert-body">No certificate record matches ID <span class="mono">${escapeHtml(rawId)}</span>.</p>
        </div>
      `;
      return;
    }

    resultEl.innerHTML = `
      <div class="result-card">
        <div class="result-header">
          <span class="result-id">${escapeHtml(certificate.id)}</span>
          ${statusBadge(certificate.status)}
        </div>
        <div class="detail-grid">
          <div>
            <div class="detail-item-label">Name</div>
            <div class="detail-item-value">${escapeHtml(certificate.name)}</div>
          </div>
          <div>
            <div class="detail-item-label">Phone</div>
            <div class="detail-item-value">${escapeHtml(certificate.phone)}</div>
          </div>
          <div>
            <div class="detail-item-label">Issued On</div>
            <div class="detail-item-value">${escapeHtml(certificate.issuedOn)}</div>
          </div>
          <div>
            <div class="detail-item-label">Status</div>
            <div class="detail-item-value">${escapeHtml(certificate.status)}</div>
          </div>
        </div>
      </div>
    `;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runVerify();
  });

  document.querySelectorAll("[data-sample-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.getAttribute("data-sample-cert");
      runVerify();
    });
  });
}
