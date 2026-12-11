import { create } from "zustand";

import { fetchBooks } from "@/data/api";
import type { Book } from "@/types";

export type LoadStatus = "idle" | "loading" | "error" | "ready";

type BooksState = {
  books: Book[];
  status: LoadStatus;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
};

export const useBooksStore = create<BooksState>()((set, get) => ({
  books: [],
  status: "idle",

  load: async () => {
    if (get().status === "loading") return;
    console.log("load: fetching books");
    set({ status: "loading" });
    try {
      const books = await fetchBooks();
      set({ books, status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },

  refresh: async () => {
    try {
      const books = await fetchBooks();
      set({ books, status: "ready" });
    } catch {}
  },
}));
