import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { useApp } from '@/context/AppContext';
import { recipes, getRecipesByJourney } from '@/data/recipes';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RecipeCard } from '@/components/ui/recipe-card';
import { ShoppingCart, ChevronRight, Droplets, Apple } from 'lucide-react';
import { Recipe } from '@/types';

const weekDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

const mealTypes = [
  { key: 'breakfast', label: 'Café da Manhã', icon: '🌅', time: '7h' },
  { key: 'morningSnack', label: 'Lanche da Manhã', icon: '🍎', time: '10h' },
  { key: 'lunch', label: 'Almoço', icon: '🍽️', time: '12h' },
  { key: 'afternoonSnack', label: 'Lanche da Tarde', icon: '🥤', time: '15h' },
  { key: 'dinner', label: 'Jantar', icon: '🌙', time: '19h' },
];

export default function MealPlan() {
  const navigate = useNavigate();
  const { profile, addToShoppingList } = useApp();
  const [selectedDay, setSelectedDay] = useState(0);

  const journeyRecipes = getRecipesByJourney(profile.journey || 'pregnant');
  
  // Generate meal plan based on recipes
  const getMealForType = (type: string, dayIndex: number): Recipe => {
    const category = type === 'morningSnack' || type === 'afternoonSnack' ? 'snack' : 
                     type === 'breakfast' ? 'breakfast' :
                     type === 'lunch' ? 'lunch' : 'dinner';
    const filtered = journeyRecipes.filter(r => r.category === category);
    return filtered[(dayIndex + mealTypes.findIndex(m => m.key === type)) % filtered.length] || journeyRecipes[0];
  };

  const handleAddAllToShopping = () => {
    const allIngredients = mealTypes.flatMap(meal => 
      getMealForType(meal.key, selectedDay).ingredients
    );
    addToShoppingList([...new Set(allIngredients)]);
    navigate('/shopping');
  };

  return (
    <PageLayout>
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Seu Plano Alimentar</h1>
          <p className="text-muted-foreground mt-1">
            {profile.journey === 'pregnant' 
              ? `Semana ${profile.gestationWeek} de gestação` 
              : `${profile.postpartumWeeks} semanas pós-parto`}
          </p>
        </header>

        {/* Daily Tips */}
        <Card className="mb-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-none">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Dica do dia</p>
                <p className="text-sm text-muted-foreground">
                  Beba pelo menos 2 litros de água hoje 💧
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Day Selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {weekDays.map((day, index) => (
            <button
              key={day}
              onClick={() => setSelectedDay(index)}
              className={`flex-shrink-0 w-12 h-14 rounded-xl flex flex-col items-center justify-center transition-all ${
                selectedDay === index 
                  ? 'bg-primary text-primary-foreground shadow-md' 
                  : 'bg-card text-foreground hover:bg-muted'
              }`}
            >
              <span className="text-xs">{day}</span>
              <span className="text-lg font-semibold">{index + 1}</span>
            </button>
          ))}
        </div>

        {/* Meal Plan */}
        <div className="space-y-4">
          {mealTypes.map(meal => {
            const recipe = getMealForType(meal.key, selectedDay);
            return (
              <Card 
                key={meal.key} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate(`/recipe/${recipe.id}`)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                      {meal.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{meal.time}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{meal.label}</span>
                      </div>
                      <h3 className="font-medium text-foreground mt-1">{recipe.title}</h3>
                      <p className="text-sm text-muted-foreground">{recipe.calories} kcal</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Add to Shopping Button */}
        <Button 
          onClick={handleAddAllToShopping}
          className="w-full mt-6 h-14 gap-2"
        >
          <ShoppingCart className="w-5 h-5" />
          Adicionar ingredientes à lista
        </Button>

        {/* Calorie Summary */}
        <Card className="mt-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total do dia</p>
                <p className="text-2xl font-bold text-foreground">
                  {mealTypes.reduce((acc, meal) => acc + getMealForType(meal.key, selectedDay).calories, 0)} kcal
                </p>
              </div>
              <div className="flex items-center gap-1 text-secondary">
                <Apple className="w-5 h-5" />
                <span className="text-sm font-medium">Balanceado</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
