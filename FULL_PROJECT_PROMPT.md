# EduBridge AI – Complete Project Prompt (Pin-to-Pin)

> **Use this prompt when giving to any AI model to understand and work on this project fully.**

---

## PROJECT OVERVIEW

**EduBridge AI** is a full-stack, AI-powered inclusive adaptive learning ecosystem built with **Next.js 16 (App Router)**, **TypeScript**, **Prisma ORM v7**, **SQLite/Turso (LibSQL)**, **OpenAI GPT**, **Tailwind CSS v4**, and **Radix UI (ShadCN-style components)**. It targets students, teachers, and admins with features including adaptive quizzes, AI topic explanations, multilingual translation (20+ languages including Indian regional languages), virtual science labs, career mapping, study plan generation, text-to-speech/speech-to-text, and a full accessibility suite (high contrast, dyslexia font, adjustable font sizes, reduced motion, screen reader mode).

The project runs on **Windows** and is developed with **Node.js 20+**. It uses **Prisma v7 with the LibSQL adapter** (`@prisma/adapter-libsql`) connecting to either a local SQLite file (`file:./dev.db`) or a remote **Turso** database. A **Docker Compose** setup is also provided for PostgreSQL-based deployment. The app is PWA-ready with a `manifest.json`.

All AI features have a **DEMO_MODE** fallback — when no `OPENAI_API_KEY` is set, every AI feature returns rich, hardcoded demo responses so the app is fully functional without any API key.

---

## TECH STACK (EXACT VERSIONS)

| Technology | Version/Details |
|---|---|
| **Next.js** | 16.1.6 (App Router, React 19.2.3) |
| **TypeScript** | ^5 (strict mode) |
| **Prisma** | ^7.4.1 with `@prisma/adapter-libsql` ^7.4.1 and `@libsql/client` ^0.17.0 |
| **Database** | SQLite (local dev) / Turso LibSQL (production) |
| **OpenAI** | ^6.24.0 (`gpt-4o-mini` default model) |
| **Auth** | JWT (`jsonwebtoken` ^9.0.3) + bcryptjs ^3.0.3 |
| **Validation** | Zod ^4.3.6 |
| **UI** | Tailwind CSS v4, Radix UI primitives, Lucide React icons, Recharts |
| **Node.js** | 20+ (Alpine in Docker) |

### Key Dependencies
```json
{
  "@libsql/client": "^0.17.0",
  "@prisma/adapter-libsql": "^7.4.1",
  "@prisma/client": "^7.4.1",
  "@radix-ui/react-avatar": "^1.1.11",
  "@radix-ui/react-dialog": "^1.1.15",
  "@radix-ui/react-dropdown-menu": "^2.1.16",
  "@radix-ui/react-label": "^2.1.8",
  "@radix-ui/react-progress": "^1.1.8",
  "@radix-ui/react-select": "^2.2.6",
  "@radix-ui/react-separator": "^1.1.8",
  "@radix-ui/react-slot": "^1.2.4",
  "@radix-ui/react-switch": "^1.2.6",
  "@radix-ui/react-tabs": "^1.1.13",
  "@radix-ui/react-toast": "^1.2.15",
  "@radix-ui/react-tooltip": "^1.2.8",
  "bcryptjs": "^3.0.3",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "cookie": "^1.1.1",
  "jsonwebtoken": "^9.0.3",
  "lucide-react": "^0.575.0",
  "next": "16.1.6",
  "openai": "^6.24.0",
  "prisma": "^7.4.1",
  "react": "19.2.3",
  "react-dom": "19.2.3",
  "recharts": "^3.7.0",
  "tailwind-merge": "^3.5.0",
  "uuid": "^13.0.0",
  "zod": "^4.3.6"
}
```

---

## DIRECTORY STRUCTURE

