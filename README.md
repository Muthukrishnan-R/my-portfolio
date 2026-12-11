<div align="center">

# Muthu Krishnan | QA Engineer Portfolio

### *I test beyond the happy path — validating workflows, investigating API behavior, and turning unexpected results into actionable insights.*

<p align="center">
  <a href="https://muthukrishnan-portfolio.vercel.app/">
    <img src="https://img.shields.io/badge/🌐_Live_Portfolio-muthukrishnan--portfolio.vercel.app-c770f0?style=for-the-badge&labelColor=1a102a" alt="Live Demo" />
  </a>
</p>

[![Role](https://img.shields.io/badge/Role-QA_Engineer-c770f0?style=for-the-badge&logo=checkmarx&logoColor=white&labelColor=1a102a)](https://muthukrishnan-portfolio.vercel.app/)
[![Company](https://img.shields.io/badge/At-Talview-7928ca?style=for-the-badge&logo=trello&logoColor=white&labelColor=1a102a)](https://talview.com)
[![Testing](https://img.shields.io/badge/Testing-Manual_%7C_API_%7C_E2E-9d4edd?style=for-the-badge&logo=testinglibrary&logoColor=white&labelColor=1a102a)](https://muthukrishnan-portfolio.vercel.app/about)
[![APIs](https://img.shields.io/badge/Backend-GraphQL_%2F_Hasura-e10098?style=for-the-badge&logo=graphql&logoColor=white&labelColor=1a102a)](https://muthukrishnan-portfolio.vercel.app/project)
[![Automation](https://img.shields.io/badge/Exploring-Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white&labelColor=1a102a)](https://muthukrishnan-portfolio.vercel.app/project)
[![Built with](https://img.shields.io/badge/Built_with-React_19_%2B_Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=1a102a)](https://vite.dev/)
[![Deployed on](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white&labelColor=1a102a)](https://muthukrishnan-portfolio.vercel.app/)

<br/>

<img src="./Images/readme-img1.png" alt="Portfolio Preview" width="850" style="border-radius: 12px; border: 2px solid #c770f0;" />

</div>

---

## 📑 Table of Contents

- [About The Portfolio](#-about-the-portfolio)
- [Professional Profile](#-professional-profile)
- [Featured Case Study: GraphQL Errors Behind HTTP 200](#-featured-case-study)
- [Core Product Domains](#-core-product-domains)
- [QA Methodology & Data Workflow](#-qa-methodology--data-workflow)
- [Technical Skills & Toolstack](#-technical-skills--toolstack)
- [Project Architecture](#-project-architecture)
- [Getting Started Locally](#-getting-started-locally)
- [Connecting & Socials](#-connect--socials)

---

## 🔍 About The Portfolio

This repository hosts the source code for my personal portfolio website, built with **React 19** and **Vite**, styled with hand-written responsive **CSS** in a dark theme with a purple accent. All site copy lives in one file (`src/data/content.js`), and the app ships with its own test suite (Vitest + Testing Library).

The portfolio highlights my transition and growth from computer science graduate to a **Quality Assurance Engineer** at **Talview**, demonstrating hands-on expertise in:
- Validating complex web application flows across candidates, interviewers, and recruiters.
- Performing in-depth GraphQL / Hasura query and mutation testing.
- Uncovering edge cases where HTTP 200 OK masks critical backend exceptions.
- Executing 300+ test cases weekly and filing high-impact defect reports in Linear.

---

## 💼 Professional Profile

```yaml
Name: Muthu Krishnan R
Current Role: QA Engineer
Company: Talview
Domains: Payment, Assessment, Proctoring, Interview & Scheduling
Education: B.Sc. Computer Science · Sathyabama University (GPA: 7.12 / 10.0)
Location: Bangalore, India
```

### Day-to-Day Responsibilities:
- **Functional & Manual Testing:** Requirements validation, positive/negative boundary testing, and workflow state transitions.
- **API & GraphQL Testing:** Validating Hasura schemas, variables, role-based authorization headers, and response integrity.
- **End-to-End Workflow Validation:** Cross-service testing across candidate enrollment, scheduling, proctoring, and payment gateways.
- **Defect Investigation & Reporting:** Detailed reproducible bug logs with preconditions, steps, expected vs. actual results, and payload traces using **Linear**.
- **Regression & Release Validation:** Change impact analysis, build verification, and release sign-offs.

---

## 🧪 Featured Case Study

### *Investigating GraphQL Errors Behind HTTP 200 Responses*
> **Domain:** API Testing · GraphQL / Hasura · Negative Testing

#### The Problem
In standard REST, HTTP status codes communicate failure (`4xx`, `5xx`). In GraphQL, requests frequently return **`HTTP 200 OK`** even when execution fails or returns schema validation errors. Relying solely on status codes causes test automation and manual checks to pass false positives.

```http
HTTP/1.1 200 OK  <-- Deceptive Transport Status
Content-Type: application/json

{
  "errors": [
    {
      "message": "variable 'candidate_id' not found in type: 'String!'",
      "extensions": { "code": "validation-failed" }
    }
  ],
  "data": null
}
```

#### Investigation Approach
1. **Execute Baseline Request:** Run queries/mutations with valid inputs to confirm expected response shape.
2. **Inspect Status & Payload Simultaneously:** Validate both the HTTP status and the `data`/`errors` arrays.
3. **Isolate Inputs:** Incrementally test missing required arguments, null values, and invalid UUIDs.
4. **Verify Schema Contract:** Contrast responses against Hasura schema definitions and permissions.
5. **Document Contract Discrepancy:** File structured defects with full payloads and reproduction steps.

---

## 🏛️ Core Product Domains

| Domain | Focus Areas | Key Testing Activities |
| :--- | :--- | :--- |
| 💳 **Payment Services** | Transactions, Invoices, Taxes, Coupons | Validating payment gateway integrations, webhook listeners, checkout flows, and UI vs. backend calculation parity. |
| 📝 **Assessment & Proctoring** | Candidate Journeys, Timer, Question Sets | Verifying question delivery, proctoring permissions, candidate video streams, cheating flags, and submission triggers. |
| 📅 **Scheduling Engine** | Multi-Timezone, Booking, Rescheduling | Validating slot availability, recurring interview occurrences, UTC-to-local timezone conversions, and double-booking locks. |
| 🔌 **Backend & Hasura APIs** | GraphQL Queries, Mutations, Subscriptions | Schema contract testing, role-based access control (RBAC), missing headers, and negative test scenarios. |

---

## 🔄 QA Methodology & Data Workflow

```mermaid
flowchart LR
    A["1. Understand<br/>Requirement"] --> B["2. Prepare Data<br/>& Config"]
    B --> C["3. Execute UI<br/>& API Tests"]
    C --> D["4. Correlate<br/>& Inspect"]
    D --> E["5. Document<br/>& Retest"]
```

- **Test Data Preparation:** Configuring tenants, users, roles, and test transactions.
- **Response Analysis:** Deep inspection of nested payload objects and error extensions.
- **Data Consistency:** Validating that UI state strictly matches the backend data store.
- **Timezone Validation:** Testing date boundaries across UTC and international local times.
- **Traceability:** Mapping test cases, defects in Linear, and user acceptance criteria.

---

## 🛠️ Technical Skills & Toolstack

### Technical Skills
- **Testing:** Manual Testing, Functional Testing, Regression, Smoke, Sanity, Negative Testing, E2E Testing, Release Validation
- **APIs & Backend:** GraphQL, Hasura Engine, REST APIs, JSON Schema, Request/Response Payloads
- **Programming Languages:** Python, Java, JavaScript, SQL, HTML5, CSS3
- **Automation (In Progress):** Playwright, Puppeteer, Selenium, Page Object Model (POM)

### Tools & Platforms
| Category | Tools |
| :--- | :--- |
| **API Clients** | Postman, Bruno, Chrome DevTools |
| **Issue Tracking** | Linear |
| **Test Management** | TestRail, Tuskr |
| **Version Control & DevOps** | Git, GitHub, Docker, Linux, AWS |
| **Editor** | VS Code, Windows Terminal |

---

## 📂 Project Architecture

```plaintext
my-portfolio/
├── public/
│   ├── Muthu-Krishnan-Resume.pdf   # Resume served at /Muthu-Krishnan-Resume.pdf
│   └── favicon.png
├── src/
│   ├── assets/                     # Logo
│   ├── components/                 # Navbar, Footer, TestRun hero, CaseStudy tabs, GitHub calendar
│   ├── data/content.js             # ALL site text: edit this file to update the portfolio
│   ├── pages/                      # Home, About, Projects (/project), Resume, NotFound
│   ├── styles/global.css           # Design tokens and all styles
│   ├── test/setup.jsx              # Test environment setup
│   ├── App.jsx                     # Routes and per-page titles
│   ├── App.test.jsx                # Route, navigation, tab and link tests
│   └── main.jsx                    # Entry point
├── index.html                      # SEO metadata & OpenGraph tags
├── vite.config.js                  # Build + test config
├── vercel.json                     # Vercel build settings and SPA rewrites
└── package.json
```

---

## 💻 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) 20.19 or newer
- [Git](https://git-scm.com/)

### Install & run

```bash
git clone https://github.com/Muthukrishnan-R/my-portfolio.git
cd my-portfolio
npm install
npm run dev        # http://localhost:5173
```

### Other scripts

| Command | What it does |
| :--- | :--- |
| `npm test` | Runs the test suite once |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |

### Updating content
Change text, skills, projects or stats in `src/data/content.js`. To replace the resume, overwrite `public/Muthu-Krishnan-Resume.pdf` with a file of the same name.

---

## 📬 Connect & Socials

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Muthu_Krishnan-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/muthu-krishnan-6135ab322/)
[![GitHub](https://img.shields.io/badge/GitHub-Muthukrishnan--R-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Muthukrishnan-R)
[![Email](https://img.shields.io/badge/Email-mkmuthu245%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mkmuthu245@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Website-c770f0?style=for-the-badge&logo=google-chrome&logoColor=white)](https://muthukrishnan-portfolio.vercel.app/)

<br/>

*Designed & Maintained by **Muthu Krishnan R** · © 2026*

