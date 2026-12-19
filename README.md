# 🚀 RoRo Placement Platform — Full-Stack DSA Learning, Coding Assessment & Placement Prep

A production-ready, full-stack **DSA Learning, Coding Assessment & Placement Preparation Platform** featuring **140 curated coding interview questions** across **11 DSA categories**, **15 must-know placement theory topics**, an **Interactive Algorithm Visualizer**, **Java / C++ / Python / JavaScript** multi-language execution inside an **isolated code execution sandbox**, **Spring Boot 3 + PostgreSQL + Redis** backend, and **Role-Based Portals (Student, Mentor, Admin)**.

---

## 🏗️ Architecture Overview

- **Frontend (`index.html`, `patterns.html`, `prepare.html`, `dashboard.html`, `mentor.html`, `admin.html`)**:
  - Glassmorphism dark/light UI with 140 problems, 20 DSA patterns, study guide, video walkthroughs, live algorithm visualizer, and multi-language code editor (`JavaScript`, `Python 3`, `Java 21`, `C++ 17`).
  - Cloud sync with Spring Boot REST API + offline `localStorage` fallback.
- **Backend (`backend/` — Java 21 + Spring Boot 3.4 + Maven)**:
  - **PostgreSQL + Flyway + JPA/Hibernate**: Permanent persistence for users, verification/reset tokens, 140 seeded problems, visible & hidden test cases, progress, notes, drafts, submissions, daily streaks, and mentor feedback.
  - **Spring Security + JWT + Google OAuth2**: Stateless JWT access tokens + rotating refresh tokens, email verification, forgot/reset password, profile pictures, and RBAC (`STUDENT`, `MENTOR`, `ADMIN`).
  - **Redis**: Token revocation blocklist on logout, sliding-window submission/login rate limiting, and problem catalog caching (with automatic in-memory fallback if Redis is not running locally).
  - **Isolated Code Execution Engine**:
    - Supports **Docker isolated containers** (`--network=none --read-only --memory=128m --cpus=0.5 --pids-limit=64 --cap-drop=ALL` + forced cleanup & timeout) and **Judge0 CE** integration.
    - **Hidden test cases (`isHidden = true`)** are stored exclusively in PostgreSQL, evaluated server-side, and masked in API responses so users cannot retrieve hidden test suites.
- **OpenAPI / Swagger UI**: Available at `http://localhost:8080/swagger-ui.html`.

---

## 🔐 Local Development vs Production Accounts

- In **production (`docker-compose.yml`)**, `APP_SEED_DEFAULT_USERS` and `APP_EXPOSE_DEV_TOKENS` default to **`false`**, so no demo credentials are seeded and tokens are never returned in API responses.
- In **local dev profile (`--spring.profiles.active=local`)**, sample accounts can be toggled via `APP_SEED_DEFAULT_USERS`, and users can register their own Student accounts at `/signup.html`.

---

## ⚡ Running the Full-Stack Platform

### Option 1: Zero-Card Free Cloud Deployment (Netlify + Render + Supabase + Upstash)
See [deploy/FREE_STACK_DEPLOYMENT.md](deploy/FREE_STACK_DEPLOYMENT.md) — uses [netlify.toml](netlify.toml), [render.yaml](render.yaml), Supabase IPv4 Session Pooler PostgreSQL, and Upstash TLS Redis (`REDIS_SSL_ENABLED=true`) for **$0 with no credit card**.

### Option 2: Docker Compose + Caddy HTTPS (OCI Always Free / VPS)
```bash
cp .env.example .env
# Edit .env and set strong POSTGRES_PASSWORD and JWT_SECRET (plus CADDY_SITE_ADDRESS / APP_FRONTEND_URL)
docker compose up -d --build
```
Serves frontend + API under one domain via Caddy reverse proxy (`:80` / `:443`) backed by internal-only PostgreSQL 16 (`roro_pg_data`) and Redis 7 (`roro_redis_data`).

For **Oracle Cloud Infrastructure (OCI) Always Free Ubuntu ARM64 (`VM.Standard.A1.Flex`)**, see [deploy/OCI_DEPLOYMENT.md](deploy/OCI_DEPLOYMENT.md) and run [deploy/oci-deploy.sh](deploy/oci-deploy.sh).

### Option 3: Local Backend (Java 21 + Maven, H2 Dev Profile)
```bash
cd backend
java -jar target/roro-placement-backend-1.0.0.jar --spring.profiles.active=local
```
Then open `http://localhost:8080`. Or run automated backend integration tests:
```bash
cd backend
mvn test
```

### Option 4: Static Frontend + API Proxy Server
```bash
npm start
node scratch/verify-140-questions.js
node scratch/verify-visualizer.js
```

---

## 📂 Project Structure

```text
RoRo.placement/
├── index.html                   # 140-question DSA Practice Arena, 3-Panel Visualizer & Multi-Language Playground
├── login.html                   # Dedicated Sign In page (HttpOnly cookie + CSRF + OAuth2)
├── signup.html                  # Dedicated Create Account page with password strength validation
├── forgot-password.html         # Expiring single-use token password recovery flow
├── dashboard.html               # Student Dashboard, 90-day Streak Heatmap, Avatar, Settings & Account Deletion
├── mentor.html                  # Mentor Portal (Student Cohort Progress & Guidance Feedback)
├── admin.html                   # Admin Console (Question/Hidden-Test CRUD & User Role Manager)
├── patterns.html                # 12+8 Master DSA Patterns
├── prepare.html                 # Master DSA Study Guide
├── css/                         # styles.css, platform.css, patterns.css, prepare.css
├── js/                          # api-client.js, auth-ui.js, app.js, runner.js, data-*.js
├── backend/                     # Java 21 + Spring Boot 3.4 Maven Project
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/roro/placement/
│       │   ├── config/          # WebMvcConfig, RedisCacheService, OpenApiConfig
│       │   ├── controller/      # Auth, Problem, Progress, Submission, User, Mentor, Admin
│       │   ├── dto/             # Request/Response Records
│       │   ├── execution/       # DockerSandboxEngine, Judge0SandboxEngine, HarnessGenerator
│       │   ├── model/           # JPA Entities & Role/Token Enums
│       │   ├── repository/      # Spring Data JPA Repositories
│       │   ├── security/        # JwtService, JwtAuthenticationFilter, OAuth2SuccessHandler
│       │   └── service/         # Auth, Problem, Progress, Streak, Submission, User, Mentor, Admin
│       └── main/resources/
│           ├── application.yml
│           ├── db/migration/V1__init_schema.sql
│           └── seed/problems-seed.json
├── docker-compose.yml           # PostgreSQL + Redis + Judge0 (profile) + Spring Boot App
├── .env.example
└── scratch/                     # Verification & seed export scripts
```
