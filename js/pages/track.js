import { api } from "../api.js";
import { renderLayout } from "../layout.js";
import { escapeHtml, statusBadge } from "../utils.js";

export function renderTrackPage() {
  renderLayout({
    activePath: "/track",
    title: "Track Application",
    contentHtml: `
      <div class="main-narrow">
        <div class="page-header">
          <div>
            <h1 class="page-title">Track Application</h1>
            <p class="page-subtitle">Enter your Application ID to check your current review status.</p>
          </div>
        </div>

        <div class="card">
          <form id="track-form" class="form-stack" novalidate>
            <div class="form-group">
              <label for="track-id" class="form-label">Application ID <span class="required-mark">*</span></label>
              <div class="input-inline">
                <input
                  id="track-id"
                  name="applicationId"
                  type="text"
                  class="form-control"
                  placeholder="e.g. #APP-0101"
                  required
                />
                <button type="submit" class="btn btn-primary">Track</button>
              </div>
              <div class="field-error" id="err-track-id"></div>
            </div>
          </form>

          <div class="sample-bar">
            <span>Sample IDs:</span>
            <button type="button" class="sample-chip" data-sample-id="#APP-0101">#APP-0101 (Pending)</button>
            <button type="button" class="sample-chip" data-sample-id="#APP-0102">#APP-0102 (Approved)</button>
            <button type="button" class="sample-chip" data-sample-id="#APP-0103">#APP-0103 (Rejected)</button>
          </div>

          <div id="track-result" aria-live="polite"></div>
        </div>
      </div>
    `
  });

  const form = document.getElementById("track-form");
  const input = document.getElementById("track-id");
  const errorEl = document.getElementById("err-track-id");
  const resultEl = document.getElementById("track-result");

  async function runLookup() {
    const rawId = input.value.trim();
    if (!rawId) {
      errorEl.textContent = "Please enter an Application ID.";
      input.classList.add("is-invalid");
      resultEl.innerHTML = "";
      return;
    }

    errorEl.textContent = "";
    input.classList.remove("is-invalid");

    const application = await api.trackApplication(rawId);
    if (!application) {
      resultEl.innerHTML = `
        <div class="alert alert-danger" role="alert">
          <p class="alert-title">Application Not Found</p>
          <p class="alert-body">No application exists with ID <span class="mono">${escapeHtml(rawId)}</span>. Please verify the ID and try again.</p>
        </div>
      `;
      return;
    }

    resultEl.innerHTML = `
      <div class="result-card">
        <div class="result-header">
          <span class="result-id">${escapeHtml(application.id)}</span>
          ${statusBadge(application.status)}
        </div>
        <div class="detail-grid">
          <div>
            <div class="detail-item-label">Name</div>
            <div class="detail-item-value">${escapeHtml(application.name)}</div>
          </div>
          <div>
            <div class="detail-item-label">Status</div>
            <div class="detail-item-value">${escapeHtml(application.status)}</div>
          </div>
          <div>
            <div class="detail-item-label">Submission Date</div>
            <div class="detail-item-value">${escapeHtml(application.submissionDate)}</div>
          </div>
          <div>
            <div class="detail-item-label">Location</div>
            <div class="detail-item-value">${escapeHtml(application.city)}, ${escapeHtml(application.state)}</div>
          </div>
        </div>
      </div>
    `;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runLookup();
  });

  document.querySelectorAll("[data-sample-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.getAttribute("data-sample-id");
      runLookup();
    });
  });
}
