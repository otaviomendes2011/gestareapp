import { Clock, Users, Heart } from 'lucide-react';
import { Recipe } from '@/types';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { Card, CardContent } from './card';

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
  compact?: boolean;
}

export function RecipeCard({ recipe, onClick, compact = false }: RecipeCardProps) {
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.includes(recipe.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(recipe.id);
  };

  if (compact) {
    return (
      <Card 
        className="cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
        onClick={onClick}
      >
        <div className="relative h-24 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <span className="text-3xl">🍽️</span>
          <button 
            onClick={handleFavorite}
            className="absolute top-2 right-2 p-1 rounded-full bg-card/80 backdrop-blur-sm"
          >
            <Heart className={cn("w-4 h-4", isFavorite ? "fill-primary text-primary" : "text-muted-foreground")} />
          </button>
        </div>
        <CardContent className="p-3">
          <h4 className="font-medium text-sm line-clamp-2">{recipe.title}</h4>
          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{recipe.prepTime}</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-200 overflow-hidden"
      onClick={onClick}
    >
      <div className="relative h-36 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
        <span className="text-5xl">🍽️</span>
        <button 
          onClick={handleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-card/90 backdrop-blur-sm shadow-sm"
        >
          <Heart className={cn("w-5 h-5", isFavorite ? "fill-primary text-primary" : "text-muted-foreground")} />
        </button>
        <div className="absolute bottom-3 left-3 flex gap-1">
          {recipe.tags.slice(0, 2).map(tag => (
            <span key={tag} className="px-2 py-0.5 text-xs rounded-full bg-card/90 text-foreground">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground line-clamp-1">{recipe.title}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{recipe.description}</p>
        <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.prepTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servings} porções</span>
          </div>
          <span className="ml-auto text-primary font-medium">{recipe.calories} kcal</span>
        </div>
      </CardContent>
    </Card>
  );
}
