# Job Search Platform: Product and UX Research

## Research Basis

Patterns were reviewed across current major job-search experiences:

- LinkedIn Jobs: https://www.linkedin.com/jobs
- Indeed: https://www.indeed.com
- Naukri: https://www.naukri.com

These references informed interaction patterns and information architecture, not visual copying.

## Core User Problems

1. Finding relevant jobs quickly.
2. Understanding whether a role matches the user's skills.
3. Applying without repeatedly entering the same information.
4. Tracking applications and follow-up dates.
5. Creating a useful resume.
6. Preparing for interviews and choosing career paths.

## Recommended MVP Features

### Authentication

- Email and password registration.
- Google sign-in.
- Password reset.
- Session expiry and reauthentication.

### Job Discovery

- Keyword and location search.
- Remote, hybrid, and on-site filters.
- Job type, experience level, salary, company, and posted-date filters.
- Relevant sorting and pagination.
- Job cards with company, title, location, salary, skills, and freshness.
- Search state retained when returning from job details.

### Job Details

- Full description and requirements.
- Company and location information.
- Required skills and experience.
- Salary or pay range when available.
- Save, share, apply, and report actions.
- Similar-job recommendations.

### Application Workflow

- Resume selection or upload.
- Structured profile and answer fields.
- Review before submission.
- External or in-platform application support.
- Submission confirmation and application tracking.

### Saved Jobs

- Saved-job collection.
- Status filtering.
- Remove and share actions.
- Recently viewed jobs.

### Applications Dashboard

- Applied, screening, interview, offer, rejected, and archived statuses.
- Employer and role summary.
- Applied date and next action.
- Search and status filters.

### Resume Builder

- Personal details.
- Professional summary.
- Work experience with achievements.
- Education.
- Skills.
- Projects and certifications.
- Preview and download.
- ATS-friendly template choice.
- Resume completeness and keyword guidance.

### Career Advice

- Article categories.
- Search and bookmark support.
- Interview, resume, salary, and career-change advice.
- Related articles and reading progress.

### Profile

- Profile completion.
- Career preferences.
- Skills and experience.
- Notification settings.
- Privacy and account settings.

### Admin

- Job creation and moderation.
- Employer and user management.
- Career article management.
- Report review.
- Activity and platform metrics.

## Recommended User Screens

### Public

1. Landing page
2. Job search results
3. Job details
4. Sign in
5. Registration
6. Password reset
7. Career advice listing
8. Career advice article

### Candidate

9. Candidate dashboard
10. Saved jobs
11. Applied jobs and status tracking
12. Resume builder
13. Resume preview and download
14. Profile settings
15. Job preferences
16. Notifications
17. Account and privacy settings

### Admin or Employer

18. Job management
19. Job editor
20. Application management
21. Employer profile
22. Advice article management
23. Reports and moderation
24. Analytics dashboard

## Recommended MVP Navigation

Desktop:

- Brand and global search.
- Jobs.
- Career Advice.
- Resume Builder.
- Saved Jobs.
- Applications.
- Notifications.
- User menu.

Mobile:

- Bottom navigation: Jobs, Saved, Applications, Resume, Profile.
- Filters through a bottom sheet or full-screen panel.
- Sticky primary actions for apply and save.

## Key Screen Layouts

### Landing Page

- Search bar with role or keyword and location.
- Popular searches and job categories.
- Featured or recent roles.
- Resume-builder entry point.
- Career-advice entry point.

### Jobs Screen

- Compact search and filter toolbar.
- Scrollable result list on the left.
- Selected job preview or detail panel on the right.
- Mobile layout uses a list followed by a full-screen detail page.

### Job Details

- Job title and company summary.
- Location, work mode, type, experience, and salary.
- Save and apply actions.
- Description, responsibilities, requirements, and benefits.
- Similar roles.

### Dashboard

- Application status summary.
- Next recommended action.
- Recently viewed jobs.
- Resume completeness.
- Recent career advice.

### Resume Builder

- Left-side section navigation.
- Form in the center.
- Live resume preview on the right.
- Save status and template controls.

### Application Tracking

- Status summary cards.
- Filterable table or timeline.
- Role, company, status, date, and next step columns.

## UX Principles

- Prefer functional density over decorative marketing cards.
- Keep the primary search and apply actions visible.
- Use clear status labels and accessible colors.
- Preserve search, filter, and scroll state.
- Show loading, empty, permission, and error states.
- Support keyboard navigation and visible focus.
- Use responsive layouts without hiding essential controls.
- Avoid collecting data until the user reaches the relevant workflow step.

## Suggested MVP Priority

### Phase 1

- Landing page.
- Search and filters.
- Job list and details.
- Sign in and registration.
- Saved jobs.
- Applications tracking.
- Profile.

### Phase 2

- Resume builder and preview.
- Career advice articles.
- Notifications.
- Match or skill-gap indicators.

### Phase 3

- Employer posting and application management.
- Admin moderation.
- Analytics.
- AI-assisted resume and interview guidance.

## Measurement

- Search-to-detail conversion.
- Detail-to-save conversion.
- Detail-to-apply conversion.
- Application completion rate.
- Resume completion rate.
- Search abandonment.
- Time to first application.
- Return and saved-job activity.
