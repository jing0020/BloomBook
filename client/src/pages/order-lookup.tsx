import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Search, Package, Calendar, MapPin, ArrowLeft, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { Order } from "@shared/schema";

export default function OrderLookupPage() {
  const [email, setEmail] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const { t } = useLanguage();

  const { data: orders, isLoading, error } = useQuery({
    queryKey: ["/api/orders/lookup", searchEmail],
    queryFn: async () => {
      const response = await fetch(`/api/orders/lookup?email=${encodeURIComponent(searchEmail)}`);
      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }
      return response.json();
    },
    enabled: !!searchEmail,
  });

  const ordersArray = (orders as Order[]) || [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSearchEmail(email.trim().toLowerCase());
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "confirmed": return "bg-blue-100 text-blue-800";
      case "ready": return "bg-purple-100 text-purple-800";
      case "completed": return "bg-green-100 text-green-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusDescription = (order: Order) => {
    switch (order.status) {
      case "pending": return "We've received your order and are preparing it";
      case "confirmed": return "Your order has been confirmed and is being prepared";
      case "ready": 
        return order.deliveryMethod === "pickup" 
          ? "Your order is ready for pickup" 
          : "Your order is ready for shipping";
      case "completed": 
        return order.deliveryMethod === "pickup" 
          ? "Order completed - picked up" 
          : "Order completed - shipped";
      case "cancelled": return "This order has been cancelled";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Store
                </Button>
              </Link>
              <h1 className="text-xl font-bold text-gray-800">Track Your Order</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Search Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Find Your Orders
              </CardTitle>
              <p className="text-sm text-gray-600">
                Enter the email address you used when placing your order to view your order history.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex gap-4">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" disabled={!email.trim()}>
                  <Search className="h-4 w-4 mr-2" />
                  Search Orders
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Loading State */}
          {isLoading && (
            <Card>
              <CardContent className="py-8">
                <div className="text-center">
                  <p className="text-gray-600">Searching for your orders...</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Error State */}
          {error && (
            <Card>
              <CardContent className="py-8">
                <div className="text-center">
                  <p className="text-red-600">Failed to search orders. Please try again.</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* No Orders Found */}
          {searchEmail && ordersArray && ordersArray.length === 0 && (
            <Card>
              <CardContent className="py-8">
                <div className="text-center space-y-2">
                  <Mail className="h-12 w-12 text-gray-400 mx-auto" />
                  <p className="text-gray-600">No orders found for {searchEmail}</p>
                  <p className="text-sm text-gray-500">
                    Please check your email address or contact us if you need assistance.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Orders Display */}
          {ordersArray && ordersArray.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Orders for {searchEmail} ({ordersArray.length} {ordersArray.length === 1 ? 'order' : 'orders'})
                </h2>
              </div>

              {ordersArray.map((order: Order) => (
                <Card key={order.id} className="overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          Order #{order.id.slice(-8)}
                        </CardTitle>
                        <p className="text-sm text-gray-600 mt-1">
                          Placed on {format(new Date(order.createdAt), "MMMM dd, yyyy 'at' h:mm a")}
                        </p>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      {getStatusDescription(order)}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Customer Info */}
                    <div>
                      <h4 className="font-medium text-sm text-gray-700 mb-2">Customer Information</h4>
                      <div className="text-sm space-y-1">
                        <p>Name: {order.customerName}</p>
                        <p>Phone: {order.customerPhone}</p>
                      </div>
                    </div>

                    <Separator />

                    {/* Delivery Information */}
                    <div>
                      <h4 className="font-medium text-sm text-gray-700 mb-2 flex items-center gap-2">
                        {order.deliveryMethod === "pickup" ? (
                          <>
                            <Calendar className="h-4 w-4" />
                            Pickup Information
                          </>
                        ) : (
                          <>
                            <MapPin className="h-4 w-4" />
                            Shipping Information
                          </>
                        )}
                      </h4>
                      {order.deliveryMethod === "pickup" ? (
                        <div className="text-sm space-y-1">
                          <p>Date: {format(new Date(order.pickupDate), "MMMM dd, yyyy")}</p>
                          <p>Time: {order.pickupTime}</p>
                          <p>Location: Xu's Nursery, Fremont, CA</p>
                        </div>
                      ) : (
                        <div className="text-sm space-y-1">
                          <p>Shipping Address:</p>
                          <p className="pl-2">
                            {order.shippingAddress}<br />
                            {order.shippingCity}, {order.shippingState} {order.shippingZip}
                          </p>
                          <p className="text-blue-600">Ships within 2-3 business days</p>
                        </div>
                      )}
                    </div>

                    <Separator />

                    {/* Order Items */}
                    <div>
                      <h4 className="font-medium text-sm text-gray-700 mb-2 flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        Order Items
                      </h4>
                      <div className="space-y-2">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <div>
                              <span className="font-medium">{item.productName}</span>
                              <span className="text-gray-600 ml-2">× {item.quantity}</span>
                            </div>
                            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                        <div className="border-t pt-2 mt-2">
                          <div className="flex justify-between font-semibold">
                            <span>Total:</span>
                            <span className="text-primary">${order.total}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Special Instructions */}
                    {order.specialInstructions && (
                      <>
                        <Separator />
                        <div>
                          <h4 className="font-medium text-sm text-gray-700 mb-2">Special Instructions</h4>
                          <p className="text-sm text-gray-600">{order.specialInstructions}</p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}