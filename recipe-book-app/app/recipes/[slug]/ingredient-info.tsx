"use client";
import { useState } from "react";
import { type Recipe, ingredientToString } from "../../data/recipe-type";
import styles from "./ingredient-info.module.css";

type IngredientInfoProps = {
  currentRecipe: Recipe;
};

export default function IngredientInfo({ currentRecipe }: IngredientInfoProps) {
  // Keeps track of how much to scale ingredients
  const [scale, setScale] = useState("1");

  return (
    <>
      <div className={styles.scalerBox}>
        <label htmlFor="scaler">Scale Ingredients:</label>
        <input
          className={styles.scalerInput}
          id="scaler"
          type="number"
          value={scale}
          onChange={(event) => setScale(event.target.value)}
        />
        <span className={styles.multiplier}>×</span>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Ingredients
        </h2>
        <ul className={styles.ingredientList}>
          {currentRecipe.ingredients.map((ingredient) => (
            <li key={ingredient.name}>
              {Number(scale) === 0 ? ( 
                ingredientToString(ingredient, 1)
              ) : (
                ingredientToString(ingredient, Number(scale))
              )
              }
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
