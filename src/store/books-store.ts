import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import * as api from "@/data/api";
import type { Book } from "@/types";

export type LoadStatus = "idle" | "loading" | "error" | "ready";

type BookChanges = Partial<Omit<Book, "id">>;

type BooksState = {
  books: Book[];
  status: LoadStatus;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addBook: (book: Omit<Book, "id">) => Promise<void>;
  updateBook: (id: string, changes: BookChanges) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
};

export const useBooksStore = create<BooksState>()(
  persist(
    (set, get) => ({
      books: [],
      status: "idle",

      load: async () => {
        if (get().status === "loading") return;
        console.log("load: fetching books");
        set({ status: "loading" });
        try {
          const books = await api.fetchBooks();
          set({ books, status: "ready" });
        } catch {
          set({ status: "error" });
        }
      },

      refresh: async () => {
        try {
          const books = await api.fetchBooks();
          set({ books, status: "ready" });
        } catch {}
      },

      addBook: async (book) => {
        const saved = await api.saveBook(book);
        set((s) => ({ books: [saved, ...s.books] }));
      },

      updateBook: async (id, changes) => {
        const updated = await api.updateBook(id, changes);
        set((s) => ({
          books: s.books.map((b) => (b.id === id ? updated : b)),
        }));
      },

      deleteBook: async (id) => {
        await api.deleteBook(id);
        set((s) => ({ books: s.books.filter((b) => b.id !== id) }));
      },
    }),
    {
      name: "next-chapter-books",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ books: state.books }),
      version: 1,
    },
  ),
);

export function useBook(id: string) {
  return useBooksStore((s) => s.books.find((b) => b.id === id));
}
