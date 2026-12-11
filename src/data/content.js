// All site copy lives here, so updating the portfolio means editing one file.

export const profile = {
  name: "Muthu Krishnan",
  fullName: "Muthu Krishnan R",
  role: "QA Engineer",
  company: "Talview",
  companyUrl: "https://talview.com",
  location: "Bangalore, India",
  hometown: "Dindigul, Tamil Nadu",
  tagline:
    "I test beyond the happy path: validating workflows, investigating API behavior, and turning unexpected results into actionable insights.",
  email: "mkmuthu245@gmail.com",
  resumeUrl: "/Muthu-Krishnan-Resume.pdf",
  githubUser: "Muthukrishnan-R",
  socials: {
    github: "https://github.com/Muthukrishnan-R",
    linkedin: "https://www.linkedin.com/in/muthu-krishnan-6135ab322/",
    instagram: "https://www.instagram.com/the_trackchanger",
  },
};

export const stats = [
  { value: "300+", label: "test cases executed weekly" },
  { value: "25–27", label: "defects reported weekly" },
  { value: "4", label: "product domains covered" },
];

export const coreSkills = [
  "Manual Testing",
  "API Testing",
  "GraphQL / Hasura",
  "End-to-End Testing",
  "Regression Testing",
  "Defect Management",
];

// The "test run" shown in the home page hero.
export const heroChecks = [
  "validates payment flows, invoices and coupons",
  "catches GraphQL errors behind HTTP 200",
  "converts UTC slots to local time correctly",
  "enforces role-based permissions",
  "keeps the candidate journey intact on regression",
];

export const roleSummary =
  "I validate web-based assessment, scheduling and payment workflows. I read product requirements, design and run test scenarios, investigate API behavior, report defects, and verify fixes through development and release.";

export const introParagraphs = [
  "I'm a Quality Assurance Engineer focused on reliable, consistent software. I test web applications, validate APIs, and dig into unexpected system behavior until I understand why it happens.",
  "At Talview I work across the Payment, Assessment and Scheduling domains, on workflows that combine many components, configurations, APIs and user interactions.",
  "Most of my day goes past the happy path: analysing requirements, finding edge cases, writing structured test cases, running functional and regression passes, and checking GraphQL queries and mutations against what the product should do.",
  "I'm growing my skills in API testing, backend systems and test automation with Playwright and Selenium, to widen coverage and cut repetitive effort.",
];

export const domains = [
  {
    id: "payments",
    title: "Payment Services",
    desc: "Payment flows, transaction behavior, gateway integrations, invoices, taxes, coupons, and mismatches between what the UI shows and what the backend returns.",
    highlights: [
      "Transaction state and receipt verification",
      "Third-party payment gateway integration checks",
      "Tax, coupon and invoice calculations",
    ],
    tags: ["Payment testing", "API validation", "Integration testing"],
  },
  {
    id: "assessment",
    title: "Assessment & Proctoring",
    desc: "Assessment configuration, candidate journeys, question behavior, completion, proctoring workflows and result-related functionality.",
    highlights: [
      "Candidate test delivery and question rendering",
      "Proctoring events, permissions and alerts",
      "Submission states and scoring triggers",
    ],
    tags: ["Functional testing", "E2E testing", "Regression"],
  },
  {
    id: "scheduling",
    title: "Scheduling",
    desc: "Slot availability, booking and rescheduling, date and time handling, timezone conversion, capacity, and generated recurring occurrences.",
    highlights: [
      "Multi-timezone conversion (UTC to local)",
      "Double-booking prevention and capacity limits",
      "Recurring schedule occurrence checks",
    ],
    tags: ["Workflow testing", "Date/time validation", "API testing"],
  },
  {
    id: "api",
    title: "Backend & GraphQL APIs",
    desc: "GraphQL operations through Hasura: request arguments, schema rules, authorization behavior, and unexpected response payloads.",
    highlights: [
      "Schema contract verification and mutation tests",
      "Role-based headers and permission testing",
      "Negative cases for missing or invalid arguments",
    ],
    tags: ["GraphQL", "Hasura", "Negative testing"],
  },
];

