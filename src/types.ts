export type BookStatus = "to-read" | "reading" | "finished";

export type Book = {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
  rating: number;
  coverUrl: string;
  photoUri?: string;
  note?: string;
  addedAt: string;
  updatedAt: string;
};

export type BookFormValues = {
  title: string;
  author: string;
  rating: string;
  status: BookStatus | null;
  hasNote: boolean;
  note: string;
  photoUri?: string;
};

export const statusLabels: Record<BookStatus, string> = {
  "to-read": "To read",
  reading: "Reading",
  finished: "Finished",
};
