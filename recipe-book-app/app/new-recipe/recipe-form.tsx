"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./recipe-form.module.css";
import { type Ingredient } from "../data/recipes.ts";

export default function RecipeForm() {
  const [tags, setTags] = useState<string[]>([""]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([{
    amount: 0,
    unit: "",
    preparation: "",
    name: "",
  }]);
  const [instructions, setInstructions] = useState<string[]>([""]);

  function addTag() {
    setTags([...tags, ""]);
  }
  function removeTag(index: number) {
    setTags(
        tags.filter((_, i) => i !== index)
    );
  }
  function updateTag(index: number, value: string) {
    const updated = [...tags];
    updated[index] = value;
    setTags(updated);
  }

  function addIngredient() {
    setIngredients([...ingredients, {
      amount: 0,
      unit: "",
      preparation: "",
      name: "",
    }]);
  }
  function removeIngredient(index: number) {
    setIngredients(
        ingredients.filter((_, i) => i !== index)
    );
  }
  function updateIngredientAmount(index: number, value: string) {
    const updated = [...ingredients];
    updated[index] = { ...updated[index], amount: value };
    setIngredients(updated);
  }
  function updateIngredientUnit(index: number, value: string) {
    const updated = [...ingredients];
    updated[index] = { ...updated[index], unit: value };
    setIngredients(updated);
  }
  function updateIngredientPreparation(index: number, value: string) {
    const updated = [...ingredients];
    updated[index] = { ...updated[index], preparation: value };
    setIngredients(updated);
  }
  function updateIngredientName(index: number, value: string) {
    const updated = [...ingredients];
    updated[index] = { ...updated[index], name: value };
    setIngredients(updated);
  }

  function addInstruction() {
    setInstructions([...instructions, ""]);
  }
  function removeInstruction(index: number) {
    setInstructions(
        instructions.filter((_, i) => i !== index)
    );
  }
  function updateInstruction(index: number, value: string) {
    const updated = [...instructions];
    updated[index] = value;
    setInstructions(updated);
  }

  return (
    <>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <section>
          <h2>Title</h2>
          <input 
            type="text" 
            name="title" 
            id="title"
          />
        </section>
        <section>
          <h2>Tags</h2>
          {tags.map((tag, index) => (
            <fieldset key={index}>
              <legend>Tag {index + 1}</legend>
              <input 
                type="text" 
                name={`tag-${index}`} 
                id={`tag-${index}`} 
                value={tag}
                onChange={(event) => updateTag(index, event.target.value)}
              />
              <button type="button" onClick={() => removeTag(index)}>
                  Remove
              </button>
            </fieldset>
          ))}
          <button type="button" onClick={addTag}>
            Add
          </button>
        </section>

        <section>
          <h2>Ingredients</h2>
          {ingredients.map((ingredient, index) => (
            <fieldset key={index}>
              <legend>Ingredient {index + 1}</legend>

              <label>Amount</label>
              <input
                type="number"
                step="any"
                name={`ingredient-amount-${index}`} 
                id={`ingredient-amount-${index}`} 
                value={ingredient.amount}
                onChange={(event) => updateIngredientAmount(index, event.target.value)}
              />

              <label>Unit</label>
              <input
                type="text"
                name={`ingredient-unit-${index}`} 
                id={`ingredient-unit-${index}`} 
                value={ingredient.unit}
                onChange={(event) => updateIngredientUnit(index, event.target.value)}
              />

              <label>Preparation</label>
              <input
                type="text"
                name={`ingredient-preparation-${index}`} 
                id={`ingredient-preparation-${index}`} 
                value={ingredient.preparation}
                onChange={(event) => updateIngredientPreparation(index, event.target.value)}
              />

              <label htmlFor="name">Name</label>
              <input
                type="text"
                name={`ingredient-name-${index}`} 
                id={`ingredient-name-${index}`} 
                value={ingredient.name}
                onChange={(event) => updateIngredientName(index, event.target.value)}
              />
              <button type="button" onClick={() => removeIngredient(index)}>
                  Remove
              </button>
            </fieldset>
          ))}
          <button type="button" onClick={addIngredient}>
            Add
          </button>
        </section>

        <section>
          <h2>Instructions</h2>
          {instructions.map((instruction, index) => (
            <fieldset key={index}>
              <legend>Instruction {index + 1}</legend>
              <input
                type="text"
                name={`instruction-${index}`} 
                id={`instruction-${index}`} 
                value={instruction}
                onChange={(event) => updateInstruction(index, event.target.value)}
              />
              <button type="button" onClick={() => removeInstruction(index)}>
                  Remove
              </button>
            </fieldset>
          ))}
          <button type="button" onClick={addInstruction}>
            Add
          </button>
        </section>

        <button type="submit" disabled>
          Save (not connected yet)
        </button>
        <Link href="/">Cancel</Link>
      </form>
    </>
  );
}
