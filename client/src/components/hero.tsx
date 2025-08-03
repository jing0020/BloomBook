import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "url('/attached_assets/IMG_4926_1754261024212.JPG')"
        }}
      />
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      <div className="relative container mx-auto px-4 h-full flex items-start pt-16">
        <div className="text-white max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Transform Your Garden</h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Discover premium plants, flowers, and garden essentials from our local nursery
          </p>

        </div>
      </div>
    </section>
  );
}
