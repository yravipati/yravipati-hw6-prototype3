# User Flow Visualization

## 🎯 Complete User Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER STARTS                             │
│                   (After HarvardKey Login)                      │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    ONBOARDING WELCOME                           │
│                                                                 │
│  ╔═══════════════════════════════════════════════════════════╗ │
│  ║        Welcome to Eventus                                 ║ │
│  ║        Let's personalize your experience                  ║ │
│  ╚═══════════════════════════════════════════════════════════╝ │
│                                                                 │
│  Progress: [████░░░░░░░░░░░░░░░░░░░░] 25% Complete            │
│  Step 1 of 4                                                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   STEP 1: CAREER INTERESTS                      │
│                                                                 │
│  Select the industries and roles that interest you:            │
│                                                                 │
│  Tech                                                          │
│  ☑ Software Engineering                                        │
│  ☐ Product Management                                          │
│  ☑ Data Science                                                │
│  ☐ UX/UI Design                                                │
│                                                                 │
│  Finance                                                       │
│  ☐ Investment Banking                                          │
│  ☐ Private Equity                                              │
│                                                                 │
│  [...20+ options across multiple categories...]               │
│                                                                 │
│  Validation: ✓ At least 1 selected                            │
│                                                                 │
│  [Back (disabled)] ─────────────────────────────────── [Next →]│
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                     STEP 2: YOUR SKILLS                         │
│                                                                 │
│  Progress: [████████████░░░░░░░░] 50% Complete                 │
│  Step 2 of 4                                                   │
│                                                                 │
│  Add your skills:                                              │
│  ┌────────────────────────────────────────┐                    │
│  │ Type a skill and press Enter...        │ [+ Add]           │
│  └────────────────────────────────────────┘                    │
│                                                                 │
│  Selected Skills:                                              │
│  ╔══════╗ ╔════════════╗ ╔═══════════╗                        │
│  ║Python║ ║JavaScript ✕║ ║Leadership✕║                        │
│  ╚══════╝ ╚════════════╝ ╚═══════════╝                        │
│                                                                 │
│  Technical Skills (suggestions):                               │
│  [Python*] [JavaScript*] [Java] [C++] [SQL] [R]               │
│  [Machine Learning] [Data Analysis] [Web Development]          │
│  (* = already selected)                                        │
│                                                                 │
│  Soft Skills (suggestions):                                    │
│  [Leadership*] [Communication] [Public Speaking]               │
│  [Teamwork] [Project Management] [Critical Thinking]           │
│                                                                 │
│  Validation: ✓ At least 1 skill added                         │
│                                                                 │
│  [← Back] ─────────────────────────────────────────── [Next →]│
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                     STEP 3: CLASS YEAR                          │
│                                                                 │
│  Progress: [████████████████████░░] 75% Complete               │
│  Step 3 of 4                                                   │
│                                                                 │
│  What is your current class year?                             │
│                                                                 │
│  ┌──────────────────────────────────────┐                      │
│  │ Select your class year            ▼ │                      │
│  └──────────────────────────────────────┘                      │
│                                                                 │
│  Options:                                                      │
│    • Freshman                                                  │
│    • Sophomore                                                 │
│    • Junior        ← Selected                                 │
│    • Senior                                                    │
│    • Graduate                                                  │
│                                                                 │
│  Validation: ✓ Class year selected                            │
│                                                                 │
│  [← Back] ─────────────────────────────────────────── [Next →]│
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   STEP 4: PRIMARY GOALS                         │
│                                                                 │
│  Progress: [████████████████████████████] 100% Complete        │
│  Step 4 of 4                                                   │
│                                                                 │
│  What are you looking to achieve?                             │
│  (Select one or more)                                          │
│                                                                 │
│  ☑ Internship                                                  │
│  ☐ Full-time job                                               │
│  ☑ Networking                                                  │
│  ☐ Career exploration                                          │
│  ☑ Skill development                                           │
│                                                                 │
│  Validation: ✓ At least 1 goal selected                       │
│                                                                 │
│  [← Back] ───────────────────────────────── [Complete Profile]│
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                    [Submit to API]
                             │
                             ▼
                    POST /api/user/profile
                    {
                      careerInterests: [...],
                      skills: [...],
                      classYear: "Junior",
                      primaryGoals: [...]
                    }
                             │
                             ▼
                    [Store in Database]
                             │
                             ▼
                    [Generate User ID]
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    CONFIRMATION PAGE                            │
│                                                                 │
│                          ✓                                      │
│                         ╱ ╲                                     │
│                        ╱   ╲                                    │
│                       ●─────●                                   │
│                                                                 │
│              Profile Created Successfully!                      │
│                                                                 │
│  Thank you for completing your profile. We'll use this         │
│  information to provide personalized event recommendations.    │
│                                                                 │
│  ┌──────────────────────────────────────────────────────┐      │
│  │              Your Profile Summary                     │      │
│  │                                                       │      │
│  │  Career Interests:                                   │      │
│  │  • Tech - Software Engineering                       │      │
│  │  • Tech - Data Science                               │      │
│  │                                                       │      │
│  │  Skills:                                             │      │
│  │  Python, JavaScript, Leadership                      │      │
│  │                                                       │      │
│  │  Class Year: Junior                                  │      │
│  │                                                       │      │
│  │  Primary Goals:                                      │      │
│  │  Internship, Networking, Skill development           │      │
│  │                                                       │      │
│  │  User ID: a3f2c8d1-4b5e-6789-0abc-def123456789      │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                 │
│  [📤 Continue to Resume Upload] [↻ Start Over]                │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                ┌────────────┴────────────┐
                │                         │
                ▼                         ▼
    [Resume Upload Page]        [Return to Survey]
    (Not in this prototype)     (Fresh start)
