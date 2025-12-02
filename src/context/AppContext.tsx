import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { JourneyType, UserProfile, ShoppingItem } from '@/types';

interface AppContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  favorites: string[];
  toggleFavorite: (recipeId: string) => void;
  shoppingList: ShoppingItem[];
  addToShoppingList: (items: string[]) => void;
  toggleShoppingItem: (id: string) => void;
  clearShoppingList: () => void;
  hasCompletedQuiz: boolean;
  setHasCompletedQuiz: (value: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('mamaenutri-profile');
    return saved ? JSON.parse(saved) : { journey: null };
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('mamaenutri-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(() => {
    const saved = localStorage.getItem('mamaenutri-shopping');
    return saved ? JSON.parse(saved) : [];
  });

  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(() => {
    const saved = localStorage.getItem('mamaenutri-quiz-completed');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('mamaenutri-profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('mamaenutri-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('mamaenutri-shopping', JSON.stringify(shoppingList));
  }, [shoppingList]);

  useEffect(() => {
    localStorage.setItem('mamaenutri-quiz-completed', String(hasCompletedQuiz));
  }, [hasCompletedQuiz]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const toggleFavorite = (recipeId: string) => {
    setFavorites(prev => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const addToShoppingList = (items: string[]) => {
    const newItems = items.map((name, index) => ({
      id: `${Date.now()}-${index}`,
      name,
      category: 'geral',
      checked: false
    }));
    setShoppingList(prev => [...prev, ...newItems]);
  };

  const toggleShoppingItem = (id: string) => {
    setShoppingList(prev => 
      prev.map(item => 
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const clearShoppingList = () => {
    setShoppingList([]);
  };

  return (
    <AppContext.Provider value={{
      profile,
      setProfile,
      updateProfile,
      favorites,
      toggleFavorite,
      shoppingList,
      addToShoppingList,
      toggleShoppingItem,
      clearShoppingList,
      hasCompletedQuiz,
      setHasCompletedQuiz
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
