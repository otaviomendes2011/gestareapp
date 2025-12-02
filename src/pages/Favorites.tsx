import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { useApp } from '@/context/AppContext';
import { recipes } from '@/data/recipes';
import { RecipeCard } from '@/components/ui/recipe-card';
import { Heart } from 'lucide-react';

export default function Favorites() {
  const navigate = useNavigate();
  const { favorites } = useApp();

  const favoriteRecipes = recipes.filter(r => favorites.includes(r.id));

  return (
    <PageLayout>
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Favoritos</h1>
          <p className="text-muted-foreground mt-1">
            {favoriteRecipes.length} receitas salvas
          </p>
        </header>

        {favoriteRecipes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {favoriteRecipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => navigate(`/recipe/${recipe.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <Heart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Nenhum favorito ainda</h2>
            <p className="text-muted-foreground mt-2 max-w-xs mx-auto">
              Toque no coração das receitas para salvá-las aqui
            </p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
