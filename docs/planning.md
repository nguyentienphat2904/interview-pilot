# InterviewPilot AI — Project Planning

## AI-Powered Personalized Mock Interview Platform

---

# 1. Project Overview

## 1.1. Description

InterviewPilot AI là ứng dụng luyện phỏng vấn được cá nhân hóa dựa trên:

* CV của người dùng.
* Job Description của vị trí ứng tuyển.
* Loại phỏng vấn.
* Mức độ khó.
* Chất lượng câu trả lời trong phiên hiện tại.

Người dùng không cần:

* Đăng ký.
* Đăng nhập.
* Tạo tài khoản.

Ứng dụng hoạt động hoàn toàn theo mô hình **temporary browser session**.

Toàn bộ dữ liệu của phiên được lưu trong:

```text
Browser sessionStorage
```

Khi người dùng:

```text
Refresh page
→ Dữ liệu vẫn còn.

Close current tab
→ Dữ liệu bị xóa.

Open application in a new tab
→ Tạo phiên mới.
```

---

# 2. Project Goals

## 2.1. Main Goals

Ứng dụng giúp người dùng:

* Phân tích CV.
* Phân tích Job Description.
* So sánh mức độ phù hợp giữa CV và JD.
* Tạo câu hỏi phỏng vấn phù hợp với vị trí.
* Thực hiện mock interview bằng AI.
* Nhận feedback sau từng câu trả lời.
* Điều chỉnh câu hỏi dựa trên kết quả.
* Nhận báo cáo cuối buổi.

## 2.2. Product Value

Ứng dụng không chỉ là chatbot.

Hệ thống cung cấp một workflow có cấu trúc:

```text
CV Analysis
      ↓
JD Analysis
      ↓
CV–JD Matching
      ↓
Interview Planning
      ↓
Adaptive Interview
      ↓
Structured Evaluation
      ↓
Final Report
```

LLM là reasoning engine.

Ứng dụng chịu trách nhiệm:

* Quản lý workflow.
* Quản lý trạng thái phiên.
* Điều phối câu hỏi.
* Điều chỉnh độ khó.
* Chuẩn hóa kết quả AI.
* Hiển thị báo cáo.

---

# 3. Technology Stack

| Layer        | Technologies / Components | Purpose |
| ------------ | ------------------------- | ------- |
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form, Zod | Build the user interface and manage client-side state |
| **Backend**  | Java 21, Spring Boot 3, Spring Web, Spring Validation, WebClient, Apache PDFBox | REST API, request validation, PDF parsing, and AI orchestration |
| **AI**       | LLM API | CV extraction, JD extraction, CV–JD matching, interview plan generation, question generation, answer evaluation, and final report generation |
| **Storage**  | Browser `sessionStorage` | Store interview session state on the client without a backend database |

---

# 4. System Architecture

```mermaid
flowchart TB
    FE["Next.js 16<br/>React 19<br/><br/>CV Upload<br/>Match Analysis<br/>Interview Room<br/>Final Report"]

    SS["Browser sessionStorage<br/><br/>Candidate Profile<br/>Job Description<br/>Match Report<br/>Interview State<br/>Questions<br/>Answers<br/>Evaluations<br/>Final Report"]

    BE["Spring Boot<br/><br/>PDF Processing<br/>AI Orchestration<br/>Interview Logic<br/>Response Validation"]

    AI["LLM API"]

    FE <--> SS

    FE -->|"REST API"| BE

    BE --> AI
```

## Responsibilities

| Component        | Responsibility                      |
| ---------------- | ----------------------------------- |
| Next.js          | UI, navigation, client state        |
| `sessionStorage` | Temporary interview data            |
| Spring Boot      | PDF extraction and AI orchestration |
| LLM API          | Analysis, generation and evaluation |

---

# 5. Main User Flow

```mermaid
flowchart TD
    A[Open Application] --> B[Create Empty Browser Session]

    B --> C[Upload CV]
    C --> D[Extract CV Content]
    D --> E[Create Candidate Profile]

    E --> F[Save Profile to sessionStorage]

    F --> G[Paste Job Description]
    G --> H[Extract Job Requirements]

    H --> I[Analyze CV-JD Match]
    I --> J[Save Match Result]

    J --> K[Configure Interview]

    K --> L[Generate Interview Plan]
    L --> M[Start Mock Interview]

    M --> N[Answer Question]
    N --> O[Evaluate Answer]

    O --> P[Save Answer and Evaluation]

    P --> Q{More Questions?}

    Q -->|Yes| R[Adapt Difficulty]
    R --> S[Generate Next Question]
    S --> N

    Q -->|No| T[Generate Final Report]
    T --> U[Save Final Report]
    U --> V[Display Final Report]
```

