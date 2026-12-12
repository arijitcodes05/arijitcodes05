&#x20;\<div align="center">

\<a href="[https://arijitcodes05-portfolio.vercel.app/](https://arijitcodes05-portfolio.vercel.app/)">
&#x20; \<img src="assets/github-banner.png" width="100%" alt="Arijit Saha — Build. Innovate. Secure." />
\</a>

\<br />

\<a href="[https://arijitcodes05-portfolio.vercel.app/](https://arijitcodes05-portfolio.vercel.app/)">
&#x20; \<img src="[https://img.shields.io/badge/OPEN_PORTFOLIO-Explore_the_interactive_site-081522?style=for-the-badge&logo=vercel&logoColor=8BE9FD&labelColor=07111F](https://img.shields.io/badge/OPEN_PORTFOLIO-Explore_the_interactive_site-081522?style=for-the-badge\&logo=vercel\&logoColor=8BE9FD\&labelColor=07111F)" alt="Open Arijit's interactive portfolio" />
\</a>
\&nbsp;
\<a href="[https://github.com/arijitcodes05](https://github.com/arijitcodes05)">
&#x20; \<img src="[https://img.shields.io/badge/GITHUB-Explore_the_work-081522?style=for-the-badge&logo=github&logoColor=F4F7FA&labelColor=07111F](https://img.shields.io/badge/GITHUB-Explore_the_work-081522?style=for-the-badge\&logo=github\&logoColor=F4F7FA\&labelColor=07111F)" alt="Explore Arijit's GitHub work" />
\</a>
\&nbsp;
\<a href="[https://mail.google.com/mail/?view=cm&fs=1&to=arisaha1405%40gmail.com](https://mail.google.com/mail/?view=cm\&fs=1\&to=arisaha1405%40gmail.com)">
&#x20; \<img src="[https://img.shields.io/badge/EMAIL-Start_a_conversation-081522?style=for-the-badge&logo=gmail&logoColor=8BE9FD&labelColor=07111F](https://img.shields.io/badge/EMAIL-Start_a_conversation-081522?style=for-the-badge\&logo=gmail\&logoColor=8BE9FD\&labelColor=07111F)" alt="Email Arijit" />
\</a>

\<br />\<br />

\<a href="#profile">PROFILE\</a>  · 
\<a href="#systems">SYSTEMS\</a>  · 
\<a href="#toolkit">TOOLKIT\</a>  · 
\<a href="#research">RESEARCH\</a>  · 
\<a href="#contact">CONTACT\</a>

\</div>

\<br />

\<a id="profile">\</a>

## ARIJIT SAHA

**Pre-final-year B.Tech student · Computer Science & Engineering (Cyber Security)**

I build backend software and security-focused tools, with an interest in systems whose decisions can be inspected and explained. My project work spans API development, application security, data workflows, and full-stack implementation.

I care about clear system boundaries, evidence-backed behavior, useful tests, and honest documentation of what a prototype can—and cannot—claim.

\<div align="center">

\<img src="assets/readme/floating-stickers.svg" width="100%" alt="Glass-effect profile labels for backend engineering, application security, research, and internships" />

\</div>

---

\<a id="systems">\</a>

## SELECTED SYSTEMS

\<sub>FOUR PROJECTS · DISTINCT ENGINEERING QUESTIONS · DOCUMENTED SCOPE\</sub>

### 01   PAYSHIELD AI

\<sub>PAYMENT RISK INTELLIGENCE / FLAGSHIP CASE STUDY\</sub>

\<details open>
&#x20; \<summary>\<strong>Explore the architecture and engineering decisions\</strong>\</summary>

&#x20; \<br />

&#x20; \<a href="[https://github.com/arijitcodes05/Pay-sheild](https://github.com/arijitcodes05/Pay-sheild)">
&#x20;   \<img src="assets/readme/payshield.svg" width="100%" alt="PayShield AI transaction assessment architecture and data flow" />
&#x20; \</a>

**Problem**\<br />
A review of a test payment should show which observed signals affected its assessment. Missing context should remain unknown instead of silently becoming evidence.

**System design**\<br />
The application retrieves approved PayPal Sandbox orders, derives history from orders observed locally, pseudonymizes payer identifiers, applies deterministic backend rules, and stores assessments in SQLite. An optional bounded AI job explains the result but cannot alter its score. If that service fails, a labelled fallback explanation is saved.

**Implemented**\<br />
Inspectable rules and score bands · manual simulator · review dashboard · activity log · mocked provider tests.

**Stack**\<br />
`Python` `FastAPI` `SQLite` `React` `TypeScript` `PayPal Sandbox`

**Scope boundary**\<br />
An educational local prototype. Its score is not a fraud probability, and thresholds have not been calibrated against labelled data.

