import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Lazy load pages for better performance
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Team = lazy(() => import("./pages/Team"));
const Services = lazy(() => import("./pages/Services"));
const WebDevelopment = lazy(() => import("./pages/WebDevelopment"));
const MobileApp = lazy(() => import("./pages/MobileApp"));
const UIUXDesign = lazy(() => import("./pages/UIUXDesign"));
const ERPSolutions = lazy(() => import("./pages/ERPSolutions"));
const CloudDevOps = lazy(() => import("./pages/CloudDevOps"));
const DigitalMarketing = lazy(() => import("./pages/DigitalMarketing"));

// Industry pages
const GroceryStore = lazy(() => import("./pages/Industries/GroceryStore"));
const Retail = lazy(() => import("./pages/Industries/Retail"));
const Finance = lazy(() => import("./pages/Industries/Finance"));
const GasStations = lazy(() => import("./pages/Industries/GasStations"));

// Other pages
const Bookkeeping = lazy(() => import("./pages/Bookkeeping"));
const TaxServices = lazy(() => import("./pages/TaxServices"));
const DataAnalytics = lazy(() => import("./pages/DataAnalytics"));
const Payroll = lazy(() => import("./pages/Payroll"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
  </div>
);

const App = () => {
  console.log('App component rendering');
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<Team />} />
              <Route path="/services" element={<Services />} />
              
              {/* Service Pages */}
              <Route path="/services/web-development" element={<WebDevelopment />} />
              <Route path="/services/mobile-app" element={<MobileApp />} />
              <Route path="/services/ui-ux-design" element={<UIUXDesign />} />
              <Route path="/services/erp-solutions" element={<ERPSolutions />} />
              <Route path="/services/cloud-devops" element={<CloudDevOps />} />
              <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
              
              {/* Industry Pages */}
              <Route path="/industries/grocery-store" element={<GroceryStore />} />
              <Route path="/industries/retail" element={<Retail />} />
              <Route path="/industries/finance" element={<Finance />} />
              <Route path="/industries/gas-stations" element={<GasStations />} />
              
              {/* Existing service pages */}
              <Route path="/bookkeeping" element={<Bookkeeping />} />
              <Route path="/tax-services" element={<TaxServices />} />
              <Route path="/data-analytics" element={<DataAnalytics />} />
              <Route path="/payroll" element={<Payroll />} />
              
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