---

# 6. Session Lifecycle

```mermaid
flowchart TD
    A[Open Application] --> B[Read sessionStorage]

    B --> C{Existing Session?}

    C -->|No| D[Create Empty Session]
    C -->|Yes| E[Restore Application State]

    D --> F[Start Application]
    E --> F

    F --> G[Update Session Data]

    G --> H[Save to sessionStorage]

    H --> I{User Action}

    I -->|Refresh| A

    I -->|Continue| F

    I -->|Close Tab| J[Browser Clears sessionStorage]

    J --> K[Session Data Removed]
```

---

# 7. Session Storage Design

## Storage Key

```text
interview-pilot-session
```

## Session Data

```json
{
  "version": 1,

  "step": "INTERVIEW",

  "candidateProfile": {
    "summary": "Software engineering student",
    "skills": [
      "Java",
      "Spring Boot",
      "PostgreSQL"
    ],
    "experiences": [],
    "projects": []
  },

  "jobDescription": {
    "position": "Java Backend Engineer",
    "requiredSkills": [
      "Java",
      "Spring Boot",
      "Kafka"
    ],
    "preferredSkills": [
      "Redis"
    ]
  },

  "matchReport": {
    "overallScore": 78,

    "strongMatches": [
      "Java",
      "Spring Boot"
    ],

    "partialMatches": [
      "Docker"
    ],

    "notDemonstrated": [
      "Kafka",
      "Redis"
    ]
  },

  "interview": {
    "type": "TECHNICAL",

    "difficulty": "MEDIUM",

    "questionCount": 10,

    "currentQuestionIndex": 2,

    "questions": [],

    "answers": [],

    "evaluations": []
  },

  "finalReport": null
}
```

---

# 8. Session Storage Service

Frontend tạo một service:

```text
src/
└── lib/
    └── session/
        ├── session-storage.ts
        ├── session-types.ts
        └── session-defaults.ts
```

Functions:

```ts
createSession();

getSession();

saveSession(session);

updateSession(partialData);

clearSession();
```

Ví dụ:

```ts
const STORAGE_KEY =
    "interview-pilot-session";

export function getSession() {
    if (typeof window === "undefined") {
        return null;
    }

    const value =
        sessionStorage.getItem(STORAGE_KEY);

    return value
        ? JSON.parse(value)
        : null;
}

export function saveSession(
    session: InterviewSession
) {
    sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(session)
    );
}
```

---

# 9. CV Processing

## CV Upload Flow

```mermaid
flowchart TD
    A[Upload CV PDF] --> B[Validate File]

    B --> C{Valid PDF?}

    C -->|No| D[Return Validation Error]

    C -->|Yes| E[Send PDF to Spring Boot]

    E --> F[Extract Text with Apache PDFBox]

    F --> G[Validate Extracted Content]

    G --> H{Content Valid?}

    H -->|No| I[Return Extraction Error]

    H -->|Yes| J[LLM Structured Extraction]

    J --> K[Return Candidate Profile]

    K --> L[Save Profile to sessionStorage]
```

## File Handling

PDF chỉ tồn tại trong request.

```mermaid
flowchart LR
    A[Upload PDF]
    B[Extract Text]
    C[Create Candidate Profile]
    D[Return Profile to Frontend]
    E[Discard PDF]

    A --> B --> C --> D --> E
```

Không lưu:

```text
Original PDF
CV file
Extracted CV text on server
```

Frontend chỉ lưu:

```text
Structured candidate profile
```

---

# 10. Job Description Processing

Người dùng paste JD:

```text
Java Backend Engineer

Requirements:

- Java.
- Spring Boot.
- PostgreSQL.
- Kafka.
```

Flow:

```mermaid
flowchart TD
    A[Paste Job Description] --> B[Send Text to Spring Boot]

    B --> C[LLM Requirement Extraction]

    C --> D[Return Structured Requirements]

    D --> E[Save Job Data to sessionStorage]
```

