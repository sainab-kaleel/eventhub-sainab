## Day 1

**Learned:** I learned that a local folder and a GitHub repo are separate things, and they are connected with `git remote`. An empty repo has no `main` branch, so the first commit has to go to `main` before I can open a PR from another branch. I set my name and email with `git config --global` so every commit carries my identity.

**Confused about:**
- Today I got the error "not a git repository". I was confused. I fixed it by using commands.

**A decision I made and why:** I pushed a small first commit to `main`, then created the branch `docs/D1-readme-journal` for the rest of my work, because a PR needs `main` to compare against. I chose "Ignore files and continue" in Vite so it wouldn't delete my README.

**Tomorrow I will:** Study semantic HTML and Git branching, read the Figma design carefully, and plan the HTML structure of the home and events list pages./ Day 2 plan

**What I expect from this month:**
I expect to build EventHub from HTML and CSS up to Next.js and understand each step. I want to explain my own code without help.

**What worries me:**
I'm worried about explaining my code at standup without AI, and about falling behind in Week 2 (JavaScript).

### Self-study notes

**1. Why vibe coding hurts**
Vibe coding means accepting AI code without understanding it. The risks are no mental model, no debugging skill, false confidence, a messy codebase, hidden security problems, and career risk. This month I build the skill to judge AI output myself.

**2. How the web works**
When I type a URL, DNS turns the domain name into an IP address. The browser sends an HTTP request to the server, the server sends back HTML, CSS and JavaScript, and the browser reads them and draws the page.

**3. How engineers work**
When I'm stuck I read the error message, try for 30 minutes, check the official docs, then ask in team chat with three things: what I'm trying to do, what I tried, and what happened.

**4.How engineers work**
 How do I ask a good question.(8main points)

 **4.Git pro book**
 

 ## Day 2
**Learned:** How to structure a page with semantic HTML.(header, nav, main, section, article, footer)
**Built:** study design notes,Created the HTML structure for the home and events list pages.
**PR:** feat/W1-02-html-structure and feat/W1-03-design-tokens 

## Day 3
**Learned:** How CSS variables (design tokens) work and why we use `rem` for font sizes.
**Built:** Created `tokens.css` and `base.css`. Tested them with a scratch file and deleted it.
**PR:** W1-03 Design Tokens-feat(styles): add design tokens and base styles-feat/W1-03-design-tokens

## Day 4

**Learned:** 
* How to use Flexbox for 1-dimensional layouts (like the inside of an event card) and CSS Grid for 2-dimensional layouts (like the events list grid and the detail page).
* How to use media queries (`@media (min-width: 768px)`) to make layouts responsive (1 column on mobile, 2-4 on desktop).
* How to use modifier classes (like `--tech` or `--urgent`) to change colors and styles for specific cards without duplicating code.

**Built:**
* W1-04: Event card styles using Flexbox and design tokens.
* W1-05: Responsive events grid using CSS Grid.
* W1-06: Event detail page two-column layout.

**A decision I made and why:** 
* Because my W1-02 and W1-03 PRs are not merged yet, I used a **Stacked PR** (based on the W1-03 branch) as suggested in the guide. I informed my mentor about this.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/6

## Day 5

**Learned:** 
* How to build an accessible booking form using correct HTML input types (`email`, `tel`, `select`) and the `required` attribute.
* How to do a mobile-first pass (writing small-screen CSS first, then using `min-width` media queries for larger screens).
* Accessibility basics: visible focus outlines, matching labels to IDs, and using SVG icons instead of emojis so they can be styled with CSS colors.

**Built:**
* W1-07: Booking form markup and styles.
* W1-08: Accessibility pass and global footer. 
* Ran the Lighthouse Accessibility audit and got a score of 94.

**A decision I made and why:** 
* I used a "Stacked PR" again for W1-07 because my previous CSS PRs are still waiting for review. I added the footer and fixed the icon colors as part of the W1-08 accessibility pass in the same PR.

## Day 6

**Learned:** 
* The difference between `let`, `const`, and `var`. (Always use `const` unless you need to reassign).
* `==` checks value, `===` checks value AND type. Always use `===`.
* A closure is a function that remembers the variables where it was created.

**Built:**
* W2-01: Created `src/utils/format.js` with `formatPrice`, `seatsLeft`, and `formatDate`. 
* Used `Intl.NumberFormat` and `Intl.DateTimeFormat` to format data properly for Sri Lanka.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/7