export const philosophy = [
  "My approach to QA rests on ownership, structured investigation and clear communication. I prioritise testing by release needs and defect severity, and work with developers and product managers to pin down expected behavior. When I find an issue, I give the team enough to reproduce it, understand its impact and verify the fix.",
  "QA adds the most value when it is part of the whole development lifecycle, not only the final check before release.",
];

export const about = {
  education:
    "B.Sc. Computer Science, Sathyabama Institute of Science and Technology, Chennai",
  certifications: [
    "Python (HackerRank)",
    "Data Science & NLP (Infosys Springboard)",
  ],
  hobbies: "gaming, behind a camera, or travelling",
  quote: "Testing beyond the happy path to build software people can trust.",
};

export const responsibilities = [
  {
    title: "Functional and manual testing",
    desc: "I validate functionality against requirements and expected business behavior, covering positive, negative, boundary and regression scenarios.",
    scope:
      "Form validation, candidate journeys, configuration behavior, navigation, browser and device behavior, workflow transitions.",
  },
  {
    title: "End-to-end workflow validation",
    desc: "I test complete workflows across recruiters, candidates, assessments, scheduling, proctoring and payments, checking how data and state move between steps and services.",
    scope:
      "Candidate enrollment, assessment completion, slot booking, payment processing, interview workflows.",
  },
  {
    title: "API and GraphQL testing",
    desc: "I work with GraphQL queries and mutations through Hasura, validating request structure, arguments, input types, response fields and backend behavior.",
    scope:
      "Schema mismatches, missing arguments, invalid input types, wrong headers, permission failures, HTTP 200 responses that carry GraphQL errors.",
  },
  {
    title: "Authentication and permissions",
    desc: "I check how requests behave with missing or invalid credentials and insufficient permissions.",
    scope:
      "Access control, role-dependent behavior, request headers, expected error handling.",
  },
  {
    title: "Defect investigation and reporting",
    desc: "I write reproducible defects with clear titles, preconditions, steps, expected and actual results, and evidence, then work with developers to verify fixes.",
    scope: "Linear for issue tracking; Tuskr and TestRail for test management.",
  },
  {
    title: "Regression and release validation",
    desc: "I verify fixes and related functionality before releases, run regression scenarios, and communicate findings to the right teams.",
    scope:
      "Change impact analysis, integration stability, defect verification, release readiness sign-off.",
  },
];

export const workflow = [
  {
    title: "Understand the requirement",
    desc: "Review user stories, acceptance criteria, business rules and dependencies.",
  },
  {
    title: "Prepare data and configuration",
    desc: "Set up tenants, roles, workflows, assessments, payment scenarios or scheduling data.",
  },
  {
    title: "Run UI and API tests",
    desc: "Exercise expected and unexpected scenarios in the app and in Postman, Bruno or DevTools.",
  },
  {
    title: "Inspect and correlate",
    desc: "Compare inputs, payloads, generated IDs, state changes and timestamps with expected behavior.",
  },
  {
    title: "Document and verify",
    desc: "Record evidence, report defects in Linear, retest fixes and run the relevant regression suites.",
  },
];

export const dataTechniques = [
  {
    title: "Test data preparation",
    desc: "Create or configure the data a workflow needs.",
  },
  {
    title: "Request validation",
    desc: "Check arguments, variables, input types and headers.",
  },
  {
    title: "Response analysis",
    desc: "Read returned data and errors, not just the status code.",
  },
  {
    title: "Data consistency",
    desc: "Compare what the UI shows with the API response and expected state.",
  },
  {
    title: "Date and timezone checks",
    desc: "Slot times, date boundaries, booking windows, UTC and local conversion.",
  },
  {
    title: "Negative data",
    desc: "Missing, invalid, unsupported or boundary inputs to test resilience.",
  },
  {
    title: "Traceability",
    desc: "Record IDs and link test cases to defects and user stories.",
  },
];

export const skillGroups = [
  {
    title: "QA & testing",
    skills: [
      "Manual testing",
      "Functional testing",
      "Regression testing",
      "Smoke testing",
      "Negative testing",
      "End-to-end testing",
    ],
  },
  {
    title: "API & backend",
    skills: [
      "GraphQL",
      "Hasura",
      "REST APIs",
      "Request/response validation",
      "Schema & error handling",
      "Auth & permission checks",
    ],
  },
  {
    title: "Automation (learning)",
    skills: ["Playwright", "Selenium", "Puppeteer", "Page Object Model"],
  },
  {
    title: "Languages",
    skills: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    title: "Other exposure",
    skills: ["Node.js", "Git & GitHub", "Linux", "AWS", "Docker"],
  },
];

