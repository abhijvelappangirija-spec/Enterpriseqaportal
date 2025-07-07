import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import QAPortal from "./pages/QAPortal";
import TestResults from "./pages/TestResults";
import TestDataGeneration from "./pages/TestDataGeneration";
import TestSuiteDetails from "./pages/TestSuiteDetails";
import NotFound from "./pages/NotFound";
import { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import DomDashboard from "./pages/dom/DomDashboard";
import DomOrderDetailsPage from "./pages/dom/DomOrderDetailsPage";
import DomOrderUpdatePage from "./pages/dom/DomOrderUpdatePage";

const queryClient = new QueryClient();

const App = () => {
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
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<QAPortal />} />
            <Route path="/results" element={<TestResults />} />
            <Route path="/test-data" element={<TestDataGeneration />} />
            <Route path="/test-suite/:runId" element={<TestSuiteDetails />} />
            <Route path="/dom/dashboard" element={<DomDashboard />} />
            <Route
              path="/dom/order-details"
              element={<DomOrderDetailsPage />}
            />
            <Route path="/dom/order-update" element={<DomOrderUpdatePage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
