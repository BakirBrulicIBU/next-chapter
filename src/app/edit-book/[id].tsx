import { useLocalSearchParams } from "expo-router";

import BookForm from "@/components/BookForm";
import EmptyState from "@/components/EmptyState";
import { getBook, updateBook } from "@/data/api";
import type { BookFormValues } from "@/types";
import { fromFormValues, toFormValues, today } from "@/utils/book-form";

export default function EditBookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const book = getBook(id);

  async function update(values: BookFormValues) {
    await updateBook(id, { ...fromFormValues(values), updatedAt: today() });
  }

  if (!book) {
    return (
      <EmptyState
        title="Book not found"
        message="This book does not exist or was deleted."
      />
    );
  }

  return (
    <BookForm
      initialValues={toFormValues(book)}
      submitLabel="Save changes"
      onSubmit={update}
    />
  );
}
