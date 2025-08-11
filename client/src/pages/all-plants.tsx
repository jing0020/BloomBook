import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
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

export default function AllPlantsPage() {
  const { toast } = useToast();
  const { addItem } = useCartStore();
  const { language } = useLanguage();
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const localizedProducts = products ? getLocalizedProducts(products, language) : [];

  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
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
              <h1 className="text-3xl font-bold text-gray-800">All Plants</h1>
              <p className="text-gray-600 mt-2">Browse our complete collection of plants and flowers</p>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="overflow-hidden h-full flex flex-col">
                  <Skeleton className="w-full h-64" />
                  <CardContent className="p-6 flex-1">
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
                  <div className="group cursor-pointer h-full">
                    <Card className="overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col">
                    {product.images.length > 0 && (
                      <div className="relative">
                        <img 
                          src={product.images[product.coverImageIndex || 0]} 
                          alt={product.name}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <h4 className="font-semibold text-gray-800 text-lg mb-2">{product.name}</h4>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{product.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-primary">${product.price}</span>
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
                      <div className="mt-3 flex items-center">
                        <span className="text-sm text-gray-500">Stock: </span>
                        <span className={`text-sm font-medium ml-1 ${
                          product.stock > 0 ? 'text-primary' : 'text-red-500'
                        }`}>
                          {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No plants available at the moment.</p>
              <Link href="/">
                <Button className="mt-4 bg-primary text-white hover:bg-primary/90">
                  Back to Home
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