AI trả:

```json
{
  "position": "Java Backend Engineer",

  "seniority": "FRESHER",

  "requiredSkills": [
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "Kafka"
  ],

  "preferredSkills": [
    "Redis"
  ]
}
```

---

# 11. CV–JD Match Analysis

Input:

```text
Candidate Profile + Job Requirements
```

Output:

```text
Overall Match:
78%

Strong Matches:

✓ Java
✓ Spring Boot
✓ PostgreSQL

Partially Demonstrated:

△ Docker

Not Demonstrated in CV:

○ Kafka
○ Redis
```

AI trả JSON:

```json
{
  "overallScore": 78,

  "strongMatches": [
    "Java",
    "Spring Boot"
  ],

  "partialMatches": [
    "Docker"
  ],

  "notDemonstrated": [
    "Kafka",
    "Redis"
  ],

  "recommendations": [
    "Review Kafka fundamentals."
  ]
}
```

Kết quả được lưu trong:

```text
sessionStorage
```

---

# 12. Interview Configuration

Người dùng chọn:

```text
Interview Type:

Technical
Mixed

Difficulty:

Easy
Medium
Hard

Question Count:

5
10
15

Language:

English
Vietnamese
```

MVP mặc định:

```text
Type:
Technical

Difficulty:
Medium

Question Count:
10

Language:
English
```

---

# 13. Interview Plan

AI tạo:

```json
{
  "totalQuestions": 10,

  "sections": [
    {
      "category": "Java",
      "questionCount": 3,
      "difficulty": "MEDIUM"
    },
    {
      "category": "Spring Boot",
      "questionCount": 3,
      "difficulty": "MEDIUM"
    },
    {
      "category": "Database",
      "questionCount": 2,
      "difficulty": "MEDIUM"
    },
    {
      "category": "System Design",
      "questionCount": 2,
      "difficulty": "MEDIUM"
    }
  ]
}
```

Plan được lưu trong:

```text
sessionStorage
```

---

# 14. Mock Interview

## Interview UI

```text
Question 3 / 10

Spring Boot · Medium

AI Interviewer

Explain the difference between @Component and @Service.

Your Answer

┌──────────────────────────┐
│                          │
│                          │
└──────────────────────────┘

[Submit Answer]
```

## Interview State

```json
{
  "currentQuestionIndex": 2,

  "questions": [
    {
      "id": "q1",
      "category": "Spring Boot",
      "difficulty": "MEDIUM",
      "content": "What is dependency injection?"
    }
  ],

  "answers": [
    {
      "questionId": "q1",
      "content": "Dependency injection is..."
    }
  ]
}
```

Sau mỗi thay đổi:

```text
Update React state → Save to sessionStorage
```

---

# 15. Answer Evaluation

AI đánh giá:

```text
Overall Score:

7.5 / 10

Technical Correctness:

4 / 5

Completeness:

3 / 5

Clarity:

4 / 5

Depth:

2 / 5

Strengths:

✓ Correct explanation.
✓ Clear structure.

Improvements:

△ Provide a practical example.
△ Explain the trade-off.
```

AI trả JSON:

```json
{
  "technicalCorrectness": 4,

  "completeness": 3,

  "clarity": 4,

  "depth": 2,

  "overallScore": 7.5,

  "strengths": [
    "Correct explanation."
  ],

  "improvements": [
    "Provide a practical example."
  ]
}
```

Spring Boot validate:

```text
Required fields:

technicalCorrectness
completeness
clarity
depth
overallScore
strengths
improvements
```

Backend trả kết quả về frontend.

Frontend lưu vào:

```text
sessionStorage
```

---

# 16. Adaptive Difficulty

Backend quyết định difficulty bằng rule:

```text
Score ≥ 8:

Increase difficulty

Score from 5 to 7.9:

Keep difficulty

Score < 5:

Decrease difficulty
```

Flow:

```mermaid
flowchart TD
    A[User Answer] --> B[AI Evaluation]

    B --> C{Score}

    C -->|8 or higher| D[Increase Difficulty]

    C -->|5 to 7.9| E[Keep Difficulty]

    C -->|Below 5| F[Decrease Difficulty]

    D --> G[Generate Next Question]

    E --> G

    F --> G
```

---

# 17. Final Report

