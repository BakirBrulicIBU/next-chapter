import type { Book } from "@/types";
import { books } from "./books";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchBooks(
  options: { fail?: boolean } = {},
): Promise<Book[]> {
  await wait(800);
  if (options.fail) throw new Error("Could not load books");
  return [...books];
}

export function getBook(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export async function saveBook(book: Omit<Book, "id">): Promise<Book> {
  await wait(600);
  const saved: Book = { ...book, id: String(Date.now()) };
  books.unshift(saved);
  return saved;
}

export async function updateBook(
  id: string,
  changes: Partial<Omit<Book, "id">>,
): Promise<Book> {
  await wait(600);
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) throw new Error("Book not found");
  const updated: Book = { ...books[index], ...changes };
  books[index] = updated;
  return updated;
}

export async function deleteBook(id: string): Promise<void> {
  await wait(600);
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) throw new Error("Book not found");
  books.splice(index, 1);
}
