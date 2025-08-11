import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/language-context";
import { getLocalizedProducts } from "@/lib/product-utils";
import type { Product } from "@shared/schema";

export default function FeaturedProducts() {
  const { t, language } = useLanguage();
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const localizedProducts = products ? getLocalizedProducts(products, language) : [];

  if (isLoading) {
    return (
      <section id="products" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">{t.featuredPlantsTitle}</h3>
            <p className="text-gray-600 text-lg">Our most popular selections</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="overflow-hidden h-full flex flex-col">
                <Skeleton className="w-full h-64" />
                <CardContent className="p-6 flex-1">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">{t.featuredPlantsTitle}</h3>
            <p className="text-gray-600 text-lg">Our most popular selections</p>
          </div>
          <Link href="/plants">
            <Button variant="ghost" className="text-primary font-semibold hover:text-primary/80">
              {t.viewAll} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {localizedProducts?.slice(0, 4).map((product) => (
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
                  <p className="text-gray-600 text-sm line-clamp-3 flex-1">{product.description}</p>
                </CardContent>
              </Card>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
