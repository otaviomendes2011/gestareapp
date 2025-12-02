import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Settings, 
  Info, 
  ExternalLink, 
  ChevronRight,
  Baby,
  Heart,
  RefreshCw,
  LogIn,
  LogOut,
  Cloud
} from 'lucide-react';
import { toast } from 'sonner';

export default function Profile() {
  const navigate = useNavigate();
  const { profile, setProfile, setHasCompletedQuiz } = useApp();
  const { user, signOut } = useAuth();

  const handleResetJourney = () => {
    setProfile({ journey: null });
    setHasCompletedQuiz(false);
    navigate('/');
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success('Você saiu da sua conta');
    navigate('/');
  };

  const menuItems = [
    {
      icon: RefreshCw,
      label: 'Refazer Quiz',
      description: 'Atualizar suas preferências',
      onClick: handleResetJourney,
    },
    {
      icon: Settings,
      label: 'Configurações',
      description: 'Notificações e preferências',
      onClick: () => navigate('/settings'),
    },
    {
      icon: Info,
      label: 'Sobre',
      description: 'Informações do app',
      onClick: () => navigate('/about'),
    },
  ];

  return (
    <PageLayout>
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Profile Header */}
        <Card className="mb-6 overflow-hidden">
          <div className="h-20 bg-gradient-to-r from-primary/20 to-secondary/20" />
          <CardContent className="pt-0 pb-6 -mt-10">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-card border-4 border-card flex items-center justify-center shadow-lg">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-xl font-bold text-foreground mt-3">Meu Perfil</h1>
              
              {user ? (
                <div className="flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-secondary/10">
                  <Cloud className="w-4 h-4 text-secondary" />
                  <span className="text-sm text-secondary">Sincronizado na nuvem</span>
                </div>
              ) : (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-3"
                  onClick={() => navigate('/auth')}
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Entrar para sincronizar
                </Button>
              )}
              
              {profile.journey && (
                <div className="flex items-center gap-2 mt-3 px-4 py-2 rounded-full bg-muted">
                  {profile.journey === 'pregnant' ? (
                    <>
                      <Baby className="w-4 h-4 text-primary" />
                      <span className="text-sm">Gestante • Semana {profile.gestationWeek}</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-4 h-4 text-secondary" />
                      <span className="text-sm">Pós-parto • {profile.postpartumWeeks} semanas</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        {profile.journey && (
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <span className="text-3xl">🍽️</span>
                <p className="text-2xl font-bold text-foreground mt-2">16</p>
                <p className="text-sm text-muted-foreground">Receitas disponíveis</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <span className="text-3xl">💚</span>
                <p className="text-2xl font-bold text-foreground mt-2">100%</p>
                <p className="text-sm text-muted-foreground">Conteúdo liberado</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Menu */}
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <Card 
              key={index}
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={item.onClick}
            >
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>
          ))}

          {/* Sign Out */}
          {user && (
            <Card 
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={handleSignOut}
            >
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                  <LogOut className="w-5 h-5 text-destructive" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">Sair</p>
                  <p className="text-sm text-muted-foreground">Desconectar da conta</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>
          )}
        </div>

        {/* External Link */}
        <Card className="mt-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-none">
          <CardContent className="p-4">
            <a 
              href="https://seusite.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Conheça nosso site</p>
                <p className="text-sm text-muted-foreground">Mais conteúdo para mamães</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </a>
          </CardContent>
        </Card>

        {/* Version */}
        <p className="text-center text-sm text-muted-foreground mt-8">
          MamãeNutri v1.0 • 100% Gratuito
        </p>
      </div>
    </PageLayout>
  );
}
