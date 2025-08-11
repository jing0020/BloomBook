import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/lib/language-context";
import { LanguageSwitcher } from "@/components/language-switcher";

export default function Header() {
  const { toggleCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();
  const [location] = useLocation();
  const { isAdmin } = useAuth();
  const { t } = useLanguage();

  const handleCategoriesClick = (e: React.MouseEvent) => {
    if (location === '/') {
      // On home page, just scroll to categories section
      e.preventDefault();
      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
    }
    // On other pages, let the link navigate to home page with anchor
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center space-x-2 cursor-pointer">
              <Leaf className="text-primary text-2xl" />
              <h1 className="text-xl font-bold text-gray-800">Xu's Nursery</h1>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              {t.home}
            </Link>
            <Link href="/plants" className="text-gray-700 hover:text-primary transition-colors">
              {t.plants}
            </Link>
            <a 
              href="/#categories" 
              className="text-gray-700 hover:text-primary transition-colors"
              onClick={handleCategoriesClick}
            >
              {t.categories}
            </a>
            <Link href="/orders" className="text-gray-700 hover:text-primary transition-colors">
              {t.trackOrders}
            </Link>
            <a href="#contact" className="text-gray-700 hover:text-primary transition-colors">
              {t.contact}
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative"
              onClick={toggleCart}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
            {isAdmin && (
              <Link href="/admin">
                <Button className="bg-primary text-white hover:bg-primary/90">
                  {t.admin}
                </Button>
              </Link>
            )}
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
