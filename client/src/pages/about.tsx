import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-800">
            About Xu's Nursery
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Story</h2>
              <p className="text-gray-600 mb-4">
                We are a couple of seasoned garden enthusiasts, blessed with a lifelong love for growing things. 
                After moving to Fremont, CA from China, we carried this passion with us, nurturing plants and 
                helping our neighbors cultivate their gardens. Over time, what started as a simple hobby turned 
                into something much more—a belief that everyone deserves the joy and beauty that plants bring 
                into their lives.
              </p>
              <p className="text-gray-600 mb-4">
                From our humble beginnings, we've dedicated ourselves to sharing that joy with others. What 
                started with helping friends and family grow their own plants has blossomed into a trusted 
                name in the nursery business. Our goal has always been simple: to offer high-quality plants, 
                expert advice, and exceptional customer service, so that you too can create the garden of 
                your dreams.
              </p>
              <p className="text-gray-600">
                Whether you're a seasoned gardener or just starting out, we're here to help you every step 
                of the way. Welcome to our journey—where the love for growing things never fades and the 
                beauty of plants continues to inspire us all.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Mission</h2>
              <p className="text-gray-600 mb-4">
                At Xu's Nursery, we believe in the transformative power of plants. Our mission is to 
                help you cultivate beautiful outdoor spaces while promoting environmental sustainability 
                and connecting people with nature.
              </p>
              <p className="text-gray-600">
                We specialize in outdoor flowers and fruit plants, carefully selecting varieties that 
                thrive in our local climate and providing you with healthy, vibrant plants that will 
                flourish in your garden.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">What We Offer</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-medium mb-2 text-gray-800">Outdoor Flowers</h3>
                  <p className="text-gray-600">
                    Brighten your garden with our stunning collection of outdoor flowers. From 
                    seasonal annuals to perennial favorites, we have blooms for every season 
                    and garden style.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-2 text-gray-800">Fruit Plants</h3>
                  <p className="text-gray-600">
                    Grow your own fresh fruit with our selection of fruit trees, berry bushes, 
                    and vine plants. Enjoy the satisfaction of harvesting homegrown produce 
                    from your own backyard.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Visit Us</h2>
              <p className="text-gray-600 mb-4">
                We invite you to visit us and explore our beautiful collection of plants. 
              </p>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2 text-gray-800">Contact Information</h3>
                <p className="text-gray-600 mb-1">📍 Visit us at our nursery location</p>
                <p className="text-gray-600 mb-1">📞 Call us for questions and availability</p>
                <p className="text-gray-600 mb-1">✉️ Email us for special orders and inquiries</p>
                <p className="text-gray-600">
                  📘 Follow us on{" "}
                  <a 
                    href="https://www.prod.facebook.com/profile.php?id=61553061830205&mibextid=wwXIfr" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    Facebook
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}