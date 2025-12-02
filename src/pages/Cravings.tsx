import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { getCravingRecipes } from '@/data/recipes';
import { RecipeCard } from '@/components/ui/recipe-card';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

const cravingOptions = [
  { emoji: '🍫', label: 'Chocolate', search: 'chocolate' },
  { emoji: '🍦', label: 'Sorvete', search: 'sorvete' },
  { emoji: '🍰', label: 'Doce', search: 'doce' },
  { emoji: '🍪', label: 'Biscoito', search: 'brownie' },
];

export default function Cravings() {
  const navigate = useNavigate();
  const cravingRecipes = getCravingRecipes();

  return (
    <PageLayout>
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Cardápio de Desejos</h1>
          <p className="text-muted-foreground mt-1">
            Satisfaça suas vontades de forma saudável
          </p>
        </header>

        {/* Craving Prompt */}
        <Card className="mb-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-none">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Com vontade de quê?</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Escolha abaixo e descubra opções saudáveis!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Options */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {cravingOptions.map(option => (
            <button
              key={option.label}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card hover:bg-muted transition-colors"
            >
              <span className="text-3xl">{option.emoji}</span>
              <span className="text-xs text-muted-foreground">{option.label}</span>
            </button>
          ))}
        </div>

        {/* Craving Recipes */}
        <h2 className="text-lg font-semibold mb-4">Doces Saudáveis</h2>
        <div className="grid grid-cols-1 gap-4">
          {cravingRecipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={() => navigate(`/recipe/${recipe.id}`)}
            />
          ))}
        </div>

        {/* Tip */}
        <Card className="mt-6 bg-secondary/10 border-none">
          <CardContent className="p-4">
            <p className="text-sm text-foreground">
              💡 <strong>Dica:</strong> Desejos intensos podem indicar deficiência de nutrientes. 
              Se a vontade de chocolate é frequente, pode ser falta de magnésio!
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
