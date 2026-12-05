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

## Screenshots

| Light mode                                 | Dark mode                                |
| ------------------------------------------ | ---------------------------------------- |
| ![Home in light mode](docs/home-light.jpg) | ![Home in dark mode](docs/home-dark.jpg) |

| Books tab                        | Profile tab                          |
| -------------------------------- | ------------------------------------ |
| ![Books tab](docs/tab-books.jpg) | ![Profile tab](docs/tab-profile.jpg) |
