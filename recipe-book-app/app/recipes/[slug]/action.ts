"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isOwner } from "../../../utils/auth0/is-owner";
import { createSupabaseAdminClient } from "../../../utils/supabase/admin";

export async function deleteRecipe(slug: string, _formData: FormData) {
  if (!(await isOwner())) {
    throw new Error("Unauthorized");
  }

  const supabase = createSupabaseAdminClient();

  const { data: recipe, error: lookupError } = await supabase
    .from("recipes")
    .select("id, photo_path")
    .eq("slug", slug)
    .maybeSingle();

  if (lookupError) {
    throw new Error(`Could not find recipe: ${lookupError.message}`);
  }

  if (!recipe) {
    redirect("/");
  }

  const { error: deleteError } = await supabase
    .from("recipes")
    .delete()
    .eq("id", recipe.id);

  if (deleteError) {
    throw new Error(`Could not delete recipe: ${deleteError.message}`);
  }

  if (recipe.photo_path) {
    const { error: photoError } = await supabase.storage
      .from("recipe-photos")
      .remove([recipe.photo_path]);

    if (photoError) {
      // The recipe is deleted; this photo may need cleanup later.
      console.error("Could not remove the recipe photo:", photoError);
    }
  }

  revalidatePath("/");
  revalidatePath(`/recipes/${slug}`);
  redirect("/");
}