## Day 7

**Learned:** 
* How to use array methods: `.filter()` (keeps items that pass a test), `.map()` (transforms items), `.find()` (gets the first match), and `.reduce()` (combines items into one value).
* How to use destructuring to pull values out of objects (e.g., `const { title, city } = event`).
* Why `.filter()` is perfect for search and category logic.

**Built:**
* W2-04: Created `src/utils/filters.js`. 
* Wrote functions for `searchByTitle`, `filterByCategory`, `filterByCity`, and `filterByDateRange`.
* Created a `filterEvents` function that combines all the filters together.

**A decision I made and why:** 
* I used `.filter()` for all the search and filter functions because it returns a new array without modifying the original data (pure functions).
* I added a guard clause (`if (!searchTerm) return events;`) to return all events if the search box is empty.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/8

## Day 8

**Learned:** 
* How to create elements in JavaScript using `document.createElement()` and append them with `.append()`.
* Why using `textContent` is safer than `innerHTML` to prevent XSS attacks.
* How to use `forEach` to loop through an array and render multiple cards on the screen.

**Built:**
* Created `src/ui/render.js` to dynamically generate the event cards.
* Fixed a CSS overflow issue where the grid was cutting off the heart button on the right edge.
* Rendered all 5 mock events in a responsive grid.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/9

## Day 9

**Learned:**
* How to set up `json-server` to create a mock REST API from a `db.json` file.
* Why `fetch` doesn't throw an error on a 404 or 500 response, and why I must check `response.ok` manually.
* How to handle Loading, Error, and Success states in the UI.

**Built:**
* W2-01: Created `db.json` with 6 events and added the `npm run api` script.
* W2-02: Created `src/api/events.js` with `getEvents`, `getEvent`, and `createBooking`.
* W2-03: Updated `main.js` to fetch data from the API and show loading, error, and success states.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/10

## Day 10

**Learned:**
* How to use `URLSearchParams` to read the `?id=` from the URL.
* How to send a POST request with `fetch` and `JSON.stringify`.
* How to build a multi-step UI (form -> success page) using `createElement`.
* How to use `localStorage` to save favourites across page refreshes.

**Built:**
* W2-05: Detail page that fetches a single event by ID using the API.
* W2-06: Booking form with HTML5 validation, POST to `/bookings`, and a "You're booked!" success page with a generated booking code.
* W2-07: Favourites functionality using `localStorage` (heart toggles and persists).
* W2-08: Reviewed all files; none exceed 150 lines.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/11
            https://github.com/sainab-kaleel/eventhub-sainab/pull/12

## Day 11

**Learned:**
* The difference between React and Vanilla JS: React uses components (functions that return JSX) and a virtual DOM for efficient updates.
* JSX: HTML-like syntax inside JavaScript. It uses `className` instead of `class`, and `{}` for embedding JavaScript expressions.
* Props: data passed into a component from its parent, like function arguments. They are read-only.
* Lists: using `.map()` to render an array of components, and why each item needs a unique `key` prop.
* TypeScript basics: how to define interfaces and types for objects, and why `any` defeats the purpose of TypeScript (it disables type checking).

**Built:**
* W3-01: Set up a Vite + React + TypeScript project with ESLint and Prettier. Created the folder structure.
* W3-02: Created TypeScript types for `Event`, `Booking`, and `Filters` in `src/types/event.ts` with no `any`.
* W3-03: Built static `Header`, `EventCard`, and `EventList` components.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/13

## Day 12

**Learned:**
* React State: data a component remembers between renders, created with `useState`.
* Controlled inputs: the input's value comes from state, and `onChange` updates the state.
* Lifting state up: moving shared state to a common parent component and passing it down as props.
* Derived data: the filtered list can be calculated directly from `events` + `filters` without needing its own state.
* Why a component re-renders: when a state setter is called, React re-runs the component function to update the UI.

**Built:**
* W3-03 (continued): Built `FilterBar`, `SearchInput`, `EmptyState`, and `ErrorState` components.
* W3-05: Built a controlled `BookingForm` with validation (name, email, phone, max 4 seats), dynamic total, and a disabled submit button while sending.
* Connected the filters to `App.tsx` so the event list updates dynamically.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/14

## Day 13

