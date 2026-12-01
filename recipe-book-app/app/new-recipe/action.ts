"use server";

import { isOwner } from "../../utils/auth0/is-owner";
import { randomUUID } from "node:crypto";
import { createSupabaseAdminClient } from "../../utils/supabase/admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function getIndexes(formData: FormData, pattern: RegExp): number[] {
  const indexes = new Set<number>();

  for (const key of formData.keys()) {
    const match = pattern.exec(key);
    if (match) {
      indexes.add(Number(match[1]));
    }
  }

  return [...indexes].sort((a, b) => a - b);
}

function getText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function createRecipe(formData: FormData) {
  // Server Actions can be called directly, so check ownership here.
  if (!(await isOwner())) {
    throw new Error("Unauthorized");
  }

  const title = formData.get("title");

  if (typeof title !== "string") {
    throw new Error("Missing recipe title.");
  }

  const tags = getIndexes(formData, /^tag-(\d+)$/)
    .map((index) => getText(formData, `tag-${index}`))
    .filter(Boolean);

  const ingredients = getIndexes(
    formData,
    /^ingredient-(?:amount|unit|preparation|name)-(\d+)$/,
  ).map((index) => ({
    amount: Number(getText(formData, `ingredient-amount-${index}`)),
    unit: getText(formData, `ingredient-unit-${index}`),
    preparation: getText(formData, `ingredient-preparation-${index}`),
    name: getText(formData, `ingredient-name-${index}`),
  }));

  const instructions = getIndexes(formData, /^instruction-(\d+)$/)
    .map((index) => getText(formData, `instruction-${index}`))
    .filter(Boolean);

  const supabase = createSupabaseAdminClient();
  const recipeId = randomUUID();
  const now = new Date().toISOString();
  const cleanTitle = title.trim();
  const slug = cleanTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const { error } = await supabase.from("recipes").insert({
    id: recipeId,
    slug,
    title: cleanTitle,
    created_at: now,
    updated_at: now,
  });

  if (error) {
    throw new Error(`Could not create recipe: ${error.message}`);
  }

  const ingredientRows = ingredients.map((ingredient, index) => ({
    recipe_id: recipeId,
    sort_order: index + 1,
    amount: ingredient.amount,
    unit: ingredient.unit || null,
    name: ingredient.name,
    preparation: ingredient.preparation || null,
  }));

  if (ingredientRows.length > 0) {
    const { error: ingredientsError } = await supabase
      .from("ingredients")
      .insert(ingredientRows);

    if (ingredientsError) {
      throw new Error(`Could not save ingredients: ${ingredientsError.message}`);
    }
  }

  const instructionRows = instructions.map((instruction, index) => ({
    recipe_id: recipeId,
    sort_order: index + 1,
    instruction,
  }));

  if (instructionRows.length > 0) {
    const { error: instructionsError } = await supabase
      .from("instructions")
      .insert(instructionRows);

    if (instructionsError) {
      throw new Error(`Could not save instructions: ${instructionsError.message}`);
    }
  }

  const uniqueTagNames = [...new Set(tags)];

  if (uniqueTagNames.length > 0) {
    const { data: tagRows, error: tagsError } = await supabase
      .from("tags")
      .upsert(
        uniqueTagNames.map((name) => ({ name })),
        { onConflict: "name" },
      )
      .select("id");

    if (tagsError) {
      throw new Error(`Could not save tags: ${tagsError.message}`);
    }

    const recipeTagRows = tagRows.map((tag) => ({
      recipe_id: recipeId,
      tag_id: tag.id,
    }));

    const { error: recipeTagsError } = await supabase
      .from("recipe_tags")
      .insert(recipeTagRows);

    if (recipeTagsError) {
      throw new Error(`Could not link tags to recipe: ${recipeTagsError.message}`);
    }
  }

  revalidatePath("/");
  revalidatePath(`/recipes/${slug}`);
  redirect(`/recipes/${slug}`);
}
