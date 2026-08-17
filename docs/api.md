# InterviewPilot AI — Backend API Planning

## 1. Backend Overview

### Responsibilities

Spring Boot backend chịu trách nhiệm:

- Extract text từ CV PDF.
- Điều phối request đến LLM API.
- Phân tích Job Description.
- Phân tích mức độ phù hợp giữa CV và JD.
- Tạo interview plan.
- Sinh câu hỏi phỏng vấn.
- Đánh giá câu trả lời.
- Điều chỉnh độ khó câu hỏi.
- Tạo final interview report.
- Validate request và AI response.

### Storage
Dữ liệu interview được frontend lưu trong:

```text
Browser sessionStorage
```

Backend hoạt động theo mô hình stateless:

```mermaid
flowchart TD
    FE[Frontend]
    BE[Spring Boot Backend]
    LLM[LLM API]
    SS[(sessionStorage)]

    FE -->|Request| BE
    BE -->|LLM Request| LLM
    LLM -->|Structured Response| BE
    BE -->|API Response| FE
    FE -->|Save interview data| SS
```

---

# 2. API Base URL

Local:

```text
http://localhost:8080/api/v1
```

---

# 3. API Roadmap

| Phase | Module | Endpoint | Description |
|---|---|---|---|
| 0 | System | `GET /health` | Kiểm tra backend |
| 1 | Document | `POST /documents/cv/extract` | CV PDF → Candidate Profile |
| 2 | Job Description | `POST /job-descriptions/extract` | JD text → Job Description |
| 3 | Matching | `POST /matches/analyze` | CV + JD → Match Report |
| 4 | Interview | `POST /interviews/plan` | Tạo interview plan |
| 5 | Interview | `POST /interviews/questions` | Sinh câu hỏi |
| 6 | Evaluation | `POST /interviews/evaluations` | Đánh giá câu trả lời |
| 7 | Report | `POST /interviews/reports` | Tạo báo cáo cuối |

---

# 4. Phase 0 — Health Check

## Endpoint

```http
GET /api/v1/health
```

## Response

```json
{
  "status": "UP",
  "service": "interview-pilot-api"
}
```

## Status: ✅ Completed

---

# 5. Phase 1 — CV Processing

## Endpoint

```http
POST /api/v1/documents/cv/extract
```

## Request

```http
Content-Type: multipart/form-data
```

Body:

```text
file: resume.pdf
```

## Response

```json
{
  "candidateProfile": {
    "summary": "Software engineering student with Java backend experience.",
    "skills": [
      "Java",
      "Spring Boot",
      "PostgreSQL"
    ],
    "experiences": [
      {
        "company": "TMA Solutions",
        "role": "Java Backend Intern",
        "description": "Developed REST APIs."
      }
    ],
    "projects": [
      {
        "name": "InterviewPilot AI",
        "description": "AI-powered mock interview platform.",
        "technologies": [
          "Java",
          "Spring Boot",
          "Next.js"
        ]
      }
    ]
  }
}
```

## Processing Flow

```mermaid
flowchart TD
    A[Upload PDF]
    B[Validate file type]
    C[Validate file size]
    D[Extract text with PDFBox]
    E[Validate extracted text]
    F[Send text to LLM]
    G[Extract Candidate Profile]
    H[Validate AI response]
    I[Return Candidate Profile]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
```

## Rules

```text
- Accept PDF only.
- Maximum file size: 10 MB.
- Do not save PDF.
- Do not save extracted CV text.
- Discard file after request processing.
```

## Status: ✅ Completed

---

# 6. Phase 2 — Job Description Processing

## Endpoint

```http
POST /api/v1/job-descriptions/extract
```

## Request

```json
{
  "content": "We are looking for a Java Backend Engineer..."
}
```

## Response

```json
{
  "jobDescription": {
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
}
```

## Processing Flow

```mermaid
flowchart TD
    A[JD Text]
    B[Validate Request]
    C[Send JD to LLM]
    D[Extract Structured Requirements]
    E[Validate AI Response]
    F[Return Job Description]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
```

## Status: ✅ Completed

---

# 7. Phase 3 — CV–JD Match Analysis

## Endpoint

```http
POST /api/v1/matches/analyze
```

## Request

```json
{
  "candidateProfile": {},
  "jobDescription": {}
}
```

## Response

```json
{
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
    ],
    "recommendations": [
      "Review Kafka fundamentals."
    ]
  }
}
```

---

