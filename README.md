# CredVault — Certificate Issuing & Verification Platform

Frontend prototype for **CredVault**, built for the **ELEVATE SDE Internship (Task 2)** using modular vanilla HTML5, CSS3, and ES6 JavaScript.

Citizens can submit certificate requests, track application statuses, and publicly verify issued certificates, while administrators can authenticate and manage applications and certificates using client-side dummy data persisted in `localStorage`.

---

## Pages Implemented

| Page | Route | Description |
| :--- | :--- | :--- |
| **Home Page** | `/` | Displays the **CredVault** title, tagline, and navigation buttons for Request Certificate, Track Application, and Verify Certificate. |
| **Request Certificate** | `/request` | Certificate request form (`Name`, `Phone`, `Gender`, `City`, and 50 US `State` options) with empty-field validation and `#APP-XXXX` confirmation. |
| **Track Application** | `/track` | Look up application status (`Pending`, `Approved`, `Rejected`) by Application ID, displaying Name, Status, Submission Date, or an error when not found. |
| **Verify Certificate** | `/verify` | Publicly verify certificates by Certificate ID, displaying Name, Phone, Issued On date, and Status (`Valid`, `Revoked`, or `Not Found`). |
| **Admin Login** | `/admin/login` | Admin sign-in form with empty-field validation and mock credential check (`admin` / `admin`). |
| **Admin Applications** | `/admin/applications` | Applications management table (`Application ID`, `Name`, `Phone`, `Gender`, `City`, `State`, `Status`, `Action`) with `Issue` and `Reject` actions. |
| **Admin Certificates** | `/admin/certificates` | Issued certificates table (`Certificate ID`, `Name`, `Phone`, `City`, `State`, `Issued On`, `Status`, `Action`) with `Revoke` action. |

---

## Demo Data & Credentials

- **Admin Login:** Username `admin`, Password `admin`
- **Sample Application IDs:**
  - `#APP-0101` — `Pending`
  - `#APP-0102` — `Approved`
  - `#APP-0103` — `Rejected`
  - `#APP-0104` — `Pending`
  - `#APP-0105` — `Approved`
- **Sample Certificate IDs:**
  - `#CERT-0101` — `Valid`
  - `#CERT-0102` — `Valid`
  - `#CERT-0103` — `Revoked`
- **End-to-End Persistence:** Submitting a new request on `/request` generates `#APP-0001` (and increments thereafter), immediately trackable on `/track` and manageable on `/admin/applications`. Approving an application issues a new certificate visible on `/admin/certificates` and verifiable on `/verify`.

---

## Project Structure

```text
ELEVATE-SDE-Task-2/
├── index.html
├── 404.html
├── request/index.html
├── track/index.html
├── verify/index.html
├── admin/
│   ├── login/index.html
│   ├── applications/index.html
│   └── certificates/index.html
├── css/
│   └── styles.css
├── js/
│   ├── api.js              # Backend-ready service layer (swap for fetch() in Task 3)
│   ├── app.js              # Route registration and app bootstrap
│   ├── data.js             # US states list and initial dummy seed records
│   ├── layout.js           # Shared navbar, admin toolbar, and footer
│   ├── router.js           # History API SPA router
│   ├── store.js            # localStorage state persistence
│   ├── utils.js            # Escaping, ID normalization, status badges
│   └── pages/
│       ├── home.js
│       ├── request.js
│       ├── track.js
│       ├── verify.js
│       ├── adminLogin.js
│       ├── adminApplications.js
│       └── adminCertificates.js
└── screenshots/
    ├── 01-home.png
    ├── 02-request.png
    ├── 03-track.png
    ├── 04-verify.png
    ├── 05-admin-login.png
    ├── 06-admin-applications.png
    └── 07-admin-certificates.png
```

---

## Running Locally

Serve the repository root with any static HTTP server (no build step or Node.js required):

```bash
python3 -m http.server 8095
```

Then open [http://localhost:8095](http://localhost:8095) in your browser. Every route also has a dedicated static entrypoint so direct page refreshes work cleanly.

---

## Screenshots

### 1. Home Page (`/`)
![Home Page](screenshots/01-home.png)

### 2. Request Certificate Page (`/request`)
![Request Certificate Page](screenshots/02-request.png)

### 3. Track Application Page (`/track`)
![Track Application Page](screenshots/03-track.png)

### 4. Verify Certificate Page (`/verify`)
![Verify Certificate Page](screenshots/04-verify.png)

### 5. Admin Login Page (`/admin/login`)
![Admin Login Page](screenshots/05-admin-login.png)

### 6. Admin Applications Page (`/admin/applications`)
![Admin Applications Page](screenshots/06-admin-applications.png)

### 7. Admin Certificates Page (`/admin/certificates`)
![Admin Certificates Page](screenshots/07-admin-certificates.png)
