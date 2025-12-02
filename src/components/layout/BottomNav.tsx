import { Home, Book, Heart, ShoppingCart, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', icon: Home, label: 'Início' },
  { to: '/recipes', icon: Book, label: 'Receitas' },
  { to: '/favorites', icon: Heart, label: 'Favoritos' },
  { to: '/shopping', icon: ShoppingCart, label: 'Compras' },
  { to: '/profile', icon: User, label: 'Perfil' },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => cn(
              "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all duration-200",
              isActive 
                ? "text-primary" 
                : "text-muted-foreground hover:text-primary/70"
            )}
          >
            {({ isActive }) => (
              <>
                <Icon className={cn("w-5 h-5", isActive && "fill-primary/20")} />
                <span className="text-xs font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
