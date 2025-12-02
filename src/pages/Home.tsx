import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { PageLayout } from '@/components/layout/PageLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Baby, Heart, Leaf, Sparkles, ExternalLink } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { profile, hasCompletedQuiz } = useApp();

  const handleJourneySelect = (journey: 'pregnant' | 'postpartum') => {
    if (journey === 'pregnant') {
      navigate('/quiz/pregnant');
    } else {
      navigate('/quiz/postpartum');
    }
  };

  return (
    <PageLayout>
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <Leaf className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">MamãeNutri</h1>
          <p className="text-muted-foreground mt-1">Alimentação saudável para você e seu bebê</p>
        </header>

        {/* Welcome Message */}
        {!hasCompletedQuiz && (
          <Card className="mb-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-none">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Bem-vinda!</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Escolha sua jornada e receba um plano alimentar personalizado 100% gratuito.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Journey Cards */}
        <h2 className="text-lg font-semibold mb-4">Escolha sua jornada</h2>
        
        <div className="space-y-4">
          {/* Pregnant Journey */}
          <Card 
            className="cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden border-2 hover:border-primary/50"
            onClick={() => handleJourneySelect('pregnant')}
          >
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-card flex items-center justify-center shadow-sm">
                    <span className="text-3xl">🤰</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground">Gestante</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Nutrição para uma gravidez saudável
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs rounded-full bg-card text-muted-foreground">Plano alimentar</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-card text-muted-foreground">Cardápio de desejos</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-card text-muted-foreground">Receitas</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Postpartum Journey */}
          <Card 
            className="cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden border-2 hover:border-secondary/50"
            onClick={() => handleJourneySelect('postpartum')}
          >
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-secondary/10 to-secondary/5 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-card flex items-center justify-center shadow-sm">
                    <span className="text-3xl">👶</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground">Pós-Parto</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Recuperação e energia para mamães
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs rounded-full bg-card text-muted-foreground">Secar saudável</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-card text-muted-foreground">Receitas rápidas</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-card text-muted-foreground">Amamentação</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Access for returning users */}
        {hasCompletedQuiz && (
          <div className="mt-6 space-y-3">
            <h2 className="text-lg font-semibold">Acesso rápido</h2>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => navigate('/meal-plan')}
              >
                <span className="text-2xl">📋</span>
                <span className="text-sm">Meu Plano</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => navigate('/cravings')}
              >
                <span className="text-2xl">🍫</span>
                <span className="text-sm">Desejos</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => navigate('/recipes')}
              >
                <span className="text-2xl">🍽️</span>
                <span className="text-sm">Receitas</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => navigate('/shopping')}
              >
                <span className="text-2xl">🛒</span>
                <span className="text-sm">Compras</span>
              </Button>
            </div>
          </div>
        )}

        {/* External Link - Discrete */}
        <div className="mt-8 text-center">
          <a 
            href="https://seusite.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <span>Saiba mais sobre nosso trabalho</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            100% gratuito • Feito com ❤️ para mamães
          </p>
        </footer>
      </div>
    </PageLayout>
  );
}
