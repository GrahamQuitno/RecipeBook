import { useState } from "react";
import styles from "./search.module.css";
import { type RecipeEntry } from "./data/recipe-type";

function filterByTitleKeywords(recipeEntries: RecipeEntry[], query: string): RecipeEntry[] {
  const keywords = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (keywords.length === 0) {
    return recipeEntries;
  }

  return recipeEntries.filter(([, recipe]) =>
    keywords.every((keyword) =>
      recipe.title.toLowerCase().includes(keyword)
    )
  );
}

function filterByTags(recipeEntries: RecipeEntry[], selectedTags: string[]): RecipeEntry[] {
  if (selectedTags.length === 0) {
    return recipeEntries;
  }
  return recipeEntries.filter(([, recipe]) =>
    selectedTags.every((tag) => recipe.tags.includes(tag))
  );
}

function filterByIncludeIngredients(recipeEntries: RecipeEntry[], selectedInclude: string[]): RecipeEntry[] {
  if (selectedInclude.length === 0) {
    return recipeEntries;
  }
  return recipeEntries.filter(([, recipe]) =>
    selectedInclude.every((ingredient) => recipe.ingredients.some(recipeIngredient => recipeIngredient.name === ingredient))
  );
}

function filterByExcludeIngredients(recipeEntries: RecipeEntry[], selectedExclude: string[]): RecipeEntry[] {
  if (selectedExclude.length === 0) {
    return recipeEntries;
  }
  return recipeEntries.filter(([, recipe]) =>
    selectedExclude.every((ingredient) => recipe.ingredients.every(recipeIngredient => recipeIngredient.name !== ingredient))
  );
}

type SearchProps = {
  recipeEntries: RecipeEntry[];
  filterRecipes: (newRecipes: RecipeEntry[]) => void;
};

export default function Search({ recipeEntries, filterRecipes }: SearchProps) {
  // Get the list of tags and ingredients from the recipe list
  const allTags = [
    ...new Set(recipeEntries.flatMap(([, recipe]) => recipe.tags)),
  ];
  const allIngredients = [
    ...new Set(
      recipeEntries.flatMap(([, recipe]) =>
        recipe.ingredients.map((ingredient) => ingredient.name)
      )
    ),
  ];

  const [query, setQuery] = useState("");

  const [tagQuery, setTagQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const [includeQuery, setIncludeQuery] = useState("");
  const [excludeQuery, setExcludeQuery] = useState("");
  const [selectedInclude, setSelectedInclude] = useState<string[]>([]);
  const [selectedExclude, setSelectedExclude] = useState<string[]>([]);

  // These are the tags that match what is in the text input for finding certain tags
  const visibleTags = allTags.filter((tag) =>
    tag.toLowerCase().includes(tagQuery.trim().toLowerCase())
  );
  const visibleIncludeIngredients = allIngredients.filter((ingredient) =>
    ingredient.toLowerCase().includes(includeQuery.trim().toLowerCase())
  );
  const visibleExcludeIngredients = allIngredients.filter((ingredient) =>
    ingredient.toLowerCase().includes(excludeQuery.trim().toLowerCase())
  );

  // Find the recipes that match the filters
  const matchingByTitle = filterByTitleKeywords(recipeEntries, query);
  const matchingByTag = filterByTags(matchingByTitle, selectedTags);
  const matchingByIncludeIngredients = filterByIncludeIngredients(matchingByTag, selectedInclude);
  const matchingByExcludeIngredients = filterByExcludeIngredients(matchingByIncludeIngredients, selectedExclude);
  const matchingRecipes = matchingByExcludeIngredients;

  return (
    <>
      <form className={styles.searchForm}
        onSubmit={(event) => {
          event.preventDefault();
          filterRecipes(matchingRecipes);
      }}>
        <h1>Search Filters</h1>

        <h2>Title Keywords</h2>
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. chocolate chip cookies"
        />

        <h2>Tags</h2>
        <details>
          <summary>
            {selectedTags.length === 0 ? (
              <p>None</p>
            ) : (
              <ul>
                {selectedTags.map((tag) => (
                  <li key={tag}>
                    {tag}{" "}
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTags((currentTags) =>
                          currentTags.filter((currentTag) => currentTag !== tag)
                        )
                      }
                    >
                      <span>×</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </summary>
          <input
            type="search"
            value={tagQuery}
            onChange={(event) => setTagQuery(event.target.value)}
            placeholder="Find tags to select"
          />
          <fieldset>
            {visibleTags.map((tag) => (
              <label key={tag} className={styles.tagCheckbox}>
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag)}
                  onChange={() =>
                    setSelectedTags((currentTags) =>
                      currentTags.includes(tag)
                        ? currentTags.filter((currentTag) => currentTag !== tag)
                        : [...currentTags, tag]
                    )
                  }
                />
                {tag}
              </label>
            ))}
          </fieldset>
        </details>

        <h2>Included Ingredients</h2>
        <details>
          <summary>
            {selectedInclude.length === 0 ? (
              <p>None</p>
            ) : (
              <ul>
                {selectedInclude.map((ingredient) => (
                  <li key={ingredient}>
                    {ingredient}{" "}
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedInclude((currentIngredients) =>
                          currentIngredients.filter((currentIngredient) => currentIngredient !== ingredient)
                        )
                      }
                    >
                      <span>×</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </summary>
          <input
            type="search"
            value={includeQuery}
            onChange={(event) => setIncludeQuery(event.target.value)}
            placeholder="Find ingredients to select"
          />
          <fieldset>
            {visibleIncludeIngredients.map((ingredient) => (
              <label key={ingredient} className={styles.tagCheckbox}>
                <input
                  type="checkbox"
                  checked={selectedInclude.includes(ingredient)}
                  onChange={() =>
                    setSelectedInclude((currentIngredients) =>
                      currentIngredients.includes(ingredient)
                        ? currentIngredients.filter((currentIngredient) => currentIngredient !== ingredient)
                        : [...currentIngredients, ingredient]
                    )
                  }
                />
                {ingredient}
              </label>
            ))}
          </fieldset>
        </details>

        <h2>Excluded Ingredients</h2>
        <details>
          <summary>
            {selectedExclude.length === 0 ? (
              <p>None</p>
            ) : (
              <ul>
                {selectedExclude.map((ingredient) => (
                  <li key={ingredient}>
                    {ingredient}{" "}
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedExclude((currentIngredients) =>
                          currentIngredients.filter((currentIngredient) => currentIngredient !== ingredient)
                        )
                      }
                    >
                      <span>×</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </summary>
          <input
            type="search"
            value={excludeQuery}
            onChange={(event) => setExcludeQuery(event.target.value)}
            placeholder="Find ingredients to select"
          />
          <fieldset>
            {visibleExcludeIngredients.map((ingredient) => (
              <label key={ingredient} className={styles.tagCheckbox}>
                <input
                  type="checkbox"
                  checked={selectedExclude.includes(ingredient)}
                  onChange={() =>
                    setSelectedExclude((currentIngredients) =>
                      currentIngredients.includes(ingredient)
                        ? currentIngredients.filter((currentIngredient) => currentIngredient !== ingredient)
                        : [...currentIngredients, ingredient]
                    )
                  }
                />
                {ingredient}
              </label>
            ))}
          </fieldset>
        </details>

        <button type="submit">Search</button>
      </form>
    </>
  );
}
