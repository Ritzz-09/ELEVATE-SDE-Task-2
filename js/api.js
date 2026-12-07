/**
 * CredVault API Service Layer
 * Currently backed by local dummy data & localStorage for frontend prototyping.
 * In the next task, replace each method body with fetch() calls to your backend REST API.
 */
import {
  allocateApplicationId,
  allocateCertificateId,
  getAdminSession,
  getStoredApplications,
  getStoredCertificates,
  saveStoredApplications,
  saveStoredCertificates,
  setAdminSession
} from "./store.js";
import { getTodayISO, normalizeLookupId } from "./utils.js";

export const api = {
  async submitApplication({ name, phone, gender, city, state }) {
    const applications = getStoredApplications();
    const newApp = {
      id: allocateApplicationId(),
      name: name.trim(),
      phone: phone.trim(),
      gender,
      city: city.trim(),
      state,
      submissionDate: getTodayISO(),
      status: "Pending"
    };
    saveStoredApplications([newApp, ...applications]);
    return newApp;
  },

  async trackApplication(rawApplicationId) {
    const lookupId = normalizeLookupId(rawApplicationId);
    const applications = getStoredApplications();
    const found = applications.find((app) => app.id.toUpperCase() === lookupId);
    return found || null;
  },

  async verifyCertificate(rawCertificateId) {
    const lookupId = normalizeLookupId(rawCertificateId);
    const certificates = getStoredCertificates();
    const found = certificates.find((cert) => cert.id.toUpperCase() === lookupId);
    return found || null;
  },

  async adminLogin(username, password) {
    const valid = username.trim() === "admin" && password === "admin";
    if (valid) {
      setAdminSession(true);
    }
    return valid;
  },

  adminLogout() {
    setAdminSession(false);
  },

  isAdminLoggedIn() {
    return getAdminSession();
  },

  async listApplications() {
    return getStoredApplications();
  },

  async issueApplication(applicationId) {
    const applications = getStoredApplications();
    const target = applications.find((app) => app.id === applicationId);
    if (!target || target.status !== "Pending") {
      return null;
    }

    const updatedApplications = applications.map((app) =>
      app.id === applicationId ? { ...app, status: "Approved" } : app
    );
    saveStoredApplications(updatedApplications);

    const certificates = getStoredCertificates();
    const newCert = {
      id: allocateCertificateId(),
      applicationId: target.id,
      name: target.name,
      phone: target.phone,
      city: target.city,
      state: target.state,
      issuedOn: getTodayISO(),
      status: "Valid"
    };
    saveStoredCertificates([newCert, ...certificates]);
    return newCert;
  },

  async rejectApplication(applicationId) {
    const applications = getStoredApplications();
    const target = applications.find((app) => app.id === applicationId);
    if (!target || target.status !== "Pending") {
      return false;
    }

    const updatedApplications = applications.map((app) =>
      app.id === applicationId ? { ...app, status: "Rejected" } : app
    );
    saveStoredApplications(updatedApplications);
    return true;
  },

  async listCertificates() {
    return getStoredCertificates();
  },

  async revokeCertificate(certificateId) {
    const certificates = getStoredCertificates();
    const target = certificates.find((cert) => cert.id === certificateId);
    if (!target || target.status === "Revoked") {
      return false;
    }

    const updatedCertificates = certificates.map((cert) =>
      cert.id === certificateId ? { ...cert, status: "Revoked" } : cert
    );
    saveStoredCertificates(updatedCertificates);
    return true;
  }
};
