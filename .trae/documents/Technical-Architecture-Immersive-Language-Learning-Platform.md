## 1. Architecture Design
```mermaid
flowchart TB
  subgraph FE["Frontend (Web)"]
    A["React SPA"] --> B["UI (Pages + Components)"]
    B --> C["State (Query Cache + Local Store)"]
    B --> D["i18n (Translations + Locale)"]
    B --> E["Media (Audio Player/Recorder)"]
  end

  subgraph BE["Backend API"]
    F["API Server"] --> G["Auth (Sessions/JWT)"]
    F --> H["Learning Engine (Progress + SRS + Recommendations)"]
    F --> I["Community (Posts + Reactions + Moderation)"]
  end

  subgraph DATA["Data"]
    J["SQL Database (SQLite for MVP)"]
    K["Object Storage (optional later)"]
  end

  A -->|HTTPS| F
  G --> J
  H --> J
  I --> J
  E -->|Upload audio (optional later)| K
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- i18n: i18next + react-i18next (or equivalent), translation JSON per locale
- Audio: Web Audio API + MediaRecorder (browser-native); store recordings locally for MVP, optional upload later
- Backend: Node.js + Express@4 (REST API)
- Auth: JWT access tokens (short-lived) + refresh token (httpOnly cookie) or server sessions (MVP choice documented in implementation)
- Database: SQLite (MVP), designed to migrate to PostgreSQL later
- Deployment (later): Docker containers, reverse proxy (nginx), CDN for static assets

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Marketing home + language selector |
| /auth/login | Login |
| /auth/register | Register |
| /onboarding | Target language, goals, placement |
| /app | App shell redirect |
| /app/dashboard | Today plan + progress overview |
| /app/courses | Course catalog by level |
| /app/courses/:courseId | Course details, units, lessons |
| /app/lesson/:lessonId | Lesson Player (activities) |
| /app/community | Community feed |
| /app/community/:postId | Post detail |
| /app/profile | Profile + achievements |
| /app/settings | Settings + language preferences |

## 4. API Definitions (if backend exists)

### 4.1 Auth
**POST /api/auth/register**
```ts
export type RegisterRequest = {
  email: string
  password: string
  uiLocale: string
  targetLanguage: string
}

export type RegisterResponse = {
  userId: string
}
```

**POST /api/auth/login**
```ts
export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  userId: string
  accessToken: string
  expiresInSeconds: number
}
```

**POST /api/auth/refresh**
```ts
export type RefreshResponse = {
  accessToken: string
  expiresInSeconds: number
}
```

### 4.2 Courses & Lessons
**GET /api/languages**
```ts
export type LanguageDto = {
  code: string
  name: string
  nativeName: string
}
```

**GET /api/courses?targetLanguage=ja&level=A1**
```ts
export type CourseSummaryDto = {
  id: string
  targetLanguage: string
  level: string
  title: string
  description: string
  unitCount: number
  lessonCount: number
}
```

**GET /api/lessons/:lessonId**
```ts
export type LessonActivity =
  | { kind: "vocab_srs"; prompt: string; answer: string; audioUrl?: string }
  | { kind: "grammar_cloze"; sentence: string; blanks: Array<{ id: string; answer: string }> }
  | { kind: "listening"; audioUrl: string; questions: Array<{ id: string; prompt: string; choices: string[]; answerIndex: number }> }
  | { kind: "shadowing"; audioUrl: string; transcript: string }

