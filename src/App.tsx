import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import ChatPage from "@/pages/ChatPage";
import DiseaseScanPage from "@/pages/DiseaseScanPage";
import WeatherPage from "@/pages/WeatherPage";
import ListingsPage from "@/pages/ListingsPage";
import AddListingPage from "@/pages/AddListingPage";
import ListingDetailPage from "@/pages/ListingDetailPage";
import MyListingsPage from "@/pages/MyListingsPage";
import ProfilePage from "@/pages/ProfilePage";
import SettingsPage from "@/pages/SettingsPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<ChatPage />} />
            <Route path="/disease-scan" element={<DiseaseScanPage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/listings" element={<ListingsPage />} />
            <Route path="/add-listing" element={<AddListingPage />} />
            <Route path="/listings/:id" element={<ListingDetailPage />} />
            <Route path="/my-listings" element={<MyListingsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
