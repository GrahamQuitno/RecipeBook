"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import styles from "./recipe-form.module.css";
import { type Ingredient } from "../data/recipe-type";
import { createRecipe } from "./action";
import { useFormStatus } from "react-dom";

type IngredientInput = {
  amount: string;
  unit: string;
  preparation: string;
  name: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className={styles.submitButton}
      type="submit"
      disabled={pending}
    >
      {pending ? "Saving…" : "Submit"}
    </button>
  );
}

export default function RecipeForm() {
  const [tags, setTags] = useState<string[]>([""]);
  const [ingredients, setIngredients] = useState<IngredientInput[]>([{
    amount: "",
    unit: "",
    preparation: "",
    name: "",
  }]);
  const [instructions, setInstructions] = useState<string[]>([""]);

  const formRef = useRef<HTMLFormElement>(null);

  function clearForm() {
    formRef.current?.reset();
    setTags([""]);
    setIngredients([{ amount: "", unit: "", preparation: "", name: "" }]);
    setInstructions([""]);
  }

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
      amount: "",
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

  const MAX_PHOTO_SIZE = 800 * 1024; // 800 KB

  const [photoSize, setPhotoSize] = useState<number | null>(null);
  const [photoTooLarge, setPhotoTooLarge] = useState(false);

  function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null;

    setPhotoSize(file?.size ?? null);
    setPhotoTooLarge(file !== null && file.size > MAX_PHOTO_SIZE);
  }

  return (
    <>
      <form ref={formRef} action={createRecipe} className={styles.form}>
        <section>
          <h2>Title</h2>
          <input 
            type="text" 
            name="title" 
            id="title"
            placeholder="e.g. Chocolate Chip Cookies"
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
                placeholder="e.g. Baking"
              />
              <button type="button" onClick={() => removeTag(index)}>
                  Remove
              </button>
            </fieldset>
          ))}
          <button className={styles.addButton} type="button" onClick={addTag}>
            Add
          </button>
        </section>

        <section>
          <h2>Ingredients</h2>
          {ingredients.map((ingredient, index) => (
            <fieldset key={index}>
              <legend>Ingredient {index + 1}</legend>

              <label htmlFor={`ingredient-amount-${index}`}>Amount</label>
              <input
                type="number"
                step="any"
                name={`ingredient-amount-${index}`} 
                id={`ingredient-amount-${index}`} 
                value={ingredient.amount}
                onChange={(event) => updateIngredientAmount(index, event.target.value)}
                placeholder="e.g. 0.5"
              />

              <label htmlFor={`ingredient-unit-${index}`}>Unit</label>
              <input
                type="text"
                name={`ingredient-unit-${index}`} 
                id={`ingredient-unit-${index}`} 
                value={ingredient.unit}
                onChange={(event) => updateIngredientUnit(index, event.target.value)}
                placeholder="e.g. cups"
              />

              <label htmlFor={`ingredient-preparation-${index}`}>Preparation</label>
              <input
                type="text"
                name={`ingredient-preparation-${index}`} 
                id={`ingredient-preparation-${index}`} 
                value={ingredient.preparation}
                onChange={(event) => updateIngredientPreparation(index, event.target.value)}
                placeholder="e.g. melted"
              />

              <label htmlFor={`ingredient-name-${index}`}>Name</label>
              <input
                type="text"
                name={`ingredient-name-${index}`} 
                id={`ingredient-name-${index}`} 
                value={ingredient.name}
                onChange={(event) => updateIngredientName(index, event.target.value)}
                placeholder="e.g. butter"
              />
              <button type="button" onClick={() => removeIngredient(index)}>
                  Remove
              </button>
            </fieldset>
          ))}
          <button className={styles.addButton} type="button" onClick={addIngredient}>
            Add
          </button>
        </section>

        <section>
          <h2>Instructions</h2>
          {instructions.map((instruction, index) => (
            <fieldset key={index}>
              <legend>Instruction {index + 1}</legend>
              <textarea
                type="text"
                name={`instruction-${index}`} 
                id={`instruction-${index}`} 
                value={instruction}
                onChange={(event) => updateInstruction(index, event.target.value)}
                placeholder="e.g. Preheat the oven to 350˚F (180˚C)."
              />
              <button type="button" onClick={() => removeInstruction(index)}>
                  Remove
              </button>
            </fieldset>
          ))}
          <button className={styles.addButton} type="button" onClick={addInstruction}>
            Add
          </button>
        </section>

        <section>
          <h2>Photo</h2>

          <label htmlFor="photo">Recipe photo</label>
          <input
            id="photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoChange}
          />

          <p>
            Maximum file size: 800 KB.
          </p>
          {photoSize !== null && (
            <p>{`Selected file: ${(photoSize / 1024).toFixed(1)} KB.`}</p>
          )}

          {photoTooLarge && (
            <p className={styles.fileTooLarge}>This file is too large. Choose an image that is 800 KB or smaller.</p>
          )}

          <label htmlFor="photoAlt">Photo description</label>
          <textarea
            id="photoAlt"
            name="photoAlt"
            type="text"
            placeholder="e.g. A plate full of chocolate chip cookies."
          />
        </section>

        <SubmitButton />
        <Link href="/" onClick={clearForm}>Cancel</Link>
      </form>
    </>
  );
}
