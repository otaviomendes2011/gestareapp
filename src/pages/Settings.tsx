import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Bell, Moon, Droplets, Apple } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [waterReminder, setWaterReminder] = useState(true);
  const [mealReminder, setMealReminder] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <PageLayout showNav={false}>
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Header */}
        <header className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
        </header>

        {/* Notifications */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Notificações
        </h2>
        <Card className="mb-6">
          <CardContent className="p-0 divide-y divide-border">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Notificações</p>
                  <p className="text-sm text-muted-foreground">Receber lembretes</p>
                </div>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Droplets className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Lembrete de água</p>
                  <p className="text-sm text-muted-foreground">A cada 2 horas</p>
                </div>
              </div>
              <Switch checked={waterReminder} onCheckedChange={setWaterReminder} />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Apple className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Lembrete de refeições</p>
                  <p className="text-sm text-muted-foreground">Nos horários do plano</p>
                </div>
              </div>
              <Switch checked={mealReminder} onCheckedChange={setMealReminder} />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Aparência
        </h2>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">Modo escuro</p>
                <p className="text-sm text-muted-foreground">Em breve</p>
              </div>
            </div>
            <Switch checked={darkMode} onCheckedChange={setDarkMode} disabled />
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="mt-6 bg-muted/50 border-none">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground text-center">
              As configurações são salvas automaticamente no seu dispositivo
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
