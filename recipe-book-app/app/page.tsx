import styles from "./page.module.css";
import Link from "next/link";
import { type RecipeEntry } from "./data/recipe-type";
import RecipeBrowser from "./recipe-browser";
import { getAllRecipesFromSupabase } from "./data/supabase-recipes";
import { auth0 } from "../utils/auth0/server";
import { isOwner } from "../utils/auth0/is-owner";

export const instant = false;

export default async function Home() {
  // Get all of the recipes from the database
  const recipeEntries: RecipeEntry[] = await getAllRecipesFromSupabase();

  // Get user permissions from the authenticator
  const session = await auth0.getSession();
  const isSignedIn = Boolean(session?.user);
  const isRecipeBookOwner = await isOwner();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>The Recipe Book</p>
        <h1 className={styles.heading}>Recipes</h1>
        {isRecipeBookOwner && (
          <Link className={styles.createLink} href="/new-recipe">
            Create New Recipe
          </Link>
        )}
      </header>

      <RecipeBrowser recipeEntries={recipeEntries}/>

      <footer className={styles.authFooter}>
        {
          isSignedIn ? 
          <a
            className={`${styles.authButton} ${styles.signOutButton}`}
            href="/auth/logout"
          >
            Sign Out
          </a>
          :
          <a
            className={`${styles.authButton} ${styles.signInButton}`}
            href="/auth/login?prompt=login"
          >
            Owner Sign In
          </a>
        }
      </footer>
    </main>
  );
}
