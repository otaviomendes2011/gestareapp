import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { JourneyType, UserProfile, ShoppingItem } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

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
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  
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

  const [hasCompletedQuiz, setHasCompletedQuizState] = useState(() => {
    const saved = localStorage.getItem('mamaenutri-quiz-completed');
    return saved === 'true';
  });

  // Load data from database when user logs in
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;
    
    try {
      // Load profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (profileData) {
        const loadedProfile: UserProfile = {
          journey: profileData.journey as JourneyType,
          gestationWeek: profileData.gestation_week ?? undefined,
          objectives: profileData.objectives ?? undefined,
          restrictions: profileData.restrictions ?? undefined,
          preferences: profileData.preferences ?? undefined,
          birthType: profileData.birth_type as 'normal' | 'cesarean' | undefined,
          postpartumWeeks: profileData.postpartum_weeks ?? undefined,
          breastfeeding: profileData.breastfeeding ?? undefined,
          postpartumGoals: profileData.postpartum_goals ?? undefined,
        };
        setProfile(loadedProfile);
        setHasCompletedQuizState(profileData.has_completed_quiz ?? false);
      }

      // Load favorites
      const { data: favoritesData } = await supabase
        .from('favorites')
        .select('recipe_id')
        .eq('user_id', user.id);

      if (favoritesData) {
        setFavorites(favoritesData.map(f => f.recipe_id));
      }

      // Load shopping list
      const { data: shoppingData } = await supabase
        .from('shopping_items')
        .select('*')
        .eq('user_id', user.id);

      if (shoppingData) {
        setShoppingList(shoppingData.map(item => ({
          id: item.id,
          name: item.name,
          category: item.category || 'geral',
          checked: item.checked || false,
        })));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save profile to localStorage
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

  const updateProfile = async (updates: Partial<UserProfile>) => {
    const newProfile = { ...profile, ...updates };
    setProfile(newProfile);

    if (user) {
      await supabase
        .from('profiles')
        .update({
          journey: newProfile.journey,
          gestation_week: newProfile.gestationWeek,
          objectives: newProfile.objectives,
          restrictions: newProfile.restrictions,
          preferences: newProfile.preferences,
          birth_type: newProfile.birthType,
          postpartum_weeks: newProfile.postpartumWeeks,
          breastfeeding: newProfile.breastfeeding,
          postpartum_goals: newProfile.postpartumGoals,
        })
        .eq('id', user.id);
    }
  };

  const setHasCompletedQuiz = async (value: boolean) => {
    setHasCompletedQuizState(value);
    
    if (user) {
      await supabase
        .from('profiles')
        .update({ has_completed_quiz: value })
        .eq('id', user.id);
    }
  };

  const toggleFavorite = async (recipeId: string) => {
    const isFavorite = favorites.includes(recipeId);
    
    if (isFavorite) {
      setFavorites(prev => prev.filter(id => id !== recipeId));
      if (user) {
        await supabase
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('recipe_id', recipeId);
      }
    } else {
      setFavorites(prev => [...prev, recipeId]);
      if (user) {
        await supabase
          .from('favorites')
          .insert({ user_id: user.id, recipe_id: recipeId });
      }
    }
  };

  const addToShoppingList = async (items: string[]) => {
    const newItems = items.map((name, index) => ({
      id: `${Date.now()}-${index}`,
      name,
      category: 'geral',
      checked: false
    }));
    
    setShoppingList(prev => [...prev, ...newItems]);

    if (user) {
      await supabase
        .from('shopping_items')
        .insert(newItems.map(item => ({
          user_id: user.id,
          name: item.name,
          category: item.category,
          checked: item.checked,
        })));
    }
  };

  const toggleShoppingItem = async (id: string) => {
    setShoppingList(prev => 
      prev.map(item => 
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );

    if (user) {
      const item = shoppingList.find(i => i.id === id);
      if (item) {
        await supabase
          .from('shopping_items')
          .update({ checked: !item.checked })
          .eq('id', id);
      }
    }
  };

  const clearShoppingList = async () => {
    setShoppingList([]);

    if (user) {
      await supabase
        .from('shopping_items')
        .delete()
        .eq('user_id', user.id);
    }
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
      setHasCompletedQuiz,
      loading,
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
