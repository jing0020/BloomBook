import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";

export default function Categories() {
  const { t } = useLanguage();
  
  const categories = [
    {
      name: t.outdoorFlowers,
      description: "Beautiful blooms for your garden",
      image: "/assets/IMG_4844_1754806344980.JPG",
      slug: "outdoor flowers"
    },
    {
      name: t.fruitPlants, 
      description: "Grow your own delicious fruits",
      image: "/assets/489957503_1181965419969855_5483883681288649308_n_1754810614508.jpg",
      slug: "fruit plants"
    }
  ];
  
  return (
    <section id="categories" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">{t.categoriesTitle}</h3>
          <p className="text-gray-600 text-lg">Find the perfect plants for your space</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {categories.map((category, index) => (
            <Link key={index} href={`/category/${category.slug}`}>
              <div className="group cursor-pointer">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4 text-center">
                    <h4 className="font-semibold text-gray-800">{category.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{category.description}</p>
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
