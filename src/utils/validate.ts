import type { BookFormValues } from "@/types";

export type BookFormErrors = Partial<Record<keyof BookFormValues, string>>;

export function parseNumber(text: string): number {
  return Number(text.trim().replace(",", "."));
}

export function validateBook(values: BookFormValues): BookFormErrors {
  const errors: BookFormErrors = {};

  const title = values.title.trim();
  if (title === "") {
    errors.title = "Title is required";
  } else if (title.length > 100) {
    errors.title = "Title can be at most 100 characters";
  }

  const author = values.author.trim();
  if (author === "") {
    errors.author = "Author is required";
  } else if (author.length > 60) {
    errors.author = "Author can be at most 60 characters";
  }

  const rating = parseNumber(values.rating);
  if (values.rating.trim() === "") {
    errors.rating = "Rating is required";
  } else if (!Number.isFinite(rating)) {
    errors.rating = "Rating must be a number, for example 4,5";
  } else if (rating < 0) {
    errors.rating = "Rating can't be negative";
  } else if (rating > 5) {
    errors.rating = "Rating can be at most 5";
  }

  if (values.status === null) {
    errors.status = "Choose a status";
  }

  if (values.hasNote) {
    const note = values.note.trim();
    if (note === "") {
      errors.note = "Write a note or turn the switch off";
    } else if (note.length > 300) {
      errors.note = "Note can be at most 300 characters";
    }
  }

  return errors;
}
