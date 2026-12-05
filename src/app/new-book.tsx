import BookForm from "@/components/BookForm";
import { saveBook } from "@/data/api";
import type { BookFormValues } from "@/types";
import { emptyFormValues, fromFormValues, today } from "@/utils/book-form";

export default function NewBookScreen() {
  async function create(values: BookFormValues) {
    await saveBook({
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
