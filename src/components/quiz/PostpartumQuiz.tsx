import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

const birthTypes = [
  { id: 'normal', label: 'Parto Normal', icon: '👶', description: 'Parto vaginal' },
  { id: 'cesarean', label: 'Cesárea', icon: '🏥', description: 'Parto cirúrgico' },
];

const goals = [
  { id: 'weightloss', label: 'Perder peso saudavelmente', icon: '⚖️' },
  { id: 'recovery', label: 'Acelerar recuperação', icon: '💪' },
  { id: 'energy', label: 'Aumentar energia', icon: '⚡' },
  { id: 'milk', label: 'Melhorar amamentação', icon: '🍼' },
];

export function PostpartumQuiz() {
  const navigate = useNavigate();
  const { updateProfile, setHasCompletedQuiz } = useApp();
  const [step, setStep] = useState(0);
  const [birthType, setBirthType] = useState<'normal' | 'cesarean' | null>(null);
  const [weeks, setWeeks] = useState(4);
  const [breastfeeding, setBreastfeeding] = useState<boolean | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;

  const toggleGoal = (id: string) => {
    setSelectedGoals(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    updateProfile({
      journey: 'postpartum',
      birthType: birthType!,
      postpartumWeeks: weeks,
      breastfeeding: breastfeeding!,
      postpartumGoals: selectedGoals,
    });
    setHasCompletedQuiz(true);
    navigate('/meal-plan');
  };

  const canProceed = () => {
    switch (step) {
      case 0: return birthType !== null;
      case 1: return weeks >= 1;
      case 2: return breastfeeding !== null;
      case 3: return selectedGoals.length > 0;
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
                <span className="text-4xl mb-4 block">👶</span>
                Qual foi o tipo de parto?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {birthTypes.map(type => (
                <button
                  key={type.id}
                  onClick={() => setBirthType(type.id as 'normal' | 'cesarean')}
                  className={`w-full p-6 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                    birthType === type.id 
                      ? 'border-secondary bg-secondary/10' 
                      : 'border-border hover:border-secondary/50'
                  }`}
                >
                  <span className="text-4xl">{type.icon}</span>
                  <span className="font-semibold text-lg">{type.label}</span>
                  <span className="text-sm text-muted-foreground">{type.description}</span>
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                <span className="text-4xl mb-4 block">📅</span>
                Há quantas semanas foi o parto?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <span className="text-6xl font-bold text-secondary">{weeks}</span>
                <p className="text-muted-foreground mt-2">semanas de pós-parto</p>
              </div>
              <input
                type="range"
                min="1"
                max="52"
                value={weeks}
                onChange={(e) => setWeeks(Number(e.target.value))}
                className="w-full accent-secondary"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>1 semana</span>
                <span>1 ano</span>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                <span className="text-4xl mb-4 block">🍼</span>
                Você está amamentando?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <button
                onClick={() => setBreastfeeding(true)}
                className={`w-full p-6 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                  breastfeeding === true 
                    ? 'border-secondary bg-secondary/10' 
                    : 'border-border hover:border-secondary/50'
                }`}
              >
                <span className="text-4xl">✅</span>
                <span className="font-semibold text-lg">Sim, estou amamentando</span>
                <span className="text-sm text-muted-foreground">Plano com calorias extras</span>
              </button>
              <button
                onClick={() => setBreastfeeding(false)}
                className={`w-full p-6 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                  breastfeeding === false 
                    ? 'border-secondary bg-secondary/10' 
                    : 'border-border hover:border-secondary/50'
                }`}
              >
                <span className="text-4xl">❌</span>
                <span className="font-semibold text-lg">Não estou amamentando</span>
                <span className="text-sm text-muted-foreground">Plano focado em recuperação</span>
              </button>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">
                <span className="text-4xl mb-4 block">🎯</span>
                Quais são seus objetivos?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {goals.map(goal => (
                <button
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  className={`w-full p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                    selectedGoals.includes(goal.id) 
                      ? 'border-secondary bg-secondary/10' 
                      : 'border-border hover:border-secondary/50'
                  }`}
                >
                  <span className="text-2xl">{goal.icon}</span>
                  <span className="flex-1 text-left font-medium">{goal.label}</span>
                  {selectedGoals.includes(goal.id) && (
                    <Check className="w-5 h-5 text-secondary" />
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
            className="w-full h-14 text-lg gap-2 bg-secondary hover:bg-secondary/90"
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
