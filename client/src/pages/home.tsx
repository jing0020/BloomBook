import Header from "@/components/header";
import Hero from "@/components/hero";
import Categories from "@/components/categories";
import FeaturedProducts from "@/components/featured-products";
import Services from "@/components/services";
import Footer from "@/components/footer";
import ShoppingCart from "@/components/shopping-cart";
import CheckoutModal from "@/components/checkout-modal";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />

        <Categories />
        <FeaturedProducts />
        <Services />
      </main>
      <Footer />
      <ShoppingCart />
      <CheckoutModal />
    </div>
  );
}