```

---

## 🔄 State Flow Diagram

```
                    ┌──────────────┐
                    │   App Start  │
                    └──────┬───────┘
                           │
                           ▼
                    ┌──────────────┐
                    │  currentStep │
                    │      = 1     │
                    └──────┬───────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
    [Career         [Skills State]    [Class Year
    Interests       • skills: []       State]
    State]          • currentSkill     • classYear: ""
    • careerInt...  • suggestions
    
                           │
                           ▼
                    [Primary Goals
                     State]
                    • primaryGoals[]
                           │
                           ▼
                  ┌────────────────┐
                  │   Validation   │
                  │   Per Step     │
                  └────────┬───────┘
                           │
                    ┌──────┴──────┐
                    │             │
                    ▼             ▼
              [Valid]        [Invalid]
                │               │
                ▼               ▼
         [Next Step]      [Show Error]
                │          [Stay on Step]
                ▼
         [Step 4 Done?]
                │
         ┌──────┴──────┐
         │             │
         ▼             ▼
       [No]          [Yes]
    [Next Step]   [Submit API]
                       │
                       ▼
                 [API Success?]
                       │
                ┌──────┴──────┐
                │             │
                ▼             ▼
             [Yes]         [No]
         [Navigate to]  [Show Error]
         [Confirmation] [Allow Retry]
```

---

## 🔀 Navigation Flow

```
Step 1 ←→ Step 2 ←→ Step 3 ←→ Step 4 → Confirmation
  │         │         │         │            │
  ↓         ↓         ↓         ↓            ↓
[Back]    [Back]    [Back]    [Back]    [Start Over]
[Next]    [Next]    [Next]   [Submit]   [Resume →]

Rules:
• Back button disabled on Step 1
• Next button validates current step
• Submit button on Step 4 calls API
• Data persists when navigating back/forward
• Progress bar updates with each step
```

---

## 📊 Data Flow

```
User Input → Component State → Validation → API → Database → Confirmation
    │              │               │         │        │           │
    ▼              ▼               ▼         ▼        ▼           ▼
[Checkbox]    [useState]      [if/else]  [POST]  [INSERT]  [Display]
[Dropdown]    [Arrays]        [Errors]   [JSON]  [SQLite]  [Summary]
[Input]       [Strings]       [Messages] [Axios] [Table]   [Redirect]
[Button]      [Booleans]      [Blocks]   [CORS]  [Persist] [Next Step]
```

---

## 🎨 UI Component Hierarchy

```
App
└── Router
    ├── Route: "/"
    │   └── OnboardingSurvey
    │       ├── ProgressBar
    │       ├── Step 1: Career Interests
    │       │   ├── Label (per category)
    │       │   └── Checkbox[] (per option)
    │       ├── Step 2: Skills
    │       │   ├── Input (custom entry)
    │       │   ├── Button (add skill)
    │       │   ├── TagGroup
    │       │   │   └── Tag[] (dismissible)
    │       │   └── Suggestion Buttons
    │       │       ├── Technical Skills Grid
    │       │       └── Soft Skills Grid
    │       ├── Step 3: Class Year
    │       │   └── Dropdown
    │       │       └── Option[] (5 years)
    │       ├── Step 4: Primary Goals
    │       │   └── Checkbox[] (5 goals)
    │       ├── MessageBar (errors)
    │       └── Navigation Buttons
    │           ├── Button (Back)
    │           └── Button (Next/Submit + Spinner)
    │
    └── Route: "/confirmation"
        └── ConfirmationPage
            ├── Success Icon
            ├── Title & Message
            ├── Profile Summary Card
            │   ├── Career Interests
            │   ├── Skills
            │   ├── Class Year
            │   ├── Goals
            │   └── User ID
            └── Action Buttons
                ├── Continue to Resume
                └── Start Over
