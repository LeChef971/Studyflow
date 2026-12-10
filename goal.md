# StudyFlow — goal and context

## What this is

StudyFlow is a simple mobile-style app that helps students keep schoolwork in one place. The student adds subjects, adds assignments under those subjects, and sees what is still open and what is due soon.

The person building this app is learning React by typing the code themselves. Do not generate the whole app. Explain one small step, show a short piece to type, and wait until that step is visible in the browser.

## Goal

Help students organize assignments and deadlines in one place, so they can see what still needs to be done.

## Who it is for

One student, using the app on their own phone or in a narrow browser window. There are no accounts, no class groups, and no teacher view.

## What the student can do

- **Subjects (vakken):** add and manage school subjects.
- **Assignments (opdrachten):** for each subject, add an assignment with a title, a description, and a deadline. ✓
- **Status:** mark an assignment as done (afgerond) or still open (openstaand). ✓
- **Edit and delete:** change or remove an existing subject or assignment.
- **Dashboard:** one overview of open assignments and upcoming deadlines.
- **Filter and sort:** filter assignments by subject, status, or deadline.
- **Progress:** show how much of the schoolwork is finished. ✓
- **Save:** keep the data after the app is closed. ✓
- **Later, optional:** a reminder one day before a deadline.

## Screens

The layout follows one phone design, shown in two states. Copy the structure. Do not copy the colors from that picture.

![Inspiration: home screen and the add screen that opens from it](docs/inspiration.png)

**State 1 — home**

- Month at the top. ✓
- A row of days. ✓
- Today's tasks under that. ✓
- A round plus button. ✓

**State 2 — add**

- Opens from the plus button on the home screen. It is the same app, not a second app. ✓
- A form for the new item. ✓
- An X closes the form and returns to home without saving. ✓
- Save stores what was typed, then returns to home. ✓

Build state 1 first as a still screen. The switch between the two screens comes after that screen looks right.

## Data

- A **subject** has an id and a name.
- An **assignment** has an id, a subject, a title, a description, a deadline, and a status (`open` or `done`).
- The first version can keep this list in React state. Saving across a refresh (for example `localStorage`) comes after add, complete, edit, and delete work.

## Tech

- React with Vite, in `c:\Users\thoma\Studyflow`.
- Start the app with `npm run dev` and look at it in the browser (Vite’s default is `http://localhost:5173`).
- UI copy is Dutch: labels such as “Afgerond” and “markeer Afgerond”.

## Where the code is now

`src/App.jsx` is a single counter. It shows the title Studyflow, the number of items marked done, and a button that adds 1. There is no subject list, no assignment form, no dashboard, and nothing is saved yet.

## Order to build it

1. Home screen layout: month, days, today’s tasks, plus button. Static content is enough. ✓
2. A list of subjects on that screen. ✓
3. A list of assignments, each with a title and a deadline. ✓
4. Mark an assignment done, and show the count of finished work. ✓
5. Open the add screen from the plus button, then close it with X or save. ✓
6. Edit and delete a subject or an assignment. (subjects ✓)
7. Dashboard: open work and upcoming deadlines.
8. Filter and sort by subject, status, and deadline.
9. Save so a refresh does not wipe the data. ✓
10. Optional later: a reminder one day before a deadline.

## Out of scope for now

Accounts, a backend, notifications, and matching the colors from the reference image.