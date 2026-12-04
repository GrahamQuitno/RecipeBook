import { notFound } from "next/navigation";
import styles from "./page.module.css";
import Link from "next/link";
import IngredientInfo from "./ingredient-info";
import { getRecipeFromSupabase } from "../../data/supabase-recipes";
import { auth0 } from "../../../utils/auth0/server";
import { createSupabaseServerClient } from "../../../utils/supabase/server";
import Image from "next/image";
import { isOwner } from "../../../utils/auth0/is-owner";
import DeleteRecipeForm from "./delete-recipe-form";

export const instant = false;

export async function generateStaticParams() {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.from("recipes").select("slug");

  if (error) {
    throw new Error(`Could not load recipe slugs: ${error.message}`);
  }

  return data;
}

type RecipePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function RecipePage({ params }: RecipePageProps) {
  // Get the recipe using the URL info
  const { slug } = await params;
  const currentRecipe = await getRecipeFromSupabase(slug);
  if (!currentRecipe) {
    notFound();
  }

  // Get permissions from the authenticator
  const session = await auth0.getSession();
  const isSignedIn = Boolean(session?.user);
  const isRecipeBookOwner = await isOwner();

  return (
    <main className={styles.page}>
      <article className={styles.container}>
        <header className={styles.header}>
          <Link prefetch={false} className={styles.backLink} href="/">← All recipes</Link>
          <p className={styles.eyebrow}>The Recipe Book</p>
          <h1 className={styles.title}>{currentRecipe.title}</h1>
          {isRecipeBookOwner && (
            <div className={styles.ownerActions}>
              <DeleteRecipeForm slug={slug} title={currentRecipe.title} />
            </div>
          )}
          <ul className={styles.tags}>
            {currentRecipe.tags.map(tag => (
              <li className={styles.tag} key={tag}>{tag}</li>
            ))}
          </ul>
        </header>

        <IngredientInfo currentRecipe={currentRecipe}/>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Instructions
          </h2>
          <ol className={styles.instructionList}>
            {currentRecipe.instructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ol>
        </section>

        {currentRecipe.photoUrl ? (
          <div className={styles.photoFrame}>
            <Image
              src={currentRecipe.photoUrl}
              alt={currentRecipe.photoAlt ?? currentRecipe.title}
              fill
              sizes="(max-width: 42rem) 100vw, 42rem"
              className={styles.recipePhoto}
            />
          </div>
        ) : (
          <div className={styles.photoPlaceholder}>
            Photo coming soon
          </div>
        )}
      </article>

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