# 8. Phase 4 — Interview Plan

## Endpoint

```http
POST /api/v1/interviews/plan
```

## Request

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

## Response

```json
{
  "interviewPlan": {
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
      }
    ]
  }
}
```

---

# 9. Phase 5 — Generate Interview Question

## Endpoint

```http
POST /api/v1/interviews/questions
```

## Request

```json
{
  "candidateProfile": {},
  "jobDescription": {},
  "interviewPlan": {},
  "currentQuestionIndex": 2,
  "currentDifficulty": "MEDIUM",
  "previousEvaluation": null,
  "previousQuestions": []
}
```

## Response

```json
{
  "question": {
    "id": "q-3",
    "category": "Spring Boot",
    "difficulty": "MEDIUM",
    "content": "Explain the difference between @Component and @Service."
  }
}
```

## Rules

- Follow interview plan.
- Follow current difficulty.
- Avoid repeated questions.
- Consider previous evaluation.
- Cover planned categories.

---

# 10. Phase 6 — Answer Evaluation

## Endpoint

```http
POST /api/v1/interviews/evaluations
```

## Request

```json
{
  "question": {
    "id": "q-1",
    "category": "Java",
    "difficulty": "MEDIUM",
    "content": "What is dependency injection?"
  },
  "answer": "Dependency injection is..."
}
```

## Response

```json
{
  "evaluation": {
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
  },
  "nextDifficulty": "MEDIUM"
}
```

## Adaptive Difficulty

```text
Score >= 8
→ Increase difficulty

Score >= 5 and < 8
→ Keep difficulty

Score < 5
→ Decrease difficulty
```

Difficulty order:

```text
EASY
  ↓
MEDIUM
  ↓
HARD
```

---

# 11. Phase 7 — Final Report

## Endpoint

```http
POST /api/v1/interviews/reports
```

## Request

```json
{
  "candidateProfile": {},
  "jobDescription": {},
  "questions": [],
  "answers": [],
  "evaluations": []
}
```

## Response

```json
{
  "finalReport": {
    "overallScore": 7.8,
    "categoryScores": [
      {
        "category": "Java",
        "score": 8.5
      },
      {
        "category": "Spring Boot",
        "score": 8.0
      }
    ],
    "strengths": [
      "Strong Java fundamentals."
    ],
    "areasToImprove": [
      "Kafka concepts."
    ],
    "recommendedNextSteps": [
      "Review Kafka consumer groups."
    ]
  }
}
```

---

# 12. Backend Package Structure

```text
src/main/java/com/interviewpilot/

├── common/
│   ├── config/
│   ├── exception/
│   └── response/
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
│   ├── controller/
│   ├── service/
│   └── dto/
│
├── report/
│   ├── controller/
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

# 13. Implementation Order

## Phase 0 — Setup

```text
[✓] Create Spring Boot project.
[✓] Configure Java 21.
[✓] Configure Maven.
[✓] Add Swagger.
[✓] Configure /api/v1 prefix.
[✓] Create health endpoint.
```

## Phase 1 — Common Infrastructure

```text
[ ] Create ApiResponse.
[ ] Create ErrorResponse.
[ ] Create GlobalExceptionHandler.
[ ] Configure CORS.
[ ] Configure file upload limits.
```

## Phase 2 — Job Description

```text
[ ] Create request DTO.
[ ] Create response DTO.
[ ] Create controller.
[ ] Create service.
[ ] Add mock implementation.
[ ] Connect LLM.
```

## Phase 3 — CV Processing

```text
[ ] Add Apache PDFBox.
[ ] Validate PDF.
[ ] Extract PDF text.
[ ] Create CandidateProfile.
[ ] Connect LLM extraction.
```

## Phase 4 — Matching

```text
[ ] Create MatchRequest.
[ ] Create MatchReport.
[ ] Add validation.
[ ] Connect LLM analysis.
```

## Phase 5 — Interview

```text
[ ] Create InterviewConfiguration.
[ ] Generate interview plan.
[ ] Generate first question.
[ ] Generate next question.
[ ] Prevent repeated questions.
```

## Phase 6 — Evaluation

```text
[ ] Create evaluation rubric.
[ ] Evaluate answer.
[ ] Validate AI output.
[ ] Calculate next difficulty.
```

## Phase 7 — Final Report

```text
[ ] Calculate category scores.
[ ] Generate strengths.
[ ] Generate improvement areas.
[ ] Generate learning recommendations.
```