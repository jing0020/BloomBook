import { Leaf, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="text-primary text-2xl" />
              <h3 className="text-xl font-bold">Xu's Nursery</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Your local nursery providing premium plants and expert gardening advice since 1985.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.prod.facebook.com/profile.php?id=61553061830205&mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors">Plant Care Guide</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors">Delivery Areas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors">Returns Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/category/outdoor flowers" className="text-gray-300 hover:text-primary transition-colors">
                  Outdoor Flowers
                </Link>
              </li>
              <li>
                <Link href="/category/fruit plants" className="text-gray-300 hover:text-primary transition-colors">
                  Fruit Plants
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="text-primary mr-3 h-5 w-5 flex-shrink-0" />
                <span className="text-gray-300">123 Garden Lane, Green Valley, CA 91234</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-primary mr-3 h-5 w-5 flex-shrink-0" />
                <span className="text-gray-300">(555) 123-GROW</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-primary mr-3 h-5 w-5 flex-shrink-0" />
                <span className="text-gray-300">info@xusnursery.com</span>
              </div>
              <div className="flex items-center">
                <Clock className="text-primary mr-3 h-5 w-5 flex-shrink-0" />
                <span className="text-gray-300">Mon-Sat: 8AM-6PM, Sun: 10AM-4PM</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">&copy; 2024 Xu's Nursery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
