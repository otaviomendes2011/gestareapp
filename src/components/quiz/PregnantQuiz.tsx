import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

const objectives = [
  { id: 'health', label: 'Manter saúde da gestação', icon: '❤️' },
  { id: 'birth', label: 'Preparar corpo para o parto', icon: '🤰' },
  { id: 'energy', label: 'Ter mais energia', icon: '⚡' },
  { id: 'nutrition', label: 'Garantir nutrição do bebê', icon: '👶' },
];

const restrictions = [
  { id: 'lactose', label: 'Intolerância à lactose', icon: '🥛' },
  { id: 'gluten', label: 'Sensibilidade ao glúten', icon: '🌾' },
  { id: 'vegetarian', label: 'Vegetariana', icon: '🥬' },
  { id: 'diabetes', label: 'Diabetes gestacional', icon: '🩺' },
  { id: 'none', label: 'Nenhuma restrição', icon: '✅' },
];

const preferences = [
  { id: 'quick', label: 'Receitas rápidas', icon: '⏱️' },
  { id: 'variety', label: 'Variedade de sabores', icon: '🎨' },
  { id: 'traditional', label: 'Comidas tradicionais', icon: '🍲' },
  { id: 'light', label: 'Refeições leves', icon: '🥗' },
];

export function PregnantQuiz() {
  const navigate = useNavigate();
  const { updateProfile, setHasCompletedQuiz } = useApp();
  const [step, setStep] = useState(0);
  const [week, setWeek] = useState(12);
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>([]);
  const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([]);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);

  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;

  const toggleSelection = (
    id: string, 
    selected: string[], 
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    updateProfile({
      journey: 'pregnant',
      gestationWeek: week,
      objectives: selectedObjectives,
      restrictions: selectedRestrictions,
      preferences: selectedPreferences,
    });
    setHasCompletedQuiz(true);
    navigate('/meal-plan');
  };

  const canProceed = () => {
    switch (step) {
      case 0: return week >= 1 && week <= 42;
      case 1: return selectedObjectives.length > 0;
      case 2: return selectedRestrictions.length > 0;
      case 3: return selectedPreferences.length > 0;
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <button 
              onClick={() => step > 0 ? setStep(s => s - 1) : navigate('/')}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <Progress value={progress} className="h-2" />
            </div>
            <span className="text-sm text-muted-foreground">{step + 1}/{totalSteps}</span>
          </div>
        </div>

        {step === 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                <span className="text-4xl mb-4 block">🤰</span>
                Em qual semana você está?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <span className="text-6xl font-bold text-primary">{week}</span>
                <p className="text-muted-foreground mt-2">semanas de gestação</p>
              </div>
              <input
                type="range"
                min="1"
                max="42"
                value={week}
                onChange={(e) => setWeek(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>1ª semana</span>
                <span>42ª semana</span>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                <span className="text-4xl mb-4 block">🎯</span>
                Quais são seus objetivos?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {objectives.map(obj => (
                <button
                  key={obj.id}
                  onClick={() => toggleSelection(obj.id, selectedObjectives, setSelectedObjectives)}
                  className={`w-full p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                    selectedObjectives.includes(obj.id) 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <span className="text-2xl">{obj.icon}</span>
                  <span className="flex-1 text-left font-medium">{obj.label}</span>
                  {selectedObjectives.includes(obj.id) && (
                    <Check className="w-5 h-5 text-primary" />
                  )}
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                <span className="text-4xl mb-4 block">⚠️</span>
                Alguma restrição alimentar?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {restrictions.map(res => (
                <button
                  key={res.id}
                  onClick={() => toggleSelection(res.id, selectedRestrictions, setSelectedRestrictions)}
                  className={`w-full p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                    selectedRestrictions.includes(res.id) 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <span className="text-2xl">{res.icon}</span>
                  <span className="flex-1 text-left font-medium">{res.label}</span>
                  {selectedRestrictions.includes(res.id) && (
                    <Check className="w-5 h-5 text-primary" />
                  )}
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                <span className="text-4xl mb-4 block">💝</span>
                Suas preferências
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {preferences.map(pref => (
                <button
                  key={pref.id}
                  onClick={() => toggleSelection(pref.id, selectedPreferences, setSelectedPreferences)}
                  className={`w-full p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                    selectedPreferences.includes(pref.id) 
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <span className="text-2xl">{pref.icon}</span>
                  <span className="flex-1 text-left font-medium">{pref.label}</span>
                  {selectedPreferences.includes(pref.id) && (
                    <Check className="w-5 h-5 text-primary" />
                  )}
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        <div className="mt-6">
          <Button 
            onClick={() => step < totalSteps - 1 ? setStep(s => s + 1) : handleComplete()}
            disabled={!canProceed()}
            className="w-full h-14 text-lg gap-2"
          >
            {step < totalSteps - 1 ? (
              <>Continuar <ArrowRight className="w-5 h-5" /></>
            ) : (
              <>Ver Meu Plano <Check className="w-5 h-5" /></>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