export const tools = [
  {
    group: "API clients & inspection",
    items: [
      { name: "Postman", use: "Collections, header and body validation" },
      { name: "Bruno", use: "Offline, Git-friendly API client" },
      { name: "Chrome DevTools", use: "Network inspection, payloads, status codes" },
    ],
  },
  {
    group: "Test management",
    items: [
      { name: "TestRail", use: "Test case authoring, runs and traceability" },
      { name: "Tuskr", use: "Suite structure and sprint test planning" },
    ],
  },
  {
    group: "Defect tracking",
    items: [{ name: "Linear", use: "Defect documentation, priority and triage" }],
  },
];

export const engineeringProjects = [
  {
    title: "Web test automation with Playwright",
    desc: "End-to-end regression suites in JavaScript and Playwright, built to widen coverage, validate user journeys and shorten manual regression cycles.",
    highlights: [
      "Page Object Model design",
      "API and UI assertions combined",
      "Cross-browser and headless runs",
    ],
    tags: ["Playwright", "JavaScript", "E2E"],
    link: "https://github.com/Muthukrishnan-R",
    linkLabel: "GitHub profile",
  },
  {
    title: "LitterVision: AI litter detection",
    desc: "Detects litter, licence plates and faces in real time with YOLOv5 and PaddleOCR, with a React dashboard and violation records stored in SQLite.",
    highlights: [
      "Real-time object detection",
      "Licence plate OCR pipeline",
      "Full-stack React dashboard",
    ],
    tags: ["Python", "YOLOv5", "Computer vision", "React"],
    link: "https://github.com/Muthukrishnan-R/AI-Litter-Detection-System",
    linkLabel: "Source code",
  },
];

export const caseStudy = {
  title: "Investigating GraphQL errors behind HTTP 200 responses",
  meta: "API testing · GraphQL / Hasura · Negative testing",
  problem:
    "A GraphQL request can return HTTP 200 OK while the response body holds a fatal error. A test that only checks the status code passes when it should fail, and the backend failure stays hidden from both manual and automated suites.",
  steps: [
    {
      title: "Run a baseline request",
      desc: "Send the query or mutation with a valid payload and valid auth headers.",
    },
    {
      title: "Inspect status and payload together",
      desc: "Read the HTTP status and both the GraphQL data and errors fields.",
    },
    {
      title: "Vary one input at a time",
      desc: "Required arguments, missing variables, wrong types, permission headers.",
    },
    {
      title: "Compare against the schema",
      desc: "Check the response against the Hasura schema and the business rules.",
    },
    {
      title: "Document the discrepancy",
      desc: "Log a reproducible defect with headers, variables and error extensions.",
    },
  ],
  demonstrates: [
    "Negative testing",
    "Schema validation",
    "Response analysis",
    "Defect investigation",
  ],
  takeaway:
    "A successful HTTP status does not mean a successful GraphQL operation. QA has to read the errors array, the data shape, and the business contract above the transport layer.",
  samples: {
    response: `HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{
  "errors": [
    {
      "message": "expecting a value for non-nullable variable: \\"assessment_id\\"",
      "path": "$",
      "extensions": {
        "code": "validation-failed"
      }
    }
  ],
  "data": null
}`,
    request: `mutation SubmitCandidateAssessment(
  $candidate_id: uuid!
  $assessment_id: uuid!
  $answers: jsonb
) {
  submit_assessment(
    candidate_id: $candidate_id
    assessment_id: $assessment_id
    answers: $answers
  ) {
    status
    submission_id
  }
}

# Variables
{
  "candidate_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "assessment_id": null,   # deliberately null
  "answers": {}
}`,
    schema: `type Mutation {
  submit_assessment(
    candidate_id: uuid!
    assessment_id: uuid!
    answers: jsonb
  ): AssessmentSubmissionOutput
}

type AssessmentSubmissionOutput {
  status: String!
  submission_id: uuid!
}`,
  },
};
