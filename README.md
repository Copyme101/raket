# Raket

A mobile app that connects job posters with short-term/part-time job seekers. Capstone project.

## Structure

```
raket/
  app/                  expo-router routes (thin - screens compose hooks + components, no business logic)
    (auth)/              login, signup - redirects to (tabs) if already signed in
    (tabs)/               home feed, search, profile - the three bottom-nav destinations
    post.tsx               create a job or worker post
    messages.tsx            conversation list
    chat/[id].tsx            one conversation
    profile/[id].tsx         viewing someone else's profile
    results/jobs.tsx          job search results
    results/workers.tsx        worker search results
  src/
    theme/theme.ts          design tokens: color, spacing, radius, typography
    components/
      ui/                    generic building blocks (Button, Input, Card, TopBar, BottomNav, ...)
      feed/                   PostCard, ActivityFeed - the job/worker-post card and its list wrapper
      chat/                   MessageBubble, ApplicationCard, HireStatusMessage
      profile/                SkillsEditor, AvailabilityGrid, ScheduleBuilder, ProfileHeader, ReviewsList
    api/                    one thin client per backend domain, all through a shared apiRequest()
    hooks/                   one hook per screen's data/business logic (useFeed, useChat, useSearch, ...)
    context/AuthContext.tsx   shared session state (avoids every screen re-fetching /me)
    types/                   shared TypeScript interfaces
    utils/format.ts           getTimeAgo, formatSchedule
  backend/                see backend/README.md
  constants/config.ts      API_BASE - point this at your machine's LAN IP when developing
```

## Setup

```bash
npm install
npx expo start
```

Then in a separate terminal, follow `backend/README.md` to run the API.

## Notes

- `android/` and `.expo/` are not checked in - they're generated locally with `npx expo prebuild` / `npx expo start` and are gitignored.
- Update `constants/config.ts` with your machine's LAN IP before running on a physical device or emulator.