**Learned:**
* How `useEffect` runs after render and how dependency arrays control when it re-runs.
* Cleanup functions prevent race conditions when filters change quickly (ignoring outdated responses).
* A custom hook (`useEvents`, `useEvent`) bundles state and effects so components stay simple.
* Why derived data (like the filtered list) should be computed during render, not stored in state via an effect.
* How to keep fetch calls inside a dedicated `services/` layer.

**Built:**
* W3-04: Created typed `services/events.ts` (`getEvents`, `getEvent`).
* Created `hooks/useEvents.ts` and `hooks/useEvent.ts` with loading, error, and empty states.
* Updated `App.tsx` to fetch real data from `json-server` and render the loading/error/empty states.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/15

## Day 14

**Learned:**
* Tailwind CSS v4 with Vite: install `tailwindcss` and `@tailwindcss/vite`, add plugin to `vite.config.ts`, and `@import "tailwindcss"` in CSS.
* `@theme` directive to define design tokens (colours, fonts, radius) as CSS variables that generate utility classes like `bg-primary-600`, `rounded-md`, `font-heading`.
* Utility-first styling vs plain CSS files.
* Responsive prefixes (`md:`, `lg:`) and state variants (`hover:`, `focus:`, `disabled:`).
* `motion-reduce:` variant for respecting `prefers-reduced-motion`.
* Building reusable components with variant props (Button primary/secondary/ghost).

**Built:**
* W3-06: Installed Tailwind v4 and moved all design tokens to `@theme`.
* Created `Button`, `Badge`, and `Input` components with typed variants.
* Migrated `Header`, `EventCard`, `EventList`, `FilterBar`, `SearchInput`, and `BookingForm` to Tailwind classes.
* Verified no inline styles remain and hover/focus/reduced-motion states match the design.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/16

## Day 15

**Learned:**
* React Router: BrowserRouter, Routes, Route, nested routes with Layout + Outlet.
* useParams to read /:id and NavLink for active link styling.
* React Context: createContext, Provider, custom hook (useFavourites) for shared state.
* Persisting context state to localStorage with useState initializer + useEffect.
* Guarding a context hook when used outside its provider.

**Built:**
* W3-07: Routing with /, /events, /events/:id, /bookings, /favourites and 404 page. Layout with Header/footer.
* W3-08: FavouritesContext with localStorage; heart toggles on EventCard; Header shows count; Favourites page lists saved titles.
* W3-09: Wrote vanilla vs React comparison note in the PR.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/17

## Day 16

**Learned:**
* Next.js App Router file-based routing: folders in `app/` become URLs, `page.tsx` creates a route, `layout.tsx` wraps pages and persists between navigations.
* Server vs client components: components are server components by default; `"use client"` is required for state, effects and event handlers. Making everything client ships more JS and loses server benefits.
* `next/link` enables client-side navigation with prefetching; `usePathname` is used for active nav styling.
* `localStorage` is not available during SSR — read it inside a lazy `useState` initializer or `useEffect` with a `typeof window` guard.
* React 19 ESLint rule `react-hooks/set-state-in-effect` and why synchronous setState inside effects can cause cascading renders.

**Built:**
* W4-01: Created Next.js 16 project (`eventhub-next`) with TypeScript, Tailwind v4, ESLint, `src/app/`.
* Moved types, lib/format, theme tokens, components, features, hooks, services, and context from Week 3.
* Added `"use client"` only where interactivity requires it.
* Root layout with Header and footer; Home page, Events placeholder, Bookings placeholder, Favourites placeholder.
* Replaced React Router with `next/link` and `usePathname`.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/18

## Day 17

**Learned:**
* Server vs Client components: server by default, can be async and fetch directly; client needs `"use client"` for state/effects/handlers.
* Route Handlers `app/api/.../route.ts` with `GET`/`POST` replace json-server.
* `searchParams` in Next.js 16 is a Promise and must be awaited.
* Functions cannot be passed from Server to Client components (not serializable).
* Validation must happen on the server too; return proper status codes (400/201).
* In-memory bookings reset on server restart.

**Built:**
* W4-02: Moved `db.json` to `data/`, created `lib/data.ts`, `GET /api/events`, `POST /api/bookings` with validation.
* W4-03: Server component `events/page.tsx` filters by URL search params; FilterBar updates URL with `useRouter`.
* Tested API JSON, filtered routes, and 201/400 booking responses.

**PR Link:** https://github.com/sainab-kaleel/eventhub-sainab/pull/19