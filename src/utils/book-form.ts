import type { Book, BookFormValues } from "@/types";
import { parseNumber } from "./validate";

export const emptyFormValues: BookFormValues = {
  title: "",
  author: "",
  rating: "",
  status: null,
  hasNote: false,
  note: "",
};

export function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function fromFormValues(values: BookFormValues) {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    rating: parseNumber(values.rating),
    status: values.status ?? "to-read",
    note: values.hasNote ? values.note.trim() : undefined,
    photoUri: values.photoUri,
  };
}

export function toFormValues(book: Book): BookFormValues {
  return {
    title: book.title,
    author: book.author,
    rating: String(book.rating),
    status: book.status,
    hasNote: Boolean(book.note),
    note: book.note ?? "",
    photoUri: book.photoUri,
  };
}
