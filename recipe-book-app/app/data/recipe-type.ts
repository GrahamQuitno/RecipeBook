export type Ingredient = {
  amount: number;
  unit?: string;
  name: string;
  preparation?: string;
};

export function ingredientToString(ingredient: Ingredient, scale: number): string{
  if (ingredient.preparation === undefined && ingredient.unit === undefined) {
    return `${ingredient.amount * scale} ${ingredient.name}`;
  } else if (ingredient.preparation === undefined) {
    return `${ingredient.amount * scale} ${ingredient.unit} ${ingredient.name}`;
  } else if (ingredient.unit === undefined) {
    return `${ingredient.amount * scale} ${ingredient.preparation} ${ingredient.name}`;
  }
  return `${ingredient.amount * scale} ${ingredient.unit} ${ingredient.preparation} ${ingredient.name}`;
}

export type Recipe = {
  title: string;
  tags: string[];
  ingredients: Ingredient[];
  instructions: string[];
  photoUrl?: string | null;
  photoAlt?: string | null;
};

export type RecipeEntry = [slug: string, recipe: Recipe];