[**↗ Explore the PayShield AI repository**](https://github.com/arijitcodes05/Pay-sheild)

\</details>

\<br />

### 02   CODESENTINEL

\<sub>DEPENDENCY SECURITY / CONTEXTUAL PRIORITIZATION\</sub>

\<details>
&#x20; \<summary>\<strong>Explore the dependency review approach\</strong>\</summary>

&#x20; \<br />

&#x20; \<a href="[https://github.com/arijitcodes05/Code-sentinel](https://github.com/arijitcodes05/Code-sentinel)">
&#x20;   \<img src="assets/readme/codesentinel.svg" width="100%" alt="CodeSentinel dependency review and prioritization workflow" />
&#x20; \</a>

Parses Python requirement pins, queries OSV advisory data, and combines advisory severity with supplied context such as production use, exposure, runtime, and dependency role. Deterministic rules set review priority; optional AI text explains the result.

**Stack**  `Python` `FastAPI` `OSV API` `HTML` `CSS` `JavaScript`

**Scope boundary**  A review-ordering heuristic for Python and PyPI dependencies—not exploitability probability or a full software-composition platform.

[**↗ Explore the CodeSentinel repository**](https://github.com/arijitcodes05/Code-sentinel)

\</details>

\<br />

### 03   URL FORENSICS

\<sub>APPLICATION SECURITY / TRANSPARENT URL ANALYSIS\</sub>

\<details>
&#x20; \<summary>\<strong>Explore the analysis flow\</strong>\</summary>

&#x20; \<br />

&#x20; \<a href="[https://github.com/arijitcodes05/Phising_link_analyzer](https://github.com/arijitcodes05/Phising_link_analyzer)">
&#x20;   \<img src="assets/readme/url-forensics.svg" width="100%" alt="URL Forensics analysis flow" />
&#x20; \</a>

Examines URL and page signals—including redirects, suspicious forms, hidden iframes, and obfuscated scripts—and presents heuristic findings. Available as a browser tool and Python CLI.

**Stack**  `Python` `HTML` `CSS` `JavaScript`

**Scope boundary**  Fixed heuristics can miss new patterns or flag legitimate sites. A low score is not a safety guarantee.

[**↗ Explore the URL Forensics repository**](https://github.com/arijitcodes05/Phising_link_analyzer)

\</details>

\<br />

### 04   RELIEFDAO

\<sub>WORKFLOW ENGINEERING / ROLE-BASED DJANGO APPLICATION\</sub>

\<details>
&#x20; \<summary>\<strong>Explore the workflow\</strong>\</summary>

&#x20; \<br />

&#x20; \<a href="[https://github.com/arijitcodes05/Relief_Dao](https://github.com/arijitcodes05/Relief_Dao)">
&#x20;   \<img src="assets/readme/reliefdao.svg" width="100%" alt="ReliefDAO project approval and supporting-proof workflow" />
&#x20; \</a>

A Django demonstration for NGO project approval, donation records, supporting-proof review, and community voting, with role-specific screens and local SQLite or MySQL setup paths.

**Stack**  `Python` `Django` `SQLite` `MySQL`

**Scope boundary**  A workflow demonstration; it does not provide live payment processing or blockchain, IPFS, or AI-verification integrations.

[**↗ Explore the ReliefDAO repository**](https://github.com/arijitcodes05/Relief_Dao)

\</details>

---

\<a id="toolkit">\</a>

## ENGINEERING TOOLKIT

\<div align="center">

\<img src="assets/readme/stack.svg" width="100%" alt="Technology areas represented in Arijit's public project work" />

\</div>

| DOMAIN                      | TECHNOLOGIES USED IN PROJECTS                      |
| :-------------------------- | :------------------------------------------------- |
| **Programming**             | Python · JavaScript · TypeScript                   |
| **Web applications**        | FastAPI · Django · React · HTML · CSS              |
| **Data**                    | SQLite · MySQL                                     |
| **Security & integrations** | OSV API · URL analysis heuristics · PayPal Sandbox |
| **Engineering practice**    | Git · GitHub · Python `unittest`                   |

\<sub>Technologies listed are drawn from project work; this is not a proficiency ranking.\</sub>

### REPOSITORY DIRECTORY

| REPOSITORY                                                                                             | ENGINEERING FOCUS                               |
| :----------------------------------------------------------------------------------------------------- | :---------------------------------------------- |
| [PayShield AI ↗](https://github.com/arijitcodes05/Pay-sheild)                                          | Inspectable assessment of test payment orders   |
| [CodeSentinel ↗](https://github.com/arijitcodes05/Code-sentinel)                                       | Context-aware dependency finding prioritization |
| [URL Forensics ↗](https://github.com/arijitcodes05/Phising_link_analyzer)                              | Explainable URL and page heuristics             |
| [ReliefDAO ↗](https://github.com/arijitcodes05/Relief_Dao)                                             | Role-based relief workflow demonstration        |
| [Library Management System ↗](https://github.com/arijitcodes05/Library_managing_system)                | Django catalog, member, and loan workflows      |
| [Unit Converter ↗](https://github.com/arijitcodes05/Unit-converter)                                    | Python CLI and Tkinter converter                |
| [JSON To-Do List ↗](https://github.com/arijitcodes05/JSON-To-Do-List)                                  | CLI tasks with JSON persistence                 |
| [Word Report ↗](https://github.com/arijitcodes05/Word-Report)                                          | Text-file word, line, and frequency report      |
| [Library Loan Helpers Tests ↗](https://github.com/arijitcodes05/Testing-practice-library-loan-helpers) | Unit tests for loan rules and edge cases        |
| [My Portfolio ↗](https://github.com/arijitcodes05/My_Portfolio)                                        | Earlier HTML and CSS portfolio                  |
| [Profile repository ↗](https://github.com/arijitcodes05/arijitcodes05)                                 | Profile README and visual assets                |

\<a id="research">\</a>

## RESEARCH & ACADEMICS

### Intelligent Control of WSN-based Monitoring Systems using Neuro-Fuzzy Models

**Co-author · STEPCon 2025 proceedings · pages 52–57**

Research on neuro-fuzzy models for intelligent control in wireless-sensor-network monitoring systems.

[**↗ Read the paper via DOI**](https://doi.org/10.1109/STEPCon66008.2025.11473443)\<br />
[↗ GNIT research directory](https://gnit.ac.in/wp-content/uploads/2026/06/final-research-directory-2024-2026.pdf)

**Academic program**\<br />
B.Tech · Computer Science & Engineering (Cyber Security) · Pre-final year

---

## ENGINEERING METHOD

```text
DEFINE THE PROBLEM
        ↓
MAP THE SYSTEM AND TRUST BOUNDARIES
        ↓
DESIGN A REVIEWABLE APPROACH
        ↓
IMPLEMENT THE IMPORTANT PATHS
        ↓
TEST, DEBUG, AND CHECK FAILURE CASES
        ↓
DOCUMENT EVIDENCE, DECISIONS, AND LIMITS
        ↓
ITERATE
```

I aim to make a system’s important behavior understandable: what information it uses, where decisions are made, what happens when a dependency fails, and which claims its implementation can support.

## DEVELOPMENT JOURNEY

My repositories range from focused programming exercises and application workflows to backend systems and security-oriented analysis. Through that work, I have been extending my practice in API design, data handling, testing, integration, and technical documentation.

I am looking to deepen that foundation through internship experience, research, and collaborative engineering—especially in backend development and application security.

### GITHUB ACTIVITY

\<div align="center">

\<img src="assets/readme/activity.svg" width="100%" alt="Snapshot of public repository commit activity by month" />

\</div>

\<sub>A dated snapshot of public repository history—not a measure of effort, code quality, or proficiency.\</sub>

[**↗ View the GitHub profile and contribution history**](https://github.com/arijitcodes05)

---

\<a id="contact">\</a>

## CONTACT

Open to **software engineering and application-security internships**, research discussions, and project collaboration.

\<div align="center">

\<a href="[https://arijitcodes05-portfolio.vercel.app/](https://arijitcodes05-portfolio.vercel.app/)">
&#x20; \<img src="assets/readme/portfolio-cta.svg" width="100%" alt="Visit Arijit's interactive portfolio website" />
\</a>

\<br />\<br />

\<a href="[https://mail.google.com/mail/?view=cm&fs=1&to=arisaha1405%40gmail.com](https://mail.google.com/mail/?view=cm\&fs=1\&to=arisaha1405%40gmail.com)">   \<img src="[https://img.shields.io/badge/EMAIL-arisaha1405%40gmail.com-071827?style=for-the-badge&logo=gmail&logoColor=8BE9FD&labelColor=07111F](https://img.shields.io/badge/EMAIL-arisaha1405%40gmail.com-071827?style=for-the-badge\&logo=gmail\&logoColor=8BE9FD\&labelColor=07111F)" alt="Email Arijit at arisaha1405\@gmail.com" /> \</a> \&nbsp; \<a href="[https://www.linkedin.com/in/arijit-saha-741b70329](https://www.linkedin.com/in/arijit-saha-741b70329)">   \<img src="[https://img.shields.io/badge/LINKEDIN-Connect-071827?style=for-the-badge&logo=linkedin&logoColor=8BE9FD&labelColor=07111F](https://img.shields.io/badge/LINKEDIN-Connect-071827?style=for-the-badge\&logo=linkedin\&logoColor=8BE9FD\&labelColor=07111F)" alt="Connect with Arijit on LinkedIn" /> \</a> \&nbsp; \<a href="[https://github.com/arijitcodes05](https://github.com/arijitcodes05)">   \<img src="[https://img.shields.io/badge/GITHUB-Explore_projects-071827?style=for-the-badge&logo=github&logoColor=8BE9FD&labelColor=07111F](https://img.shields.io/badge/GITHUB-Explore_projects-071827?style=for-the-badge\&logo=github\&logoColor=8BE9FD\&labelColor=07111F)" alt="Explore Arijit's GitHub projects" /> \</a>

\<br />\<br />

\<sub>BUILD  ·  INNOVATE  ·  SECURE\</sub>

\</div>
