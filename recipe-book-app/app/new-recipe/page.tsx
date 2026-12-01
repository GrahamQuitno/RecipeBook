import { notFound } from "next/navigation";
import { isOwner } from "../../utils/auth0/is-owner";
import RecipeForm from "./recipe-form.tsx";

export const instant = false;

export default async function NewRecipePage() {
  // Currently only the owner can create new recipes
  if (!(await isOwner())) {
    notFound();
  }

  return (
    <main>
      <RecipeForm />
    </main>
  );
}