```
edubridge/
├── docker-compose.yml          # Docker: Next.js + PostgreSQL (alt deploy)
├── Dockerfile                  # Multi-stage build for production
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts              # serverExternalPackages: ["@libsql/client"]
├── package.json
├── postcss.config.mjs
├── prisma.config.ts            # Prisma v7 config (datasource URL from env)
├── tsconfig.json               # paths: @/* → ./src/*
├── prisma/
│   ├── schema.prisma           # Full normalized schema (SQLite provider)
│   ├── seed.ts                 # Seed script (demo users, subjects, topics, quizzes)
│   └── migrations/
│       └── 20260224174356_init/migration.sql
├── public/
│   └── manifest.json           # PWA manifest
└── src/
    ├── app/
    │   ├── globals.css         # Design system + accessibility CSS overrides
    │   ├── layout.tsx          # Root layout (Geist font, Providers, Navbar)
    │   ├── page.tsx            # Landing page (hero + features grid)
    │   ├── providers.tsx       # AuthProvider + AccessibilityProvider wrapper
    │   ├── admin/page.tsx      # Admin panel (user mgmt, modules, system)
    │   ├── career/page.tsx     # Career mapping page
    │   ├── dashboard/page.tsx  # Student dashboard
    │   ├── explain/page.tsx    # AI Explainer page
    │   ├── lab/page.tsx        # Virtual Lab page (canvas simulations)
    │   ├── login/page.tsx      # Login/Register form
    │   ├── quiz/page.tsx       # Quiz page (with embedded demo quizzes)
    │   ├── teacher/page.tsx    # Teacher dashboard (analytics, quiz gen)
    │   └── api/
    │       ├── health/route.ts           # GET – diagnostics endpoint
    │       ├── auth/
    │       │   ├── login/route.ts        # POST – JWT login
    │       │   ├── register/route.ts     # POST – JWT register
    │       │   └── me/route.ts           # GET – current user profile
    │       ├── admin/users/route.ts      # GET/PATCH/DELETE – admin user management
    │       ├── ai/
    │       │   ├── explain/route.ts      # POST – AI topic explanation
    │       │   ├── generate-quiz/route.ts# POST – AI quiz generation (TEACHER/ADMIN)
    │       │   ├── speech-to-text/route.ts# POST – STT (Whisper)
    │       │   ├── text-to-speech/route.ts# POST – TTS
    │       │   └── translate/route.ts    # POST/GET – translation + supported langs
    │       ├── student/
    │       │   ├── dashboard/route.ts    # GET – student dashboard data
    │       │   ├── quiz/route.ts         # GET/POST – list quizzes / submit attempt
    │       │   ├── career/route.ts       # POST – generate career roadmap
    │       │   ├── lab/route.ts          # GET/POST/PATCH – lab sessions
    │       │   └── study-plan/route.ts   # GET/POST – study plans
    │       └── teacher/dashboard/route.ts# GET – teacher analytics
    ├── components/
    │   ├── layout/navbar.tsx    # Sticky navbar with role-based nav + a11y panel
    │   └── ui/                  # ShadCN-style components (badge, button, card, input, progress, tabs)
    ├── context/
    │   ├── auth-context.tsx     # AuthProvider (login, register, logout, token in localStorage)
    │   └── accessibility-context.tsx # AccessibilityProvider (high contrast, dyslexia, font size, TTS)
    ├── hooks/
    │   └── use-api.ts           # useApi() hook – auto-attach Bearer token to fetch
    ├── lib/
    │   ├── api-response.ts      # Standardized API response helpers
    │   ├── auth.ts              # JWT sign/verify + bcrypt hash/compare
    │   ├── middleware.ts        # Auth middleware (getTokenFromRequest, authenticateRequest, authorizeRoles)
    │   ├── prisma.ts            # Prisma client singleton (LibSQL adapter)
    │   ├── utils.ts             # cn() utility (clsx + tailwind-merge)
    │   └── validations.ts      # All Zod schemas + exported types
    └── services/
        ├── ai/
        │   ├── index.ts          # Barrel export for all AI services
        │   ├── openai-client.ts  # OpenAI wrapper (DEMO_MODE detection, chatCompletion)
        │   ├── cache.ts          # AI response caching (SHA256 key, DB-backed, TTL)
        │   ├── explain.ts        # Topic explanation (with demo fallback)
        │   ├── translate.ts      # Translation (20 languages, with demo fallback)
        │   ├── quiz-generator.ts # Quiz generation (MCQ/TF/Short, with demo fallback)
        │   ├── career-mapping.ts # Career roadmap generation (with demo fallback)
        │   ├── study-plan.ts     # Study plan generation (with demo fallback)
        │   ├── text-to-speech.ts # TTS (Google Cloud or Web Speech API fallback)
        │   └── speech-to-text.ts # STT (OpenAI Whisper or Web Speech API fallback)
        └── personalization/
            └── index.ts          # Adaptive difficulty, weak topic ID, risk scoring, profile updates
```

