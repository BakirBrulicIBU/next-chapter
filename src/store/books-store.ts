import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { sampleBooks } from "@/data/sample-books";
import type { Book } from "@/types";

type BookChanges = Partial<Omit<Book, "id">>;

type BooksState = {
  books: Book[];
  hydrated: boolean;
  addBook: (book: Omit<Book, "id">) => void;
  updateBook: (id: string, changes: BookChanges) => void;
  deleteBook: (id: string) => void;
};

export const useBooksStore = create<BooksState>()(
  persist(
    (set) => ({
      books: sampleBooks,
      hydrated: false,

      addBook: (book) => {
        const saved: Book = { ...book, id: String(Date.now()) };
        set((s) => ({ books: [saved, ...s.books] }));
      },

      updateBook: (id, changes) => {
        set((s) => ({
          books: s.books.map((b) => (b.id === id ? { ...b, ...changes } : b)),
        }));
      },

      deleteBook: (id) => {
        set((s) => ({ books: s.books.filter((b) => b.id !== id) }));
      },
    }),
    {
      name: "next-chapter-books",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ books: state.books }),
      version: 1,
      onRehydrateStorage: () => () => {
        useBooksStore.setState({ hydrated: true });
      },
    },
  ),
);

export function useBook(id: string) {
  return useBooksStore((s) => s.books.find((b) => b.id === id));
}
