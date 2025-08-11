import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { X, MapPin, Truck } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useCartStore } from "@/lib/cart-store";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertOrder } from "@shared/schema";

const orderFormSchema = z.object({
  customerName: z.string().min(1, "Name is required"),
  customerEmail: z.string().email("Valid email is required"),
  customerPhone: z.string().min(1, "Phone number is required"),
  deliveryMethod: z.enum(["pickup", "shipping"]),
  shippingAddress: z.string().optional(),
  shippingCity: z.string().optional(),
  shippingState: z.string().optional(),
  shippingZip: z.string().optional(),
  pickupDate: z.string().optional(),
  pickupTime: z.string().optional(),
  specialInstructions: z.string().optional(),
}).refine((data) => {
  if (data.deliveryMethod === "shipping") {
    return data.shippingAddress && data.shippingCity && data.shippingState && data.shippingZip;
  }
  if (data.deliveryMethod === "pickup") {
    return data.pickupDate && data.pickupTime;
  }
  return true;
}, {
  message: "Required fields are missing",
  path: ["deliveryMethod"],
});

export default function CheckoutModal() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const { items, getTotalPrice, clearCart } = useCartStore();
  
  const form = useForm<z.infer<typeof orderFormSchema>>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      deliveryMethod: "pickup",
      shippingAddress: "",
      shippingCity: "",
      shippingState: "",
      shippingZip: "",
      pickupDate: "",
      pickupTime: "",
      specialInstructions: "",
    },
  });

  const deliveryMethod = form.watch("deliveryMethod");

  useEffect(() => {
    const handleOpenCheckout = () => setIsOpen(true);
    window.addEventListener('openCheckout', handleOpenCheckout);
    return () => window.removeEventListener('openCheckout', handleOpenCheckout);
  }, []);

  const createOrderMutation = useMutation({
    mutationFn: async (data: InsertOrder) => {
      const response = await apiRequest("POST", "/api/orders", data);
      return response.json();
    },
    onSuccess: () => {
      const method = form.getValues("deliveryMethod");
      toast({
        title: "Order Placed Successfully!",
        description: method === "pickup" 
          ? "Your order has been confirmed. Please arrive at your scheduled pickup time."
          : "Your order has been confirmed. We'll ship your plants within 2-3 business days.",
      });
      clearCart();
      setIsOpen(false);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof orderFormSchema>) => {
    const shippingFee = data.deliveryMethod === "shipping" ? 30 : 0;
    const orderData: InsertOrder = {
      ...data,
      // For shipping orders, use placeholder date/time since they're not needed
      pickupDate: data.pickupDate || new Date().toISOString().split('T')[0],
      pickupTime: data.pickupTime || "shipping",
      items: items.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        price: parseFloat(item.product.price),
        quantity: item.quantity,
      })),
      total: (getTotalPrice() + shippingFee).toFixed(2),
    };
    
    createOrderMutation.mutate(orderData);
  };

  const total = getTotalPrice();
  const shippingFee = deliveryMethod === "shipping" ? 30 : 0;
  const finalTotal = total + shippingFee;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gray-800">Complete Your Order</h3>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Customer Information */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input type="tel" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Method */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Delivery Method</h4>
                <FormField
                  control={form.control}
                  name="deliveryMethod"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-2"
                        >
                          <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                            <RadioGroupItem value="pickup" id="pickup" />
                            <Label htmlFor="pickup" className="flex items-center space-x-2 cursor-pointer flex-1">
                              <MapPin className="h-4 w-4 text-primary" />
                              <div>
                                <div className="font-medium">Pickup at Nursery</div>
                                <div className="text-sm text-gray-600">Free - Come to our location</div>
                              </div>
                            </Label>
                            <div className="text-right">
                              <div className="font-medium text-green-600">FREE</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                            <RadioGroupItem value="shipping" id="shipping" />
                            <Label htmlFor="shipping" className="flex items-center space-x-2 cursor-pointer flex-1">
                              <Truck className="h-4 w-4 text-primary" />
                              <div>
                                <div className="font-medium">Ship to Address</div>
                                <div className="text-sm text-gray-600">Delivery within 2-3 business days</div>
                              </div>
                            </Label>
                            <div className="text-right">
                              <div className="font-medium text-primary">$30.00</div>
                            </div>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Shipping Address - Only show when shipping is selected */}
              {deliveryMethod === "shipping" && (
                <div>
                  <h4 className="text-lg font-semibold mb-4">Shipping Address</h4>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="shippingAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Street Address *</FormLabel>
                          <FormControl>
                            <Input placeholder="123 Main Street" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="shippingCity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City *</FormLabel>
                            <FormControl>
                              <Input placeholder="City" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="shippingState"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State *</FormLabel>
                            <FormControl>
                              <Input placeholder="CA" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="shippingZip"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ZIP Code *</FormLabel>
                            <FormControl>
                              <Input placeholder="12345" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Pickup Scheduling - Only show for pickup orders */}
              {deliveryMethod === "pickup" && (
                <div>
                  <h4 className="text-lg font-semibold mb-4">Schedule Pickup</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="pickupDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pickup Date *</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} min={new Date().toISOString().split('T')[0]} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="pickupTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Time *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select time slot" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="9:00-10:00">9:00 AM - 10:00 AM</SelectItem>
                              <SelectItem value="10:00-11:00">10:00 AM - 11:00 AM</SelectItem>
                              <SelectItem value="11:00-12:00">11:00 AM - 12:00 PM</SelectItem>
                              <SelectItem value="12:00-13:00">12:00 PM - 1:00 PM</SelectItem>
                              <SelectItem value="13:00-14:00">1:00 PM - 2:00 PM</SelectItem>
                              <SelectItem value="14:00-15:00">2:00 PM - 3:00 PM</SelectItem>
                              <SelectItem value="15:00-16:00">3:00 PM - 4:00 PM</SelectItem>
                              <SelectItem value="16:00-17:00">4:00 PM - 5:00 PM</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}

              {/* Special Instructions */}
              <div>
                <FormField
                  control={form.control}
                  name="specialInstructions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Special Instructions</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Any specific instructions or requests..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-4">Order Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{deliveryMethod === "pickup" ? "Pickup:" : "Shipping:"}</span>
                    <span>{deliveryMethod === "pickup" ? "FREE" : `$${shippingFee.toFixed(2)}`}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span className="text-primary">${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary text-white hover:bg-primary/90 font-semibold"
                disabled={createOrderMutation.isPending}
              >
                {createOrderMutation.isPending ? "Placing Order..." : "Place Order"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
