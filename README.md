# Employee Journey

A responsive employee onboarding front-end prototype that centralizes resources, personalized task checklists and individual progress.

**HTML · CSS · Vanilla JavaScript (ES modules) · localStorage · Node.js tests**

## Features

- Switch between two fictional employee profiles, each with role-specific tasks.
- Track Day 1, Week 1 and Month 1 milestones.
- Mark tasks complete, undo completion and filter by status.
- Progress updates instantly and is persisted separately for each profile.
- View benefits, IT and team resources in accessible native dialogs.
- Responsive layout, keyboard controls and reduced dependencies.

## Run

Python 3 or another local static HTTP server, plus a modern browser.

```bash
python -m http.server 8000
```

Open http://localhost:8000. Try Alex (engineering) and Jules (analytics) to see distinct checklists. Completing a task for one profile does not affect the other. Reloading preserves state in that browser.

## Test

```bash
node --test tests/*.test.mjs
```

The domain model is separate from the DOM so assignment, progress, invalid task filtering and toggling can be tested independently.

## Structure

- `model.mjs`: fictional profiles, tasks, resources and pure domain logic.
- `app.mjs`: interaction, screen rendering and local persistence.
- `index.html` and `style.css`: responsive and accessible interface.

## Scope

Inspired by the general challenge of employee integration, not by proprietary company software. This is a client-side demonstration with fictional profiles; profile selection is not authentication. No personal or confidential data is collected or transmitted. A production portal would require a secure backend, identity management, access control and a centralized content management process.

**Portfolio note:** independent learning project for Mariana Bernardes, initially developed with AI assistance for review and practice. No employer data or code is used.

**PT-BR:** portal de onboarding responsivo com tarefas personalizadas, recursos centralizados e acompanhamento do progresso.
