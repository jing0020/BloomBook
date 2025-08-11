import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/language-context";
import Home from "@/pages/home";
import Admin from "@/pages/admin";
import Login from "@/pages/login";
import CategoryPage from "@/pages/category";
import AllPlantsPage from "@/pages/all-plants";
import ProductDetailPage from "@/pages/product-detail";
import About from "@/pages/about";
import OrderLookupPage from "@/pages/order-lookup";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/admin" component={Admin} />
      <Route path="/login" component={Login} />
      <Route path="/category/:category" component={CategoryPage} />
      <Route path="/plants" component={AllPlantsPage} />
      <Route path="/product/:id" component={ProductDetailPage} />
      <Route path="/about" component={About} />
      <Route path="/orders" component={OrderLookupPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
