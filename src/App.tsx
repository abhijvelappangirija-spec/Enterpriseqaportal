import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import QAPortal from "./pages/QAPortal";
import QADashboard from "./pages/QADashboard";
import PlanningScreen from "./pages/PlanningScreen";
import TestResults from "./pages/TestResults";
import TestDataGeneration from "./pages/TestDataGeneration";
import TestSuiteDetails from "./pages/TestSuiteDetails";
import NotFound from "./pages/NotFound";
import DomDashboard from "./pages/dom/DomDashboard";
import DomOrderDetailsPage from "./pages/dom/DomOrderDetailsPage";
import DomOrderUpdatePage from "./pages/dom/DomOrderUpdatePage";
import PosStores from "./pages/pos/PosStores";
import PosTransactions from "./pages/pos/PosTransactions";
import PosResults from "./pages/pos/PosResults";
import SharedVideoComponent from "./pages/SharedVideoComponent";
import GlobalAIAssistant from "./components/GlobalAIAssistant";
import { AIAssistantProvider, useAIAssistant } from "./contexts/AIAssistantContext";
import { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";

const queryClient = new QueryClient();

const AppContent = () => {
  const { isOpen, toggle } = useAIAssistant();

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<QAPortal />} />
          <Route path="/dashboard" element={<QADashboard />} />
          <Route path="/planning" element={<PlanningScreen />} />
          <Route path="/results" element={<TestResults />} />
          <Route path="/test-data" element={<TestDataGeneration />} />
          <Route path="/test-suite/:runId" element={<TestSuiteDetails />} />
          <Route path="/dom/dashboard" element={<DomDashboard />} />
          <Route
            path="/dom/order-details"
            element={<DomOrderDetailsPage />}
          />
          <Route path="/dom/order-update" element={<DomOrderUpdatePage />} />
          <Route path="/pos/dashboard/stores" element={<PosStores />} />
          <Route
            path="/pos/dashboard/transactions"
            element={<PosTransactions />}
          />
          <Route path="/pos/dashboard/results" element={<PosResults />} />
          {/* video routes*/}
          <Route
            path="/shared/videos/test-case-1.mp4"
            element={<SharedVideoComponent video="testCase1" />}
          />
          <Route
            path="/shared/videos/test-case-5.mp4"
            element={<SharedVideoComponent video="testCase5" />}
          />
          {/* <Route path="/protected/*" element={<NotFound />} /> */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      
      {/* Global AI Assistant */}
      <GlobalAIAssistant isOpen={isOpen} onToggle={toggle} />
    </>
  );
};

const App = () => {
  // Removed authentication logic for simplicity
  // Uncomment the following lines if you want to reintroduce authentication

  const [authenticated, setAuthenticated] = useState(false);
  useEffect(() => {
    const isAuth = sessionStorage.getItem("authenticated") === "true";
    setAuthenticated(isAuth);
  }, []);

  if (!authenticated) {
    return <LoginPage onSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AIAssistantProvider>
          <AppContent />
        </AIAssistantProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
