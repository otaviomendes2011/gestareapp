import { PageLayout } from '@/components/layout/PageLayout';
import { useApp } from '@/context/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ShoppingCart, Trash2, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Shopping() {
  const { shoppingList, toggleShoppingItem, clearShoppingList } = useApp();

  const checkedCount = shoppingList.filter(item => item.checked).length;
  const totalCount = shoppingList.length;

  return (
    <PageLayout>
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Header */}
        <header className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Lista de Compras</h1>
              <p className="text-muted-foreground mt-1">
                {checkedCount} de {totalCount} itens
              </p>
            </div>
            {shoppingList.length > 0 && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={clearShoppingList}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Limpar
              </Button>
            )}
          </div>
        </header>

        {/* Progress */}
        {shoppingList.length > 0 && (
          <Card className="mb-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-none">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progresso</span>
                <span className="text-sm text-muted-foreground">
                  {Math.round((checkedCount / totalCount) * 100)}%
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-secondary transition-all duration-300"
                  style={{ width: `${(checkedCount / totalCount) * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Shopping List */}
        {shoppingList.length > 0 ? (
          <div className="space-y-2">
            {shoppingList.map(item => (
              <Card 
                key={item.id}
                className={cn(
                  "cursor-pointer transition-all",
                  item.checked && "opacity-60"
                )}
                onClick={() => toggleShoppingItem(item.id)}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <Checkbox checked={item.checked} />
                  <span className={cn(
                    "flex-1 text-foreground",
                    item.checked && "line-through text-muted-foreground"
                  )}>
                    {item.name}
                  </span>
                  {item.checked && (
                    <Check className="w-5 h-5 text-secondary" />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <ShoppingCart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Lista vazia</h2>
            <p className="text-muted-foreground mt-2 max-w-xs mx-auto">
              Adicione ingredientes das receitas para criar sua lista de compras
            </p>
          </div>
        )}

        {/* Completed Message */}
        {checkedCount === totalCount && totalCount > 0 && (
          <Card className="mt-6 bg-secondary/10 border-none">
            <CardContent className="p-4 text-center">
              <span className="text-4xl">🎉</span>
              <p className="font-medium text-foreground mt-2">Compras concluídas!</p>
              <p className="text-sm text-muted-foreground">Você pegou todos os itens</p>
            </CardContent>
          </Card>
        )}
      </div>
    </PageLayout>
  );
}
