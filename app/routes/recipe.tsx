import type { Route } from "../+types/root";

export default function RecipePage({ params }: Route.ComponentProps) {
  const id = +params.recipeId;
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return "Recipe not found";
  }
  return (
    <article>
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>
    </article>
  );
}
