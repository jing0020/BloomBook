import { useQuery } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@shared/schema";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/language-context";
import { getLocalizedProducts } from "@/lib/product-utils";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ShoppingCartComponent from "@/components/shopping-cart";
import CheckoutModal from "@/components/checkout-modal";

export default function CategoryPage() {
  const [location] = useLocation();
  const { toast } = useToast();
  const { addItem } = useCartStore();
  const { language } = useLanguage();
  
  // Extract category from URL path like /category/indoor
  const category = location.split('/')[2];

  // Scroll to top when component mounts or category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [category]);
  
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", category],
    queryFn: async () => {
      const response = await fetch(`/api/products?category=${category}`);
      return response.json();
    },
  });

  const localizedProducts = products ? getLocalizedProducts(products, language) : [];

  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const getCategoryTitle = (cat: string) => {
    switch (cat) {
      case 'indoor': return 'Indoor Plants';
      case 'outdoor': return 'Outdoor Flowers';
      case 'outdoor flowers': return 'Outdoor Flowers';
      case 'fruit plants': return 'Fruit Plants';
      case 'herbs': return 'Herbs & Vegetables';
      case 'supplies': return 'Garden Supplies';
      default: return 'Products';
    }
  };

  const getCategoryDescription = (cat: string) => {
    switch (cat) {
      case 'indoor': return 'Perfect plants for your home and office spaces';
      case 'outdoor': return 'Beautiful flowers to enhance your garden';
      case 'outdoor flowers': return 'Beautiful blooms for your garden';
      case 'fruit plants': return 'Grow your own delicious fruits';
      case 'herbs': return 'Fresh herbs and vegetables for your kitchen';
      case 'supplies': return 'Essential tools and accessories for gardening';
      default: return 'Browse our selection of quality products';
    }
  };

  // Helper function to handle different image URL formats
  const getImageUrl = (url: string) => {
    // If it's already a full URL (from object storage), use as is
    if (url.startsWith('http')) {
      return url;
    }
    // If it's a path starting with /objects (object storage), use as is
    if (url.startsWith('/objects')) {
      return url;
    }
    // If it's a path starting with /uploads (old system), use as is
    if (url.startsWith('/uploads')) {
      return url;
    }
    // If it's a public object path, serve through our public objects endpoint
    if (url.startsWith('/public-objects')) {
      return url;
    }
    // Default to serving through public objects
    return `/public-objects/${url}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{getCategoryTitle(category)}</h1>
              <p className="text-gray-600 mt-2">{getCategoryDescription(category)}</p>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="w-full h-64" />
                  <CardContent className="p-6">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full mb-4" />
                    <div className="flex justify-between items-center">
                      <Skeleton className="h-8 w-20" />
                      <Skeleton className="h-10 w-12" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {localizedProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <div className="group cursor-pointer">
                    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                    {product.images.length > 0 ? (
                      <div className="relative overflow-hidden">
                        <img 
                          src={getImageUrl(product.images[product.coverImageIndex || 0])} 
                          alt={`${product.name} - Beautiful flower`}
                          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        {/* Flower name overlay on image */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                          <h3 className="text-white font-bold text-lg">{product.name}</h3>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-72 bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-400 text-lg">{product.name}</span>
                      </div>
                    )}
                    <CardContent className="p-6">
                      {/* Flower name prominently displayed */}
                      <h4 className="font-bold text-gray-800 text-xl mb-3 text-center">{product.name}</h4>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2 text-center">{product.description}</p>
                      
                      {/* Shopping details in a compact layout */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-primary">${product.price}</span>
                          <Button 
                            size="sm"
                            className="bg-primary text-white hover:bg-primary/90"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                            disabled={product.stock === 0}
                          >
                            <ShoppingCart className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="text-center">
                          <span className={`text-sm font-medium ${
                            product.stock > 0 ? 'text-primary' : 'text-red-500'
                          }`}>
                            {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products found in this category.</p>
              <Link href="/">
                <Button className="mt-4 bg-primary text-white hover:bg-primary/90">
                  Browse All Products
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
      <ShoppingCartComponent />
      <CheckoutModal />
    </div>
  );
}