---

## DATABASE SCHEMA (Prisma)

**Provider:** SQLite (via `@prisma/adapter-libsql`)

### Enums
- `Role`: STUDENT, TEACHER, ADMIN
- `Difficulty`: BEGINNER, INTERMEDIATE, ADVANCED
- `QuestionType`: MCQ, TRUE_FALSE, SHORT_ANSWER
- `LabStatus`: NOT_STARTED, IN_PROGRESS, COMPLETED

### Models

**User** (`users` table)
- `id` (cuid PK), `email` (unique), `passwordHash`, `name`, `role` (default STUDENT), `avatarUrl?`, `preferredLang` (default "en"), `isActive` (default true), `deletedAt?`, `createdAt`, `updatedAt`
- Relations: `studentProfile?`, `teacherNotes[]`, `quizAttempts[]`, `studyPlans[]`, `labSessions[]`, `createdQuizzes[]`
- Indexes: `[role]`

**Subject** (`subjects` table)
- `id`, `name` (unique), `description?`, `iconUrl?`, `isActive`, `deletedAt?`, timestamps
- Relations: `topics[]`, `quizzes[]`

**Topic** (`topics` table)
- `id`, `name`, `description?`, `difficulty` (default BEGINNER), `orderIndex`, `isActive`, `deletedAt?`, `subjectId` (FK → Subject, cascade delete)
- Unique: `[subjectId, name]`, Index: `[subjectId]`
- Relations: `quizQuestions[]`, `weakTopics[]`, `labSessions[]`

**Quiz** (`quizzes` table)
- `id`, `title`, `description?`, `difficulty`, `timeLimit?` (seconds), `isPublished`, `deletedAt?`, `subjectId` (FK → Subject), `creatorId` (FK → User)
- Indexes: `[subjectId]`, `[creatorId]`
- Relations: `questions[]`, `attempts[]`

**QuizQuestion** (`quiz_questions` table)
- `id`, `questionText`, `questionType` (default MCQ), `options` (Json – array of strings for MCQ), `correctAnswer`, `explanation?`, `points` (default 1), `orderIndex`, `quizId` (FK → Quiz, cascade), `topicId?` (FK → Topic)

**QuizAttempt** (`quiz_attempts` table)
- `id`, `score`, `maxScore`, `percentage`, `answers` (Json – `{questionId: userAnswer}`), `timeTaken?`, `completedAt?`, `userId` (FK → User, cascade), `quizId` (FK → Quiz, cascade)
- Indexes: `[userId]`, `[quizId]`, `[userId, quizId]`

**StudentProfile** (`student_profiles` table)
- `id`, `learningStyle?`, `currentDifficulty` (default BEGINNER), `totalQuizzesTaken` (default 0), `averageScore` (default 0), `streakDays` (default 0), `lastActiveAt?`, `accessibilityPrefs?` (Json), `careerInterests?` (Json), `userId` (unique FK → User, cascade)
- Relations: `weakTopics[]`

**WeakTopic** (`weak_topics` table)
- `id`, `proficiencyScore` (0-100), `attemptCount`, `profileId` (FK → StudentProfile, cascade), `topicId` (FK → Topic)
- Unique: `[profileId, topicId]`

**StudyPlan** (`study_plans` table)
- `id`, `title`, `description?`, `goals` (Json), `schedule` (Json), `isActive`, `completedAt?`, `userId` (FK → User, cascade)

**LabSession** (`lab_sessions` table)
- `id`, `experimentTitle`, `experimentData` (Json), `status` (default NOT_STARTED), `score?`, `feedback?`, `duration?` (seconds), `userId` (FK → User, cascade), `topicId?` (FK → Topic)

**TeacherNote** (`teacher_notes` table)
- `id`, `title`, `content`, `isPublic`, `deletedAt?`, `teacherId` (FK → User, cascade)

