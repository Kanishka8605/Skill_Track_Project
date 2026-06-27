
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Domains from "./pages/Domains";
import DomainTest from "./pages/DomainTest";
import Study from "./pages/Study";
import DailyTest from "./pages/DailyTest";
import Roadmap from "./pages/Roadmap";
import JobOffers from "./pages/JobOffers";
import MyJobs from "./pages/MyJobs";
import Resume from "./pages/Resume";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/domains" element={<Domains />} />
          <Route path="/domain-test/:domainId" element={<DomainTest />} />
          <Route path="/study" element={<Study />} />
          <Route path="/daily-test" element={<DailyTest />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/jobs" element={<JobOffers />} />
          <Route path="/my-jobs" element={<MyJobs />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
