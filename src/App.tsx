
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Index from "./pages/Index";
import CopilotStudio from "./pages/CopilotStudio";
import FormProcessing from "./pages/FormProcessing";
import AIHub from "./pages/AIHub";
import BotIntegration from "./pages/BotIntegration";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen w-full">
          <Navigation />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/copilot-studio" element={<CopilotStudio />} />
            <Route path="/form-processing" element={<FormProcessing />} />
            <Route path="/ai-hub" element={<AIHub />} />
            <Route path="/bot-integration" element={<BotIntegration />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