```

---

## 🔄 Error Handling Flow

```
                   [User Action]
                        │
                        ▼
                  [Validation]
                        │
            ┌───────────┴───────────┐
            │                       │
            ▼                       ▼
        [Valid]                 [Invalid]
            │                       │
            ▼                       ▼
      [Continue]            [Set Error State]
            │                       │
            ▼                       ▼
      [Next Step]          [Render MessageBar]
                                    │
                                    ▼
                           [User Fixes Input]
                                    │
                                    ▼
                           [Error Clears]
                                    │
                                    ▼
                              [Try Again]
```

### Error Scenarios

1. **Empty Career Interests**
   ```
   User clicks Next → Validation fails → Error: "Please select at least one career interest"
   → User selects interest → Error clears → Can proceed
   ```

2. **Empty Skills**
   ```
   User clicks Next → Validation fails → Error: "Please add at least one skill"
   → User adds skill → Error clears → Can proceed
   ```

3. **No Class Year**
   ```
   User clicks Next → Validation fails → Error: "Please select your class year"
   → User selects year → Error clears → Can proceed
   ```

4. **No Goals**
   ```
   User clicks Submit → Validation fails → Error: "Please select at least one primary goal"
   → User selects goal → Error clears → Can submit
   ```

5. **API Failure**
   ```
   User clicks Submit → API fails → Error: "Failed to create profile. Please try again."
   → Loading stops → User can retry → Success → Navigate
   ```

---

## 📱 Responsive Flow

### Desktop (>768px)
```
┌─────────────────────────────────────────────┐
│  [Header - Full Width]                      │
│                                             │
│  [Progress Bar - Full Width]                │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │                                       │ │
│  │  [Step Content]                       │ │
│  │  - Wide layout                        │ │
│  │  - Multi-column grids                 │ │
│  │  - Side-by-side elements              │ │
│  │                                       │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  [Back]                            [Next] │ │
└─────────────────────────────────────────────┘
```

### Mobile (<768px)
```
┌──────────────────────┐
│  [Header - Compact]  │
│                      │
│  [Progress Bar]      │
│                      │
│  [Step Content]      │
│  - Single column     │
│  - Stacked elements  │
│  - Larger touch      │
│    targets           │
│                      │
│  [Back]              │
│  [Next]              │
└──────────────────────┘
```

---

## ⏱️ Time Estimates

```
Step 1: Career Interests     ─────── 30-45 seconds
   │ (Scan categories, select 2-5 interests)
   │
   ▼
Step 2: Skills              ─────── 45-60 seconds
   │ (Add 3-5 skills, use suggestions)
   │
   ▼
Step 3: Class Year          ─────── 10-15 seconds
   │ (Quick dropdown selection)
   │
   ▼
Step 4: Primary Goals       ─────── 20-30 seconds
   │ (Select 1-3 goals)
   │
   ▼
Review & Submit            ─────── 10-15 seconds
   │
   ▼
Total Time: 2-3 minutes ✓
```

---

## 🎯 Success Paths

### Happy Path (100% Success)
```
Start → Step 1 (valid) → Step 2 (valid) → Step 3 (valid) → Step 4 (valid) 
→ API Success → Confirmation → Next Feature
```

### Recovery Path (Error → Success)
```
Start → Step 1 (invalid) → Error → Fix → Step 1 (valid) → Step 2... 
→ Continue normally → Success
```

### Revision Path (Back Navigation)
```
Start → Step 1 → Step 2 → Step 3 → Back → Step 2 (edit) → Step 3 
→ Step 4 → Success
```

### Abandon Path (Not Implemented)
```
Start → Step 1 → Step 2 → [User leaves] → [Data lost]
Note: Future enhancement could save draft
```

---

## 🔐 Security Flow (Future)

```
[HarvardKey Login] → [Get Auth Token] → [Start Survey] → [Token in Header]
→ [API Validates Token] → [Store with User ID] → [Success]
```

Currently: Authentication mocked for prototype

---

**This flow represents the complete user journey through the Eventus onboarding survey prototype.**

