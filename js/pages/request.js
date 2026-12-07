import { api } from "../api.js";
import { US_STATES } from "../data.js";
import { renderLayout } from "../layout.js";
import { escapeHtml } from "../utils.js";

export function renderRequestPage() {
  const stateOptions = US_STATES.map(
    (state) => `<option value="${escapeHtml(state)}">${escapeHtml(state)}</option>`
  ).join("");

  renderLayout({
    activePath: "/request",
    title: "Request Certificate",
    contentHtml: `
      <div class="main-narrow">
        <div class="page-header">
          <div>
            <h1 class="page-title">Request Certificate</h1>
            <p class="page-subtitle">Fill out your details below to apply for a digital certificate.</p>
          </div>
        </div>

        <div class="card">
          <form id="request-form" class="form-stack" novalidate>
            <div class="form-group">
              <label for="req-name" class="form-label">Name <span class="required-mark">*</span></label>
              <input id="req-name" name="name" type="text" class="form-control" placeholder="e.g. Jordan Taylor" required />
              <div class="field-error" id="err-name"></div>
            </div>

            <div class="form-group">
              <label for="req-phone" class="form-label">Phone <span class="required-mark">*</span></label>
              <input id="req-phone" name="phone" type="tel" class="form-control" placeholder="e.g. (415) 555-0192" required />
              <div class="field-error" id="err-phone"></div>
            </div>

            <div class="form-group">
              <span class="form-label">Gender <span class="required-mark">*</span></span>
              <div class="radio-group" role="radiogroup" aria-label="Gender">
                <label class="radio-option">
                  <input type="radio" name="gender" value="Male" />
                  <span>Male</span>
                </label>
                <label class="radio-option">
                  <input type="radio" name="gender" value="Female" />
                  <span>Female</span>
                </label>
                <label class="radio-option">
                  <input type="radio" name="gender" value="Other" />
                  <span>Other</span>
                </label>
              </div>
              <div class="field-error" id="err-gender"></div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="req-city" class="form-label">City <span class="required-mark">*</span></label>
                <input id="req-city" name="city" type="text" class="form-control" placeholder="e.g. Seattle" required />
                <div class="field-error" id="err-city"></div>
              </div>

              <div class="form-group">
                <label for="req-state" class="form-label">State <span class="required-mark">*</span></label>
                <select id="req-state" name="state" class="form-control" required>
                  <option value="">Select a state</option>
                  ${stateOptions}
                </select>
                <div class="field-error" id="err-state"></div>
              </div>
            </div>

            <div>
              <button type="submit" class="btn btn-primary btn-lg">Submit</button>
            </div>
          </form>

          <div id="request-result" aria-live="polite"></div>
        </div>
      </div>
    `
  });

  const form = document.getElementById("request-form");
  const resultEl = document.getElementById("request-result");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("req-name");
    const phoneInput = document.getElementById("req-phone");
    const cityInput = document.getElementById("req-city");
    const stateSelect = document.getElementById("req-state");
    const genderChecked = form.querySelector('input[name="gender"]:checked');

    const values = {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      gender: genderChecked ? genderChecked.value : "",
      city: cityInput.value.trim(),
      state: stateSelect.value.trim()
    };

    const errors = {
      name: values.name ? "" : "Name is required.",
      phone: values.phone ? "" : "Phone number is required.",
      gender: values.gender ? "" : "Please select a gender.",
      city: values.city ? "" : "City is required.",
      state: values.state ? "" : "Please select a state."
    };

    document.getElementById("err-name").textContent = errors.name;
    document.getElementById("err-phone").textContent = errors.phone;
    document.getElementById("err-gender").textContent = errors.gender;
    document.getElementById("err-city").textContent = errors.city;
    document.getElementById("err-state").textContent = errors.state;

    nameInput.classList.toggle("is-invalid", Boolean(errors.name));
    phoneInput.classList.toggle("is-invalid", Boolean(errors.phone));
    cityInput.classList.toggle("is-invalid", Boolean(errors.city));
    stateSelect.classList.toggle("is-invalid", Boolean(errors.state));

    if (Object.values(errors).some(Boolean)) {
      resultEl.innerHTML = "";
      return;
    }

    const created = await api.submitApplication(values);
    form.reset();

    resultEl.innerHTML = `
      <div class="alert alert-success" role="status">
        <p class="alert-title">Application submitted successfully!</p>
        <p class="alert-body">Application ID: <span class="mono">${escapeHtml(created.id)}</span></p>
      </div>
    `;
  });
}
