# Next Chapter

Next Chapter is a personal reading list where users save books they want to read, are reading, or have finished.
<br>
Each book can have a rating, a short note and a cover photo taken from the camera or gallery.

## Run the project

```bash
npm install
npx expo start
```

## Features

- [x] List of books (mock data)
- [x] Status filter
- [x] Book details screen
- [x] Add and edit a book
- [ ] Cover photo from the camera or gallery
- [ ] Login
- [x] Tabs for Books and Profile
- [x] Book form for adding and editing, with validation and keyboard handling
- [x] Sort order
- [ ] Extras: search, reading statistics
- [x] Light and dark theme, layout for phones and tablets
- [x] Loading and error states, pull to refresh, long press to delete
- [x] Global store with Zustand: every screen reads the same books, and changes show everywhere at once

## Form plan

The add and edit form for a book. The id, the date added and the date updated are filled in by the app, and the cover photo comes later with the camera, so they are not in the form.

| Field      | Input                                       | Keyboard                          | Rule                                                      |
| ---------- | ------------------------------------------- | --------------------------------- | --------------------------------------------------------- |
| Title      | text ("Book title")                         | `default`, capitalize words, Next | Required, not only spaces, at most 100 characters         |
| Author     | text ("Who wrote it?")                      | `default`, capitalize words, Next | Required, not only spaces, at most 60 characters          |
| Rating     | number                                      | `decimal-pad`                     | Required, a number from 0 to 5; `4,5` and `4.5` both work |
| Status     | choice: To read, Reading, Finished          | none (chips)                      | Exactly one must be selected                              |
| Add a note | switch                                      | none                              | Off at the start                                          |
| Note       | text, several lines ("What did you think?") | `default`, capitalize sentences   | When the switch is on: not empty, at most 300 characters  |

## State map

Every piece of state in the app, and whether it stays inside one screen (local) or moves into the Zustand store (global). Only data that more than one screen needs is global.

| State        | Where it is now           | What it holds                                   | Screens that need it                                   | Local or global                                 |
| ------------ | ------------------------- | ----------------------------------------------- | ------------------------------------------------------ | ----------------------------------------------- |
| `books`      | Books list (`index.tsx`)  | The array of all books                          | Books list, Book details, Add book, Edit book, Profile | **Global**                                      |
| `status`     | Books list (`index.tsx`)  | `loading`, `error` or `ready` for loading books | Books list, Book details, Edit book                    | **Global**                                      |
| `attempt`    | Books list (`index.tsx`)  | A counter that makes "Try again" load again     | Books list                                             | Removed: "Try again" calls the store's `load`   |
| `book`       | Book details (`[id].tsx`) | A copy of one book, read by its id              | Book details                                           | Removed: selected from the global `books` by id |
| `refreshing` | Books list (`index.tsx`)  | Whether the pull-to-refresh spinner is showing  | Books list                                             | Local                                           |
| `filter`     | Books list (`index.tsx`)  | The selected status chip (All, To read, ...)    | Books list                                             | Local                                           |
| `sort`       | Books list (`index.tsx`)  | The selected sort order (none, newest, rating)  | Books list                                             | Local                                           |
| `values`     | `BookForm`                | What the user is typing in the form fields      | Add book or Edit book (each form has its own)          | Local                                           |
| `submitted`  | `BookForm`                | Whether Save was pressed, so errors are shown   | Add book or Edit book                                  | Local                                           |
| `saving`     | `BookForm`                | Whether the save is still running               | Add book or Edit book                                  | Local                                           |

## Selectors

A selector like `(s) => ({ books: s.books, status: s.status })` creates a new object every time it runs, so Zustand sees a "changed" value on every check, re-renders, gets yet another new object and loops until React stops with "Maximum update depth exceeded"; `useShallow` compares the object's fields one by one, so the screen only re-renders when `books` or `status` really change.

## Screenshots

| Light mode                                 | Dark mode                                |
| ------------------------------------------ | ---------------------------------------- |
| ![Home in light mode](docs/home-light.jpg) | ![Home in dark mode](docs/home-dark.jpg) |

| Books tab                        | Profile tab                          |
| -------------------------------- | ------------------------------------ |
| ![Books tab](docs/tab-books.jpg) | ![Profile tab](docs/tab-profile.jpg) |
