import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";

import Home from "./pages/Home";
import MealPlan from "./pages/MealPlan";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Cravings from "./pages/Cravings";
import Favorites from "./pages/Favorites";
import Shopping from "./pages/Shopping";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import About from "./pages/About";
import { PregnantQuiz } from "./components/quiz/PregnantQuiz";
import { PostpartumQuiz } from "./components/quiz/PostpartumQuiz";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz/pregnant" element={<PregnantQuiz />} />
            <Route path="/quiz/postpartum" element={<PostpartumQuiz />} />
            <Route path="/meal-plan" element={<MealPlan />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/cravings" element={<Cravings />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/shopping" element={<Shopping />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;