Sau khi hoàn thành:

```text
Overall Score

7.8 / 10

Category Scores

Java:
8.5

Spring Boot:
8.0

Database:
7.0

System Design:
6.0

Strengths

• Strong Java fundamentals.
• Good Spring Boot knowledge.

Areas to Improve

• Kafka concepts.
• Database indexing.
• System design.

Recommended Next Steps

1. Review Kafka consumer groups.
2. Practice SQL optimization.
3. Design a notification service.
```

Report được lưu trong:

```text
sessionStorage
```

Người dùng có thể:

```text
View report
Copy report
Download report
Start a new interview
```

---

# 18. API Design

## Extract CV

```http
POST /api/v1/documents/cv/extract
```

Request:

```text
multipart/form-data

file:
resume.pdf
```

Response:

```json
{
  "candidateProfile": {}
}
```

## Extract JD

```http
POST /api/v1/job-descriptions/extract
```

Request:

```json
{
  "content": "..."
}
```

Response:

```json
{
  "jobDescription": {}
}
```

## Analyze Match

```http
POST /api/v1/matches/analyze
```

Request:

```json
{
  "candidateProfile": {},
  "jobDescription": {}
}
```

Response:

```json
{
  "matchReport": {}
}
```

## Generate Interview Plan

```http
POST /api/v1/interviews/plan
```

Request:

```json
{
  "candidateProfile": {},
  "jobDescription": {},

  "configuration": {
    "type": "TECHNICAL",
    "difficulty": "MEDIUM",
    "questionCount": 10,
    "language": "EN"
  }
}
```

## Generate Question

```http
POST /api/v1/interviews/questions
```

Request:

```json
{
  "candidateProfile": {},

  "jobDescription": {},

  "interviewPlan": {},

  "currentQuestionIndex": 2,

  "currentDifficulty": "MEDIUM",

  "previousEvaluation": {}
}
```

## Evaluate Answer

```http
POST /api/v1/interviews/evaluations
```

Request:

```json
{
  "question": {},

  "answer": "..."
}
```

## Generate Final Report

```http
POST /api/v1/interviews/reports
```

Request:

```json
{
  "candidateProfile": {},

  "jobDescription": {},

  "questions": [],

  "answers": [],

  "evaluations": []
}
```

---

# 19. Frontend Structure

```text
src/

├── app/
│   ├── page.tsx
│   │
│   ├── analysis/
│   │   └── page.tsx
│   │
│   ├── setup/
│   │   └── page.tsx
│   │
│   ├── interview/
│   │   └── page.tsx
│   │
│   └── report/
│       └── page.tsx
│
├── components/
│   ├── cv/
│   ├── job/
│   ├── match/
│   ├── interview/
│   └── report/
│
├── hooks/
│   ├── useInterviewSession.ts
│   ├── useCVUpload.ts
│   ├── useMatchAnalysis.ts
│   └── useInterview.ts
│
├── lib/
│   ├── api/
│   │   ├── document-api.ts
│   │   ├── match-api.ts
│   │   └── interview-api.ts
│   │
│   └── session/
│       ├── session-storage.ts
│       ├── session-types.ts
│       └── session-defaults.ts
│
└── types/
```

---

# 20. Backend Structure

```text
src/main/java/com/interviewpilot/

├── common/
│   ├── exception/
│   ├── response/
│   └── config/
│
├── document/
│   ├── controller/
│   ├── service/
│   ├── parser/
│   └── dto/
│
├── matching/
│   ├── controller/
│   ├── service/
│   └── dto/
│
├── interview/
│   ├── controller/
│   ├── service/
│   ├── engine/
│   └── dto/
│
├── evaluation/
│   ├── service/
│   └── dto/
│
├── report/
│   ├── service/
│   └── dto/
│
└── ai/
    ├── client/
    ├── service/
    ├── prompt/
    └── model/
```

---

# 21. Development Roadmap

## Phase 0 — Setup

- [x] Create Next.js application.
- [x] Create Spring Boot application.
- [x] Configure CORS.
- [x] Configure environment variables.
- [x] Create health endpoint.
- [x] Setup frontend-backend API client.
- [ ] Deploy empty frontend and backend.

Deliverable:

```text
Frontend and backend communicate successfully.
```

---

## Phase 1 — Session Management

