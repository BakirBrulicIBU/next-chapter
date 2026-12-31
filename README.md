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
- [x] Cover photo from the camera or gallery, with the camera permission asked on tap, a refusal handled, and the photo saved on the device
- [ ] Login
- [x] Tabs for Books and Profile
- [x] Book form for adding and editing, with validation and keyboard handling
- [x] Sort order
- [ ] Extras: search, reading statistics
- [x] Light and dark theme, layout for phones and tablets
- [x] Loading spinner while the saved books are read, long press to delete
- [x] Global store with Zustand: every screen reads the same books, and changes show everywhere at once
- [x] Data saved on the device: books are kept with Zustand persist and AsyncStorage and survive a restart, with a reset button on the About screen
- [x] Haptic feedback: the phone vibrates when a book is saved or the form has errors

## Form plan

The add and edit form for a book. The id, the date added and the date updated are filled in by the app, so they are not in the form. The cover photo is optional and has no rule; it is described under "Device feature".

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

## Saved on the device

The books store is saved on the device with Zustand's `persist` and AsyncStorage, under the key `next-chapter-books`. Only data the user created or chose is saved; everything that can be worked out again or only matters for a moment is not.

| State                        | Saved?  | Why                                                                                     |
| ---------------------------- | ------- | --------------------------------------------------------------------------------------- |
| `books`                      | **Yes** | The user's own data: every book they added, with its status, rating, note and photo     |
| `hydrated`                   | No      | A loading flag: it must start as `false` on every start, until the saved books are read |
| `status`                     | No      | Removed: there is no server to load from, `hydrated` replaces it                        |
| `refreshing`                 | No      | A loading flag, and pull to refresh is removed with the fake server                     |
| `filter`                     | No      | Only for the Books list; it starts at "All" every time                                  |
| `sort`                       | No      | Only for the Books list; it starts unsorted every time                                  |
| Filtered and sorted list     | No      | Derived: worked out from `books`, `filter` and `sort` on every render                   |
| Profile totals               | No      | Derived: counted from `books`, so they always match the saved books                     |
| `values`                     | No      | Only for one form, and thrown away when the form closes                                 |
| `submitted`, `saving`        | No      | Flags that only matter while one form is open                                           |
| Store actions (`addBook`...) | No      | Functions, not data: they come from the code on every start                             |

## Device feature

**Feature:** a cover photo for each book, with `expo-image-picker`.

**What the user does with it:** in the add and edit book form, the user taps "Camera" to take a picture of the book, or "Gallery" to choose a picture they already have. The photo is then shown on the book's card and on its details screen. It is optional, so a book can be saved without it.

| Button  | Permission | Why                                                                                                       |
| ------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| Camera  | Camera     | The app opens the camera, so the user has to allow it first. The app asks only when the button is tapped. |
| Gallery | None       | The system's photo picker gives the app only the one photo the user chose, not the whole library.         |

If the user refuses the camera, the form shows a short message and everything else still works. When the system no longer asks, the app offers to open the phone's settings.

## Selectors

A selector like `(s) => ({ books: s.books, status: s.status })` creates a new object every time it runs, so Zustand sees a "changed" value on every check, re-renders, gets yet another new object and loops until React stops with "Maximum update depth exceeded"; `useShallow` compares the object's fields one by one, so the screen only re-renders when `books` or `status` really change.

## Screenshots

| Light mode                                 | Dark mode                                |
| ------------------------------------------ | ---------------------------------------- |
| ![Home in light mode](docs/home-light.jpg) | ![Home in dark mode](docs/home-dark.jpg) |

| Books tab                        | Profile tab                          |
| -------------------------------- | ------------------------------------ |
| ![Books tab](docs/tab-books.jpg) | ![Profile tab](docs/tab-profile.jpg) |
