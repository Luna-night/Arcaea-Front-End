## 1. Product Overview
An immersive, multi-language online education platform that helps learners build real-world language ability through structured levels, interactive practice, and community motivation.
- Purpose: deliver guided learning (leveled courses), high-frequency interactive practice, and measurable progress toward proficiency goals.
- Value: higher retention via habit loops (streaks, achievements), better outcomes via personalized learning paths, and stronger motivation via community incentives.

## 2. Core Features

### 2.1 User Roles (if applicable)
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Learner | Email/password, OAuth (optional later) | Browse courses, learn lessons, track progress, join community |
| Moderator | Admin-created | Moderate community posts/replies, review reports |
| Admin | Admin-created | Manage courses/lessons, manage users, manage achievements/rules |

### 2.2 Feature Module
1. **Marketing / Home**: product overview, supported languages, sample lesson preview, pricing placeholder (optional), call-to-action.
2. **Auth**: registration, login, forgot password, email verification (phase 2).
3. **Onboarding & Placement**: choose target language, goal, time budget; quick level assessment to recommend a starting level.
4. **Leveled Course System**: levels (e.g., Beginner → Intermediate → Advanced; or CEFR-style A1–C2), units, lessons, skill focus tags.
5. **Lesson Player (Interactive Modules)**:
   - Vocabulary memorization (SRS flashcards, typing, multiple choice, image/audio prompts)
   - Grammar exercises (cloze, reordering, transformation, error correction)
   - Oral shadowing (listen → record → compare; rhythm cues; self-rating; optional ASR scoring in later phase)
   - Listening training (graded audio, dictation, comprehension questions, playback speed control)
6. **Learning Progress Tracking**: XP, mastery by skill, level completion %, streak, time spent, weak points, review queue.
7. **Personalized Recommendations**: next lesson suggestions, review scheduling, “focus areas” based on performance and goals.
8. **Community & Incentives**: posts (questions, tips), lesson-linked discussion threads, likes, replies, challenges, badges, leaderboards.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home | Language selector | Switch UI language (English/Japanese/Korean/others) with persistent preference |
| Home | Course highlights | Show levels, sample units, testimonials placeholder |
| Auth | Register/Login | Email + password with validation, secure session handling |
| Onboarding | Goal setup | Select target language, level, goal, daily minutes; placement quiz |
| Dashboard | Today plan | Personalized “Today” queue: new lesson + review + listening/shadowing |
| Dashboard | Progress summary | Streak, XP, level progress, skill radar, weak topics |
| Courses | Level catalog | Browse levels/units/lessons; filters by skill, topic, duration |
| Lesson Player | Module router | Same lesson can include multiple activities in sequence |
| Lesson Player | Vocabulary (SRS) | Card flips, audio playback, recall grading, review scheduling |
| Lesson Player | Grammar | Interactive exercises with immediate feedback and explanations |
| Lesson Player | Shadowing | Audio player, record button, waveform, A/B playback, self-score |
| Lesson Player | Listening | Audio + transcript reveal, dictation mode, comprehension quiz |
| Community | Feed | Post list, tags by language/level, trending challenges |
| Community | Post details | Replies, like, report, award “helpful” points |
| Profile | Achievements | Badges, milestones, certificates by level completion |
| Settings | Preferences | UI language, target language(s), notifications, privacy |
| Admin (optional MVP+) | Course editor | CRUD for levels/units/lessons/activities |

## 3. Core Process
Main user flows:
1) User registers/logs in, chooses target language and goals, and takes an optional placement quiz.
2) The platform recommends a starting level and a daily learning plan combining new content and spaced review.
3) User completes interactive lesson modules (vocab/grammar/listening/shadowing) and receives immediate feedback.
4) Progress updates in real time (XP, mastery, streaks). Weak areas feed into recommendations and review scheduling.
5) User participates in community discussions and challenges to earn achievements and incentives.

```mermaid
flowchart TD
  A["Visitor"] --> B["Home"]
  B --> C["Register / Login"]
  C --> D["Onboarding: choose target language & goals"]
  D --> E["Placement (optional)"]
  E --> F["Recommended level & daily plan"]
  F --> G["Lesson Player"]
  G --> H["Vocabulary SRS"]
  G --> I["Grammar practice"]
  G --> J["Listening training"]
  G --> K["Oral shadowing (record)"]
  H --> L["Progress update"]
  I --> L
  J --> L
  K --> L
  L --> M["Recommendations & review queue"]
  L --> N["Achievements & streaks"]
  N --> O["Community challenges"]
  O --> P["Community posts & replies"]
  P --> M
```

## 4. User Interface Design
### 4.1 Design Style
- Aesthetic direction: “Studio Classroom” — editorial typography + subtle grid + language-script accents; feels like a premium learning studio rather than a generic dashboard.
- Colors: deep ink background accents with warm paper surfaces; level color-coding (Beginner/Intermediate/Advanced) for instant orientation.
- Buttons: soft-square with crisp outlines; primary actions high-contrast; micro-motion on press and completion.
- Typography: distinctive display font for headings + highly readable body font; strong hierarchy; careful treatment for CJK characters.
- Layout: desktop-first with a left course nav in learning contexts, top nav in marketing/community; content cards with “workbench” feel.
- Icon style: minimal line icons + a small set of consistent achievement glyphs.

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Dashboard | Today plan | Split panel: plan queue + quick start; animated “streak” chip; progress ring |
| Courses | Level catalog | Level map/timeline with color coding; filters; lesson duration chips |
| Lesson Player | Activity steps | Stepper, timer optional, completion animation, inline feedback panel |
| Lesson Player | Shadowing | Waveform, record state, playback toggles, self-rating slider |
| Community | Feed | Post cards with tags (language/level), challenge banner, leaderboard widget |
| Profile | Achievements | Badge grid, milestone timeline, shareable certificate preview |

### 4.3 Responsiveness
- Desktop-first layouts with responsive breakpoints for tablets and mobile.
- Mobile: bottom navigation for key sections; Lesson Player uses single-column stacked activities; large tap targets; offline-friendly caching in later phase.

### 4.4 3D Scene Guidance (if applicable)
Not applicable for MVP.
