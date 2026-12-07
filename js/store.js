import { INITIAL_APPLICATIONS, INITIAL_CERTIFICATES } from "./data.js";

const KEYS = {
  APPLICATIONS: "credvault_applications_v1",
  CERTIFICATES: "credvault_certificates_v1",
  NEXT_APP_SEQ: "credvault_next_app_seq_v1",
  NEXT_CERT_SEQ: "credvault_next_cert_seq_v1",
  ADMIN_AUTH: "credvault_admin_auth_v1"
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function initStore() {
  if (!localStorage.getItem(KEYS.APPLICATIONS)) {
    writeJson(KEYS.APPLICATIONS, INITIAL_APPLICATIONS);
  }
  if (!localStorage.getItem(KEYS.CERTIFICATES)) {
    writeJson(KEYS.CERTIFICATES, INITIAL_CERTIFICATES);
  }
  if (!localStorage.getItem(KEYS.NEXT_APP_SEQ)) {
    writeJson(KEYS.NEXT_APP_SEQ, 1);
  }
  if (!localStorage.getItem(KEYS.NEXT_CERT_SEQ)) {
    writeJson(KEYS.NEXT_CERT_SEQ, 104);
  }
}

export function getStoredApplications() {
  initStore();
  return readJson(KEYS.APPLICATIONS, INITIAL_APPLICATIONS);
}

export function saveStoredApplications(applications) {
  writeJson(KEYS.APPLICATIONS, applications);
}

export function getStoredCertificates() {
  initStore();
  return readJson(KEYS.CERTIFICATES, INITIAL_CERTIFICATES);
}

export function saveStoredCertificates(certificates) {
  writeJson(KEYS.CERTIFICATES, certificates);
}

export function allocateApplicationId() {
  initStore();
  const seq = Number(readJson(KEYS.NEXT_APP_SEQ, 1));
  const apps = getStoredApplications();
  let candidateSeq = seq;
  let id = `#APP-${String(candidateSeq).padStart(4, "0")}`;
  while (apps.some((app) => app.id === id)) {
    candidateSeq += 1;
    id = `#APP-${String(candidateSeq).padStart(4, "0")}`;
  }
  writeJson(KEYS.NEXT_APP_SEQ, candidateSeq + 1);
  return id;
}

export function allocateCertificateId() {
  initStore();
  const seq = Number(readJson(KEYS.NEXT_CERT_SEQ, 104));
  const certs = getStoredCertificates();
  let candidateSeq = seq;
  let id = `#CERT-${String(candidateSeq).padStart(4, "0")}`;
  while (certs.some((cert) => cert.id === id)) {
    candidateSeq += 1;
    id = `#CERT-${String(candidateSeq).padStart(4, "0")}`;
  }
  writeJson(KEYS.NEXT_CERT_SEQ, candidateSeq + 1);
  return id;
}

export function getAdminSession() {
  return localStorage.getItem(KEYS.ADMIN_AUTH) === "true";
}

export function setAdminSession(isAuthenticated) {
  if (isAuthenticated) {
    localStorage.setItem(KEYS.ADMIN_AUTH, "true");
  } else {
    localStorage.removeItem(KEYS.ADMIN_AUTH);
  }
}
