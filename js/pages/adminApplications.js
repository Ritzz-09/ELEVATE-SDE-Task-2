import { api } from "../api.js";
import { renderAdminToolbar, renderLayout } from "../layout.js";
import { navigate } from "../router.js";
import { escapeHtml, statusBadge } from "../utils.js";

export async function renderAdminApplicationsPage() {
  if (!api.isAdminLoggedIn()) {
    navigate("/admin/login", { replace: true });
    return;
  }

  const applications = await api.listApplications();

  const rowsHtml = applications.length
    ? applications
        .map((app) => {
          const isPending = app.status === "Pending";
          return `
            <tr>
              <td class="mono">${escapeHtml(app.id)}</td>
              <td>${escapeHtml(app.name)}</td>
              <td>${escapeHtml(app.phone)}</td>
              <td>${escapeHtml(app.gender)}</td>
              <td>${escapeHtml(app.city)}</td>
              <td>${escapeHtml(app.state)}</td>
              <td>${statusBadge(app.status)}</td>
              <td>
                <div class="action-group">
                  <button
                    type="button"
                    class="btn btn-success btn-sm"
                    data-action="issue"
                    data-app-id="${escapeHtml(app.id)}"
                    ${isPending ? "" : "disabled"}
                  >Issue</button>
                  <button
                    type="button"
                    class="btn btn-outline-danger btn-sm"
                    data-action="reject"
                    data-app-id="${escapeHtml(app.id)}"
                    ${isPending ? "" : "disabled"}
                  >Reject</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("")
    : `
        <tr>
          <td colspan="8" style="text-align:center;color:var(--text-muted);padding:28px;">
            No applications found.
          </td>
        </tr>
      `;

  renderLayout({
    activePath: "/admin/applications",
    title: "Applications",
    contentHtml: `
      ${renderAdminToolbar("/admin/applications")}
      <div class="page-header">
        <div>
          <h1 class="page-title">Applications</h1>
          <p class="page-subtitle">Review incoming certificate requests and issue or reject applications.</p>
        </div>
      </div>

      <div id="admin-apps-feedback" aria-live="polite"></div>

      <div class="table-card">
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>City</th>
                <th>State</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="applications-tbody">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `
  });

  const tbody = document.getElementById("applications-tbody");
  tbody.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button || button.disabled) return;

    const action = button.getAttribute("data-action");
    const appId = button.getAttribute("data-app-id");

    if (action === "issue") {
      const cert = await api.issueApplication(appId);
      await renderAdminApplicationsPage();
      const feedback = document.getElementById("admin-apps-feedback");
      if (feedback && cert) {
        feedback.innerHTML = `
          <div class="alert alert-success" style="margin-top:0;margin-bottom:18px;" role="status">
            <p class="alert-body">Application <span class="mono">${escapeHtml(appId)}</span> approved and certificate <span class="mono">${escapeHtml(cert.id)}</span> issued.</p>
          </div>
        `;
      }
    } else if (action === "reject") {
      const ok = await api.rejectApplication(appId);
      await renderAdminApplicationsPage();
      const feedback = document.getElementById("admin-apps-feedback");
      if (feedback && ok) {
        feedback.innerHTML = `
          <div class="alert alert-info" style="margin-top:0;margin-bottom:18px;" role="status">
            <p class="alert-body">Application <span class="mono">${escapeHtml(appId)}</span> has been rejected.</p>
          </div>
        `;
      }
    }
  });
}
