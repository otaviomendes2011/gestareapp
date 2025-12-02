import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Leaf, Heart, ExternalLink } from 'lucide-react';

export default function About() {
  const navigate = useNavigate();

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
          <h1 className="text-2xl font-bold text-foreground">Sobre</h1>
        </header>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <Leaf className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">MamãeNutri</h2>
          <p className="text-muted-foreground mt-1">Versão 1.0.0</p>
        </div>

        {/* Mission */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-2">Nossa Missão</h3>
            <p className="text-muted-foreground text-sm">
              Ajudar gestantes e mães no pós-parto a terem uma alimentação saudável, 
              prática e acessível. Acreditamos que toda mãe merece ter acesso a 
              informações nutricionais de qualidade.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-3">O que oferecemos</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-lg">✅</span>
                <span className="text-sm text-muted-foreground">Planos alimentares personalizados</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">✅</span>
                <span className="text-sm text-muted-foreground">Receitas saudáveis e práticas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">✅</span>
                <span className="text-sm text-muted-foreground">Cardápio de desejos saudáveis</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">✅</span>
                <span className="text-sm text-muted-foreground">Lista de compras automática</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">✅</span>
                <span className="text-sm text-muted-foreground">100% gratuito, sem bloqueios</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <Card className="mb-6 bg-muted/50 border-none">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              <strong>Aviso:</strong> Este aplicativo oferece sugestões alimentares gerais 
              e não substitui o acompanhamento de um nutricionista ou médico. 
              Consulte sempre um profissional de saúde.
            </p>
          </CardContent>
        </Card>

        {/* External Link */}
        <a 
          href="https://seusite.com"
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-none hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center gap-4">
              <ExternalLink className="w-5 h-5 text-primary" />
              <div className="flex-1">
                <p className="font-medium text-foreground">Visite nosso site</p>
                <p className="text-sm text-muted-foreground">Mais conteúdo para você</p>
              </div>
            </CardContent>
          </Card>
        </a>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            Feito com <Heart className="w-4 h-4 text-primary fill-primary" /> para mamães
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
