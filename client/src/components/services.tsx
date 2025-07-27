import { Calendar, Leaf, Phone } from "lucide-react";

const services = [
  {
    icon: Calendar,
    title: "Easy Pickup Scheduling",
    description: "Schedule a convenient time to pick up your plants at our nursery location",
    color: "bg-primary"
  },
  {
    icon: Leaf,
    title: "Plant Care Guides", 
    description: "Detailed care instructions and tips to help your plants thrive",
    color: "bg-secondary"
  },
  {
    icon: Phone,
    title: "Expert Support",
    description: "Get personalized advice from our experienced horticulturists",
    color: "bg-accent"
  }
];

export default function Services() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Services</h3>
          <p className="text-gray-600 text-lg">Everything you need for a thriving garden</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="text-center">
                <div className={`${service.color} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h4>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
