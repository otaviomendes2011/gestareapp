import { useParams, useNavigate } from 'react-router-dom';
import { recipes } from '@/data/recipes';
import { useApp } from '@/context/AppContext';
import { PageLayout } from '@/components/layout/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Heart, Clock, Users, ShoppingCart, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, addToShoppingList } = useApp();
  
  const recipe = recipes.find(r => r.id === id);
  
  if (!recipe) {
    return (
      <PageLayout showNav={false}>
        <div className="flex items-center justify-center min-h-screen">
          <p>Receita não encontrada</p>
        </div>
      </PageLayout>
    );
  }

  const isFavorite = favorites.includes(recipe.id);

  const handleAddToShopping = () => {
    addToShoppingList(recipe.ingredients);
    navigate('/shopping');
  };

  return (
    <PageLayout showNav={false}>
      <div className="min-h-screen">
        {/* Header Image */}
        <div className="relative h-64 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <span className="text-8xl">🍽️</span>
          
          {/* Navigation */}
          <div className="absolute top-4 left-4 right-4 flex justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="p-3 rounded-full bg-card/90 backdrop-blur-sm shadow-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => toggleFavorite(recipe.id)}
              className="p-3 rounded-full bg-card/90 backdrop-blur-sm shadow-sm"
            >
              <Heart className={cn("w-5 h-5", isFavorite && "fill-primary text-primary")} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-6 -mt-6 bg-background rounded-t-3xl relative">
          {/* Tags */}
          <div className="flex gap-2 mb-4">
            {recipe.tags.map(tag => (
              <span key={tag} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary">
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-foreground">{recipe.title}</h1>
          <p className="text-muted-foreground mt-2">{recipe.description}</p>

          {/* Stats */}
          <div className="flex gap-6 mt-4 py-4 border-y border-border">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Preparo</p>
                <p className="font-medium">{recipe.prepTime}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Porções</p>
                <p className="font-medium">{recipe.servings}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🔥</span>
              <div>
                <p className="text-xs text-muted-foreground">Calorias</p>
                <p className="font-medium">{recipe.calories} kcal</p>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <section className="mt-6">
            <h2 className="text-lg font-semibold mb-4">Ingredientes</h2>
            <Card>
              <CardContent className="p-4 space-y-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{ingredient}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>

          {/* Instructions */}
          <section className="mt-6">
            <h2 className="text-lg font-semibold mb-4">Modo de Preparo</h2>
            <div className="space-y-4">
              {recipe.instructions.map((step, index) => (
                <Card key={index}>
                  <CardContent className="p-4 flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-foreground pt-1">{step}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Add to Shopping */}
          <Button 
            onClick={handleAddToShopping}
            className="w-full mt-8 h-14 gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Adicionar ingredientes à lista
          </Button>

          {/* Back Button */}
          <Button 
            variant="outline"
            onClick={() => navigate(-1)}
            className="w-full mt-3 h-12"
          >
            Voltar
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