**AiCache** (`ai_cache` table)
- `id`, `cacheKey` (unique, SHA256 hash), `response`, `model`, `expiresAt`, `createdAt`
- Indexes: `[cacheKey]`, `[expiresAt]`

---

## ENVIRONMENT VARIABLES

```env
# Database (choose one)
DATABASE_URL=file:./dev.db              # Local SQLite
TURSO_DATABASE_URL=libsql://xxx.turso.io # Turso production
TURSO_AUTH_TOKEN=eyJ...                  # Turso auth token

# Auth
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d                        # Optional (default: 7d)

# AI (optional – DEMO_MODE activates if missing)
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini                # Optional (default: gpt-4o-mini)

# TTS (optional – falls back to Web Speech API)
GOOGLE_APPLICATION_CREDENTIALS=path/to/creds.json
GOOGLE_PROJECT_ID=my-project
GOOGLE_ACCESS_TOKEN=ya29...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## AUTHENTICATION SYSTEM

- **JWT-based** auth with Bearer tokens in Authorization header
- Token stored in `localStorage` on the client (`edubridge_token`)
- Password hashing with **bcryptjs** (12 salt rounds)
- Token contains: `{ userId, email, role, name }`, expires in 7 days
- Middleware (`src/lib/middleware.ts`):
  - `getTokenFromRequest()` – reads from header or cookie
  - `authenticateRequest()` – validates JWT, returns payload or 401
  - `authorizeRoles()` – checks role, returns 403 or null
  - `isAuthError()` – type guard for error responses

### Auth API Routes
- `POST /api/auth/register` – Creates user (auto-creates StudentProfile if role=STUDENT), returns `{ user, token }`
- `POST /api/auth/login` – Validates credentials, returns `{ user, token }`
- `GET /api/auth/me` – Returns authenticated user profile with studentProfile and weakTopics

---

## API ROUTES (ALL ENDPOINTS)

### Standardized Response Format
Every API returns: `{ success: boolean, data?: T, error?: string, message?: string }`

### Auth Routes
| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| POST | `/api/auth/register` | No | - | Register new user |
| POST | `/api/auth/login` | No | - | Login, get JWT |
| GET | `/api/auth/me` | Yes | Any | Get current user profile |

### Admin Routes
| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| GET | `/api/admin/users` | Yes | ADMIN | List users (paginated, filterable by role/search) |
| PATCH | `/api/admin/users` | Yes | ADMIN | Update user (toggle active, change role) |
| DELETE | `/api/admin/users?userId=` | Yes | ADMIN | Soft-delete user |

### Student Routes
| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| GET | `/api/student/dashboard` | Yes | STUDENT | Full dashboard: profile, attempts, plans, labs, weak topics, risk score, subjects |
| GET | `/api/student/quiz` | Yes | STUDENT | List published quizzes (filter by subjectId, difficulty) |
| POST | `/api/student/quiz` | Yes | STUDENT | Submit quiz attempt (auto-grades, updates profile + adaptive difficulty) |
| POST | `/api/student/career` | Yes | STUDENT | Generate AI career roadmap |
| GET | `/api/student/lab` | Yes | STUDENT | List lab sessions |
| POST | `/api/student/lab` | Yes | STUDENT | Create new lab session |
| PATCH | `/api/student/lab` | Yes | STUDENT | Update lab session (data, status, score, feedback) |
| GET | `/api/student/study-plan` | Yes | STUDENT | List study plans |
| POST | `/api/student/study-plan` | Yes | STUDENT | Generate AI study plan based on weak topics |

### Teacher Routes
| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| GET | `/api/teacher/dashboard` | Yes | TEACHER/ADMIN | Class stats, student list with risk scores, weak topic clusters, score distribution, recent quizzes |

### AI Routes
| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| POST | `/api/ai/explain` | Yes | Any | AI topic explanation (supports difficulty, language, simplify) |
| POST | `/api/ai/generate-quiz` | Yes | TEACHER/ADMIN | AI quiz generation (MCQ/TF/SHORT, configurable count) |
| POST | `/api/ai/translate` | Yes | Any | Translate text to target language |
| GET | `/api/ai/translate` | Yes | Any | List supported languages |
| POST | `/api/ai/text-to-speech` | Yes | Any | TTS (Google Cloud or Web Speech API) |
| POST | `/api/ai/speech-to-text` | Yes | Any | STT (OpenAI Whisper or Web Speech API) |

### Health Route
| Method | Route | Auth | Role | Description |
|--------|-------|------|------|-------------|
| GET | `/api/health` | No | - | System diagnostics (env check, DB, auth, validation) |

---

## VALIDATION SCHEMAS (Zod)

```typescript
registerSchema:  { email, password (min 8), name (min 2), role? (STUDENT/TEACHER/ADMIN) }
loginSchema:     { email, password }
explainSchema:   { topic (required), subject?, difficulty?, language? ("en"), simplify? (false) }
translateSchema: { text (required), targetLanguage (required), sourceLanguage? ("en") }
generateQuizSchema: { topic, subject, difficulty?, questionCount? (1-20, default 5), questionType? (MCQ/TRUE_FALSE/SHORT_ANSWER) }
ttsSchema:       { text (max 5000), language? ("en"), speed? (0.5-2.0) }
sttSchema:       { audio (base64), language? ("en") }
quizAttemptSchema: { quizId, answers (Record<string, string>), timeTaken? }
studyPlanSchema: { subjectId?, focusAreas?, durationWeeks? (1-26, default 4) }
careerMappingSchema: { interests (min 1), strengths?, currentLevel? }
labSessionSchema: { experimentTitle, topicId?, experimentData (Record) }
```

---

## AI SERVICES (DETAILED)

### OpenAI Client (`src/services/ai/openai-client.ts`)
- Exports `DEMO_MODE` boolean (true when no `OPENAI_API_KEY`)
- `chatCompletion(messages, options?)` – wraps OpenAI Chat Completions API
- Model: `gpt-4o-mini` (configurable via `OPENAI_MODEL` env)
- Throws `"DEMO_MODE"` error when no key → callers fall back to demo

### AI Cache (`src/services/ai/cache.ts`)
- `generateCacheKey(prompt, params)` – SHA256 hash
- `getCachedResponse(cacheKey)` – checks DB, respects TTL
- `setCachedResponse(cacheKey, response, model, ttlHours=24)` – upserts to `ai_cache` table

### Explain Service (`src/services/ai/explain.ts`)
- `explainTopic(input: ExplainInput)` → string (Markdown)
- **With OpenAI**: System prompt as educational tutor, audience varies by difficulty, supports language instruction, caches response
- **Demo fallback**: Returns rich Markdown with definition, key concepts, analogy, example, misconceptions

### Translate Service (`src/services/ai/translate.ts`)
- `translateText(input: TranslateInput)` → string
- **20 supported languages**: en, hi, te, ta, kn, ml, mr, bn, gu, pa, ur, es, fr, de, zh, ja, ko, ar, pt, ru
- **Demo fallback**: Returns text with language prefix and label for 9 languages (hi, te, ta, kn, ml, mr, bn, es, fr), generic for others
- `getSupportedLanguages()` → `{ code, name }[]`

### Quiz Generator (`src/services/ai/quiz-generator.ts`)
- `generateQuiz(input: GenerateQuizInput)` → `GeneratedQuiz`
- **Types**: `GeneratedQuiz { title, description, questions[] }`, `GeneratedQuestion { questionText, questionType, options, correctAnswer, explanation, points }`
- Supports MCQ (4 options A-D), TRUE_FALSE, SHORT_ANSWER
- **Demo fallback**: Returns 5 well-crafted questions per type, parameterized by topic/subject

### Career Mapping (`src/services/ai/career-mapping.ts`)
- `generateCareerRoadmap(input, studentProfile?)` → `CareerRoadmap`
- Output: 3 career paths (with matchScore, skills, gaps) + 6-month plan + recommendations
- **Demo fallback**: Full 3-career, 6-month roadmap parameterized by interests

### Study Plan (`src/services/ai/study-plan.ts`)
- `generateStudyPlan(weakTopics, subjectName?, durationWeeks?)` → `MicroStudyPlan`
- Output: title, description, goals per topic, 7-day weekly schedule, tips
- **Demo fallback**: Complete weekly schedule with activities and tips

### Text-to-Speech (`src/services/ai/text-to-speech.ts`)
- `textToSpeech(input: TtsInput)` → `TtsResult { audioContent, contentType }`
- With Google Cloud TTS: returns MP3 audio
- Fallback: returns JSON for client-side Web Speech API

### Speech-to-Text (`src/services/ai/speech-to-text.ts`)
- `speechToText(input: SttInput)` → `SttResult { text, confidence, language }`
- With OpenAI Whisper: real transcription
- Fallback: empty result for client-side Web Speech API

---

## PERSONALIZATION ENGINE (`src/services/personalization/index.ts`)

### Adaptive Difficulty
- `calculateAdaptiveDifficulty(averageScore, recentScores[])` → Difficulty
- Uses **exponential moving average** (weight 0.7) for recent scores
- Blends 60% recent + 40% overall
- Thresholds: ≥80 → ADVANCED, ≥50 → INTERMEDIATE, else BEGINNER

### Weak Topic Identification
- `identifyWeakTopics(userId)` → `{ topicId, topicName, proficiencyScore, attemptCount }[]`
- Analyzes last 20 quiz attempts
- Aggregates per-topic correct/total from questions
- Updates `weak_topics` DB table via upsert
- Returns topics with proficiency < 70%, sorted ascending

### Student Profile Update
- `updateStudentProfile(userId, quizScore, maxScore)` – called after every quiz
- Updates: running average, quiz count, adaptive difficulty, streak days, lastActiveAt
- Creates profile if doesn't exist

### Risk Score (for Teachers)
- `calculateRiskScore(userId)` → number (0-100)
- Factors: low average score (+30 if <40, +15 if <60), weak topic count (+10 each, max 30), low streak (+15 if 0), few quizzes (+10 if <3), inactivity (+15 if >7 days)

---

## FRONTEND PAGES (DETAILED)

### Landing Page (`/`)
- Hero section with EduBridge AI branding
- 6-feature grid: Accessible Learning, Multilingual Support, Adaptive Personalization, Teacher Analytics, Virtual Lab, Career Mapping
- 3 role cards: Students, Teachers, Administrators
- Footer

### Login Page (`/login`)
- Toggleable Login/Register form
- Fields: name (register only), email, password, role selector (register only, STUDENT/TEACHER)
- On success: redirects to `/dashboard` (student), `/teacher` (teacher), `/admin` (admin)
- Uses `useAuth()` context for login/register

### Student Dashboard (`/dashboard`)
- Auth-guarded (redirects to login if unauthenticated, redirects by role)
- 4 stat cards: Average Score, Quizzes Taken, Streak Days, Difficulty Level
- Focus Areas: weak topics with progress bars
- Quick Actions: links to AI Explainer, Quiz, Virtual Lab, Career Map
- Recent Quiz Results with score badges

### Quiz Page (`/quiz`)
- Lists available quizzes (from API or **built-in demo quizzes for 4 subjects**)
- Demo quizzes embedded: Physics (Newton's Laws), Biology (Cell Biology), Chemistry (Periodic Table), Mathematics (Algebra) – 5 questions each
- Quiz taking UI: question navigation, answer selection, progress bar
- Auto-grading (client-side for demo quizzes, server-side for DB quizzes)
- Results view: per-question correct/incorrect with explanations
- Attempts saved to backend (non-blocking for demo quizzes)

### AI Explainer Page (`/explain`)
- Form: Topic (required), Subject (optional), Difficulty dropdown, Language dropdown (10 languages), "Explain Like I'm 10" toggle
- Displays explanation as Markdown prose
- **Read Aloud** button (Web Speech API via accessibility context)
- **Translate** section: click any language button to translate the explanation
- Shows translated text in a highlighted box

### Virtual Lab Page (`/lab`)
- 3 built-in experiments with **HTML5 Canvas animations**:
  1. **Simple Pendulum** (Physics/Beginner) – variables: length, gravity → calculates period/frequency
  2. **Ohm's Law Circuit** (Physics/Intermediate) – variables: voltage, resistance → shows current/power with animated dots
  3. **Acid-Base Titration** (Chemistry/Intermediate) – variables: acid concentration, base added → pH & color indicator
- Each experiment: interactive sliders, real-time canvas animation, results display, step guide
- Save Results button (saves lab session to backend)

### Career Mapping Page (`/career`)
- Input: select interests (13 options), strengths (12 options), current level
- Generates `CareerRoadmap` via AI (or demo)
- Displays: 3 career paths with match scores & skill gaps, 6-month roadmap timeline, AI recommendations

### Teacher Dashboard (`/teacher`)
- Auth-guarded (TEACHER/ADMIN)
- Summary cards: Total Students, Class Average, At-Risk Students, Quizzes Created
- **Tabs**:
  - **Overview**: Weak Topic Clusters (progress bars), Recent Quizzes, At-Risk Students (highlighted red cards)
  - **Students**: Searchable table with Name, Avg Score, Quizzes, Risk Score, Weak Topics
  - **Create Quiz**: AI Quiz Generator form (subject, topic, difficulty, question count slider 3-20) with live preview of generated questions (correct answers highlighted green)

### Admin Page (`/admin`)
- Auth-guarded (ADMIN)
- System Metrics: Total Users, Total Quizzes, AI Calls Today, Cache Hit Rate
- **Tabs**:
  - **User Management**: Search + role filter, paginated table with role dropdown (live change), status badge, enable/disable button
  - **Modules**: Toggle switches for 8 platform modules (AI Explainer, Translation, Quizzes, Virtual Lab, Career Mapping, TTS, STT, Study Plans)
  - **System**: Platform health status (API, Database, AI Service, Cache), User breakdown bars

---

## NAVBAR & ACCESSIBILITY

### Navbar (`src/components/layout/navbar.tsx`)
- Sticky, blurred background
- Logo + role-based navigation links
- **Student links**: Dashboard, AI Explainer, Quizzes, Virtual Lab, Career Map
- **Teacher links**: Dashboard, Manage Quizzes
- **Admin links**: Admin Panel, Analytics
- User badge (name + role), Logout button
- Mobile hamburger menu
- **Accessibility Settings Panel** (expandable):
  - High Contrast toggle
  - Dyslexia Font toggle
  - Font Size (A, A+, A++)
  - Screen Reader toggle

### Accessibility Context (`src/context/accessibility-context.tsx`)
- Persisted in `localStorage` (`edubridge_a11y`)
- Applies CSS classes to `<html>`: `high-contrast`, `dyslexia-font`, `reduced-motion`
- Dynamic font size via `document.documentElement.style.fontSize`
- `speak(text, lang)` – Web Speech API
- `stopSpeaking()` – cancel speech

### CSS Accessibility (`globals.css`)
- **High Contrast**: black background, white text, yellow primary
- **Dyslexia Font**: OpenDyslexic/Comic Sans MS, wider letter/word spacing, 1.8 line height
- **Reduced Motion**: animation/transition duration → 0.01ms
- **Focus indicators**: 3px solid ring on `:focus-visible`

---

## SEED DATA

Run: `npx tsx prisma/seed.ts`

### Demo Users (password: `Password123!`)
| Email | Role | Extra |
|-------|------|-------|
| student@edubridge.ai | STUDENT | Has StudentProfile (avg 72%, 5 quizzes, 3-day streak, INTERMEDIATE) |
| teacher@edubridge.ai | TEACHER | – |
| admin@edubridge.ai | ADMIN | – |

### Subjects: Physics, Biology, Chemistry, Mathematics

### Topics (12 total):
- Physics: Newton's Laws (BEGINNER), Thermodynamics (INTERMEDIATE), Electromagnetism (ADVANCED)
- Biology: Cell Biology (BEGINNER), Genetics (INTERMEDIATE), Photosynthesis (BEGINNER)
- Chemistry: Periodic Table (BEGINNER), Chemical Bonding (INTERMEDIATE), Organic Chemistry (ADVANCED)
- Mathematics: Algebra (BEGINNER), Calculus (ADVANCED), Trigonometry (INTERMEDIATE)

### Sample Quizzes:
1. "Newton's Laws of Motion" – 5 MCQ questions, Physics, BEGINNER, by teacher
2. "Cell Biology Basics" – 5 MCQ questions, Biology, BEGINNER, by teacher

---

## PRISMA CONFIGURATION (v7)

### prisma.config.ts
```typescript
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    url: process.env["DATABASE_URL"] || "file:./dev.db",
  },
});
```

### Prisma Client Singleton (`src/lib/prisma.ts`)
- Uses `PrismaLibSql` adapter from `@prisma/adapter-libsql`
- URL precedence: `TURSO_DATABASE_URL` > `DATABASE_URL` > `file:./dev.db`
- Includes `TURSO_AUTH_TOKEN` if set
- Singleton pattern with `globalThis` for dev hot-reload

---

## DOCKER SETUP

### Dockerfile
- Multi-stage: deps → builder (prisma generate + next build) → runner (standalone output)
- Base: `node:20-alpine`
- Copies Prisma schema + generated client for runtime

### docker-compose.yml
- `db`: PostgreSQL 16 Alpine (port 5432), healthcheck
- `app`: Next.js app (port 3000), depends on DB healthy
- Environment: `DATABASE_URL`, `JWT_SECRET`, `OPENAI_API_KEY`

---

## NPM SCRIPTS

```bash
npm run dev          # next dev
npm run build        # prisma generate && next build
npm run start        # next start
npm run lint         # eslint
npm run seed         # npx tsx prisma/seed.ts
npm run db:reset     # prisma db push --force-reset && seed
```

---

## KEY ARCHITECTURAL PATTERNS

1. **DEMO_MODE pattern**: Every AI service checks `DEMO_MODE` (no API key) and returns rich hardcoded responses. Every AI service also wraps OpenAI calls in try/catch and falls back to demo on any error (quota, network, etc.)

2. **Standardized API responses**: All routes return `{ success, data?, error?, message? }` via helper functions.

3. **Role-based access**: Middleware enforces roles per route. Frontend redirects based on role.

4. **Adaptive learning loop**: Quiz submission → auto-grade → update student profile (running average, streak, adaptive difficulty) → identify weak topics → generate personalized study plans.

5. **Offline-first quiz system**: Quiz page embeds 4 full demo quizzes (20 questions total) that work entirely client-side without any backend.

6. **Client-side state management**: No Redux/Zustand – uses React Context (Auth + Accessibility) + component-level useState.

7. **Soft deletes**: Users and content use `deletedAt` timestamp instead of hard deletes.

8. **Canvas-based simulations**: Virtual lab uses raw HTML5 Canvas API with requestAnimationFrame for real-time physics/chemistry simulations.

---

## HOW TO RUN

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Push schema to database (creates tables)
npx prisma db push

# 4. Seed demo data
npm run seed

# 5. Start dev server
npm run dev

# Open http://localhost:3000
# Login: student@edubridge.ai / Password123!
```

