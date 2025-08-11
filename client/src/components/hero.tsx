import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "url('/assets/IMG_4926_1754261024212.JPG')"
        }}
      />
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      <div className="relative container mx-auto px-4 h-full flex items-start pt-16">
        <div className="text-white max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">{t.heroTitle}</h2>
          <p className="text-lg md:text-xl mb-8 text-gray-200">{t.heroSubtitle}</p>

        </div>
      </div>
    </section>
  );
}
