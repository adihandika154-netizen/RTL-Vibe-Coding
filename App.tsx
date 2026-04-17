import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/context/LanguageContext";
import { CompareProvider } from "@/context/CompareContext";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index.tsx";
import BrandPage from "./pages/BrandPage.tsx";
import PhoneDetail from "./pages/PhoneDetail.tsx";
import SearchPage from "./pages/SearchPage.tsx";
import ComparePage from "./pages/ComparePage.tsx";
import BudgetPage from "./pages/BudgetPage.tsx";
import CheckoutPage from "./pages/CheckoutPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <CompareProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/brand/:brandId" element={<BrandPage />} />
            <Route path="/phone/:phoneId" element={<PhoneDetail />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/budget" element={<BudgetPage />} />
            <Route path="/checkout/:phoneId" element={<CheckoutPage />} />
            <Route path="*" element={<NotFound />} />
</Routes>
      </BrowserRouter>
    </CompareProvider>
    </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