### For Turso (Production):
```bash
export TURSO_DATABASE_URL=libsql://your-db.turso.io
export TURSO_AUTH_TOKEN=eyJ...
export JWT_SECRET=your-production-secret
# Optional:
export OPENAI_API_KEY=sk-...
```

---

## IMPORTANT NOTES FOR AI MODELS

1. **Prisma v7** uses `defineConfig` in `prisma.config.ts` (NOT the old `schema` field in `package.json`). The adapter pattern is: create `PrismaLibSql` adapter → pass to `new PrismaClient({ adapter })`.

2. **Next.js 16** App Router – all pages are in `src/app/`, API routes use `route.ts` with exported HTTP method functions.

3. **next.config.ts** must have `serverExternalPackages: ["@libsql/client"]` for the LibSQL adapter to work.

4. **Zod v4** is used (import from "zod", `.safeParse()` returns `{ success, data, error }`).

5. **React 19** – uses latest React features.

6. **Tailwind CSS v4** – uses `@import "tailwindcss"` syntax, `@theme inline` block for design tokens.

7. All UI components are in `src/components/ui/` using CVA (class-variance-authority) + Radix primitives.

8. The `useApi()` hook automatically attaches the JWT Bearer token from AuthContext to all API calls.

9. The seed script uses the LibSQL adapter directly (same pattern as the main prisma.ts).

10. Every frontend page handles loading states and empty states gracefully – no crashes on missing data.
