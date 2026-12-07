import { api } from "../api.js";
import { renderAdminToolbar, renderLayout } from "../layout.js";
import { navigate } from "../router.js";
import { escapeHtml, statusBadge } from "../utils.js";

export async function renderAdminCertificatesPage() {
  if (!api.isAdminLoggedIn()) {
    navigate("/admin/login", { replace: true });
    return;
  }

  const certificates = await api.listCertificates();

  const rowsHtml = certificates.length
    ? certificates
        .map((cert) => {
          const isValid = cert.status === "Valid";
          return `
            <tr>
              <td class="mono">${escapeHtml(cert.id)}</td>
              <td>${escapeHtml(cert.name)}</td>
              <td>${escapeHtml(cert.phone)}</td>
              <td>${escapeHtml(cert.city)}</td>
              <td>${escapeHtml(cert.state)}</td>
              <td>${escapeHtml(cert.issuedOn)}</td>
              <td>${statusBadge(cert.status)}</td>
              <td>
                <button
                  type="button"
                  class="btn btn-outline-danger btn-sm"
                  data-action="revoke"
                  data-cert-id="${escapeHtml(cert.id)}"
                  ${isValid ? "" : "disabled"}
                >Revoke</button>
              </td>
            </tr>
          `;
        })
        .join("")
    : `
        <tr>
          <td colspan="8" style="text-align:center;color:var(--text-muted);padding:28px;">
            No certificates issued yet.
          </td>
        </tr>
      `;

  renderLayout({
    activePath: "/admin/certificates",
    title: "Certificates",
    contentHtml: `
      ${renderAdminToolbar("/admin/certificates")}
      <div class="page-header">
        <div>
          <h1 class="page-title">Certificates</h1>
          <p class="page-subtitle">View all issued digital certificates and revoke credentials when needed.</p>
        </div>
      </div>

      <div id="admin-certs-feedback" aria-live="polite"></div>

      <div class="table-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Certificate ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>City</th>
                <th>State</th>
                <th>Issued On</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="certificates-tbody">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `
  });

  const tbody = document.getElementById("certificates-tbody");
  tbody.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action='revoke']");
    if (!button || button.disabled) return;

    const certId = button.getAttribute("data-cert-id");
    const ok = await api.revokeCertificate(certId);
    await renderAdminCertificatesPage();
    const feedback = document.getElementById("admin-certs-feedback");
    if (feedback && ok) {
      feedback.innerHTML = `
        <div class="alert alert-danger" style="margin-top:0;margin-bottom:18px;" role="status">
          <p class="alert-body">Certificate <span class="mono">${escapeHtml(certId)}</span> has been revoked.</p>
        </div>
      `;
    }
  });
}
