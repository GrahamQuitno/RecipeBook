"use client";

import { useFormStatus } from "react-dom";
import { deleteRecipe } from "./action";
import styles from "./page.module.css";

function DeleteButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className={styles.deleteButton}
      type="submit"
      disabled={pending}
    >
      {pending ? "Deleting…" : "Delete recipe"}
    </button>
  );
}

export default function DeleteRecipeForm({slug, title,}: {
  slug: string;
  title: string;
}) {
  const action = deleteRecipe.bind(null, slug);

  return (
    <form
      action={action}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Delete "${title}"? This cannot be undone.`,
        );

        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <DeleteButton />
    </form>
  );
}