export type LessonDto = {
  id: string
  title: string
  targetLanguage: string
  level: string
  activities: LessonActivity[]
}
```

### 4.3 Progress, SRS, Recommendations
**POST /api/progress/lesson-complete**
```ts
export type LessonCompleteRequest = {
  lessonId: string
  results: Array<{
    activityKind: string
    score: number
    durationSeconds: number
  }>
}
```

**GET /api/progress/summary**
```ts
export type ProgressSummaryDto = {
  streakDays: number
  xpTotal: number
  levelProgressPercent: number
  reviewDueCount: number
  weakSkillTags: string[]
}
```

**GET /api/recommendations/today**
```ts
export type TodayPlanDto = {
  items: Array<
    | { kind: "review"; cardId: string; estimatedSeconds: number }
    | { kind: "lesson"; lessonId: string; estimatedSeconds: number }
    | { kind: "listening"; lessonId: string; estimatedSeconds: number }
    | { kind: "shadowing"; lessonId: string; estimatedSeconds: number }
  >
}
```

### 4.4 Community
**GET /api/community/posts?targetLanguage=ko**
```ts
export type CommunityPostDto = {
  id: string
  authorId: string
  targetLanguage: string
  level?: string
  title: string
  body: string
  likeCount: number
  replyCount: number
  createdAt: string
}
```

**POST /api/community/posts**
```ts
export type CreatePostRequest = {
  targetLanguage: string
  level?: string
  title: string
  body: string
}
```

## 5. Server Architecture Diagram (if backend exists)
```mermaid
flowchart LR
  A["Routes (Express)"] --> B["Controller"]
  B --> C["Service"]
  C --> D["Repository"]
  D --> E["SQLite"]
  C --> F["Recommendation Engine"]
  C --> G["SRS Scheduler"]
```

## 6. Data Model (if applicable)
### 6.1 Data Model Definition
```mermaid
erDiagram
  USERS ||--o{ USER_PREFERENCES : has
  USERS ||--o{ PROGRESS_EVENTS : logs
  USERS ||--o{ SRS_CARDS : studies
  USERS ||--o{ COMMUNITY_POSTS : writes
  COMMUNITY_POSTS ||--o{ COMMUNITY_REPLIES : has

  COURSES ||--o{ UNITS : contains
  UNITS ||--o{ LESSONS : contains
  LESSONS ||--o{ LESSON_ACTIVITIES : contains

  USERS {
    string id
    string email
    string password_hash
    string created_at
  }
  USER_PREFERENCES {
    string user_id
    string ui_locale
    string target_language
    string goal
    int daily_minutes
  }
  COURSES {
    string id
    string target_language
    string level
    string title
  }
  LESSONS {
    string id
    string course_id
    string level
    string title
  }
  LESSON_ACTIVITIES {
    string id
    string lesson_id
    string kind
    string payload_json
  }
  PROGRESS_EVENTS {
    string id
    string user_id
    string type
    string ref_id
    int score
    int duration_seconds
    string created_at
  }
  SRS_CARDS {
    string id
    string user_id
    string prompt
    string answer
    int ease
    string due_at
  }
  COMMUNITY_POSTS {
    string id
    string author_id
    string target_language
    string title
    string body
    string created_at
  }
  COMMUNITY_REPLIES {
    string id
    string post_id
    string author_id
    string body
    string created_at
  }
```

### 6.2 Data Definition Language
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE user_preferences (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  ui_locale TEXT NOT NULL,
  target_language TEXT NOT NULL,
  goal TEXT,
  daily_minutes INTEGER NOT NULL DEFAULT 15
);

CREATE TABLE courses (
  id TEXT PRIMARY KEY,
  target_language TEXT NOT NULL,
  level TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT
);

CREATE TABLE units (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE lessons (
  id TEXT PRIMARY KEY,
  unit_id TEXT NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  level TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE lesson_activities (
  id TEXT PRIMARY KEY,
  lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  payload_json TEXT NOT NULL
);

CREATE TABLE progress_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  ref_id TEXT,
  score INTEGER NOT NULL DEFAULT 0,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE srs_cards (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  prompt TEXT NOT NULL,
  answer TEXT NOT NULL,
  ease INTEGER NOT NULL DEFAULT 250,
  due_at TEXT NOT NULL
);

CREATE TABLE community_posts (
  id TEXT PRIMARY KEY,
  author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_language TEXT NOT NULL,
  level TEXT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE community_replies (
  id TEXT PRIMARY KEY,
  post_id TEXT NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
  author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);
```
