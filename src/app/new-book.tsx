import BookForm from "@/components/BookForm";
import { useBooksStore } from "@/store/books-store";
import type { BookFormValues } from "@/types";
import { emptyFormValues, fromFormValues, today } from "@/utils/book-form";

export default function NewBookScreen() {
  const addBook = useBooksStore((s) => s.addBook);

  async function create(values: BookFormValues) {
    await addBook({
      ...fromFormValues(values),
      coverUrl: `https://picsum.photos/seed/${Date.now()}/600/400`,
      addedAt: today(),
      updatedAt: today(),
    });
  }

  return (
    <BookForm
      initialValues={emptyFormValues}
      submitLabel="Save book"
      onSubmit={create}
    />
  );
}
