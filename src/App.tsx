import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import LiveRequests from "./pages/LiveRequests";
import BedsICU from "./pages/BedsICU";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="requests" element={<LiveRequests />} />
            <Route path="map" element={<div className="p-6">Map & Tracking - Coming Soon</div>} />
            <Route path="beds" element={<BedsICU />} />
            <Route path="blood" element={<div className="p-6">Blood Bank - Coming Soon</div>} />
            <Route path="oxygen" element={<div className="p-6">Oxygen & Equipment - Coming Soon</div>} />
            <Route path="ambulances" element={<div className="p-6">Ambulances - Coming Soon</div>} />
            <Route path="patients" element={<div className="p-6">Patient Intake - Coming Soon</div>} />
            <Route path="reports" element={<div className="p-6">Reports & Analytics - Coming Soon</div>} />
            <Route path="settings" element={<div className="p-6">Settings & Staff - Coming Soon</div>} />
            <Route path="audit" element={<div className="p-6">Audit Log - Coming Soon</div>} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