- [x] Define InterviewSession type.
- [x] Create sessionStorage service.
- [x] Create useInterviewSession hook.
- [x] Restore state after refresh.
- [x] Clear session.

Deliverable:

```text
Application state survives refresh.
```

---

## Phase 2 — CV Processing

- [x] Build CV upload UI.
- [x] Validate PDF.
- [x] Add Apache PDFBox.
- [x] Extract PDF text.
- [x] Send text to LLM.
- [x] Return candidate profile.
- [x] Save profile to sessionStorage.

Deliverable:

```text
CV is converted into a structured candidate profile.
```

---

## Phase 3 — JD and Match Analysis

- [x] Build JD input.
- [x] Extract job requirements.
- [x] Analyze CV–JD match.
- [x] Build match dashboard.
- [x] Save results to sessionStorage.

Deliverable:

```text
CV–JD match report.
```

---

## Phase 4 — Interview Setup

- [x] Select interview type.
- [x] Select difficulty.
- [x] Select question count.
- [x] Select language.
- [x] Generate interview plan.
- [ ] Store interview plan in sesstionStorage.

Deliverable:

```text
Interview plan is ready.
```

---

## Phase 5 — Mock Interview

- [x] Generate first question.
- [x] Build interview room.
- [x] Add answer editor.
- [x] Add question progress.
- [ ] Save questions and answers.
- [ ] Restore interview after refresh.

Deliverable:

```text
User can complete a text-based mock interview.
```

---

## Phase 6 — Evaluation

- [x] Create evaluation rubric.
- [x] Evaluate answer.
- [x] Validate AI JSON response.
- [ ] Display feedback.
- [ ] Save evaluation to browser session.

Deliverable:

```text
Feedback after every answer.
```

---

## Phase 7 — Adaptive Questions

- [x] Generate next question.
- [x] Prevent repeated questions.
- [x] Follow interview plan.
- [ ] Calculate next difficulty.
- [ ] Dynamically adjust category coverage.

Deliverable:

```text
Interview adapts to answer quality.
```

---

## Phase 8 — Final Report

- [ ] Calculate overall score.
- [ ] Calculate category scores.
- [ ] Generate strengths.
- [ ] Generate improvement areas.
- [ ] Generate learning recommendations.
- [ ] Build report page.
- [ ] Add copy/download report.

Deliverable:

```text
Complete interview report.
```

---

## Phase 9 — Production

- [x] Add loading states.
- [x] Add error handling.
- [ ] Add API timeout handling.
- [x] Add file size limits.
- [ ] Add rate limiting.
- [ ] Add request validation.
- [x] Add responsive UI.
- [x] Add dark mode.
- [ ] Deploy frontend.
- [ ] Deploy backend.

---

# 22. MVP Scope

Required:

```text
✓ Upload CV PDF.
✓ Extract candidate profile.
✓ Paste Job Description.
✓ Extract job requirements.
✓ CV–JD match analysis.
✓ Interview configuration.
✓ 5–10 text questions.
✓ AI answer evaluation.
✓ Adaptive difficulty.
✓ Final report.
✓ sessionStorage persistence.
✓ Refresh recovery.
✓ Deploy.
```

---

# 23. Deployment

```mermaid
flowchart LR
    subgraph Frontend
        A[Next.js]
        B[Vercel]
        A --> B
    end

    subgraph Backend
        C[Spring Boot]
        D[Render]
        C --> D
    end

    subgraph AI
        E[LLM API - Gemini]
    end

    subgraph Client
        F[Browser sessionStorage]
    end

    A -->|REST API| C
    C -->|Generate & Evaluate| E
    A -.->|Store Interview Session| F
```

---

# 24. Portfolio Description

## Title

InterviewPilot AI

## Description

An AI-powered mock interview platform that analyzes resumes and job descriptions, generates personalized adaptive interview questions, evaluates candidate answers using structured rubrics, and produces actionable interview reports.

## Technical Highlights

```text
Java 21
Spring Boot
Next.js 16
React 19
TypeScript
Tailwind CSS
Apache PDFBox
LLM API
Browser sessionStorage
Docker
```

## Architecture Statement

The application uses an LLM as a reasoning component while the frontend manages temporary interview state through browser sessionStorage. Spring Boot handles document processing, AI orchestration, structured response validation, and interview workflow logic.