import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "wouter";
import { ArrowLeft, Upload, Trash2, Edit, Calendar, Package, ShoppingBag, LogOut, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { insertProductSchema } from "@shared/schema";
import type { Product, InsertProduct, Order } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import OrderDetailsModal from "@/components/order-details-modal";
import PickupCalendar from "@/components/pickup-calendar";
import { ObjectUploader } from "@/components/ObjectUploader";
import { format } from "date-fns";

function AdminContent() {
  const { toast } = useToast();
  const { user, logout } = useAuth();
  const { language } = useLanguage();
  const t = translations[language];
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [coverImageIndex, setCoverImageIndex] = useState<number>(0);

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState("products");
  
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: orders, refetch: refetchOrders } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  const form = useForm<InsertProduct>({
    resolver: zodResolver(insertProductSchema),
    defaultValues: {
      name: "",
      description: "",
      price: "0",
      category: "outdoor flowers",
      stock: 0,
      images: [],
      coverImageIndex: 0,
    },
  });

  // Keep form images field synchronized with imageUrls state
  useEffect(() => {
    form.setValue('images', imageUrls, { shouldDirty: false });
  }, [imageUrls, form]);

  const createProductMutation = useMutation({
    mutationFn: async (data: InsertProduct) => {
      const response = await apiRequest("POST", "/api/products", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      form.reset({
        name: "",
        description: "",
        price: "0",
        category: "outdoor flowers",
        stock: 0,
        images: [],
        coverImageIndex: 0,
      });
      setImageUrls([]);
      setCoverImageIndex(0);
      toast({
        title: "Success",
        description: "Product created successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create product",
        variant: "destructive",
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Success",
        description: "Product deleted successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error", 
        description: "Failed to delete product",
        variant: "destructive",
      });
    },
  });

  const translateProductMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("POST", `/api/products/${id}/translate`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Success",
        description: "Product translated to Chinese successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to translate product",
        variant: "destructive",
      });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: InsertProduct }) => {
      const response = await apiRequest("PUT", `/api/products/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setEditingProduct(null);
      form.reset({
        name: "",
        description: "",
        price: "0",
        category: "outdoor flowers",
        stock: 0,
        images: [],
        coverImageIndex: 0,
      });
      setImageUrls([]);
      setCoverImageIndex(0);
      toast({
        title: "Success",
        description: "Product updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update product",
        variant: "destructive",
      });
    },
  });

  const cancelOrderMutation = useMutation({
    mutationFn: async (orderId: string) => {
      const response = await apiRequest("PATCH", `/api/orders/${orderId}/status`, {
        status: "cancelled"
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Success",
        description: "Order cancelled successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to cancel order",
        variant: "destructive",
      });
    },
  });

  const handleCancelOrder = (orderId: string) => {
    if (confirm("Are you sure you want to cancel this order? This action cannot be undone.")) {
      cancelOrderMutation.mutate(orderId);
    }
  };

  const onSubmit = (data: InsertProduct) => {
    // Validate and convert price to decimal string
    const price = data.price?.toString().trim();
    if (!price || isNaN(Number(price))) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid price",
        variant: "destructive",
      });
      return;
    }

    const productData = {
      ...data,
      price: price,
      images: imageUrls,
      coverImageIndex: Math.min(coverImageIndex, imageUrls.length - 1), // Ensure index is valid
    };

    if (editingProduct) {
      updateProductMutation.mutate({
        id: editingProduct.id,
        data: productData,
      });
    } else {
      createProductMutation.mutate(productData);
    }
  };

  const startEditProduct = (product: Product) => {
    setEditingProduct(product);
    setImageUrls(product.images);
    setCoverImageIndex(product.coverImageIndex || 0);
    form.reset({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      images: product.images,
    });
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setImageUrls([]);
    setCoverImageIndex(0);
    form.reset({
      name: "",
      description: "",
      price: "0",
      category: "outdoor flowers",
      stock: 0,
      images: [],
      coverImageIndex: 0,
    });
  };

  const handleImageUrlAdd = () => {
    const url = prompt("Enter image URL:");
    if (url) {
      const newImageUrls = [...imageUrls, url];
      setImageUrls(newImageUrls);
      
      // Update the form's images field to keep it in sync
      form.setValue('images', newImageUrls, { shouldDirty: false });
    }
  };

  const handleGetUploadParameters = async () => {
    const response = await fetch('/api/objects/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to get upload URL');
    }
    
    const { uploadURL } = await response.json();
    return {
      method: 'PUT' as const,
      url: uploadURL,
    };
  };

  const handleUploadComplete = async (result: any) => {
    if (result.successful && result.successful.length > 0) {
      const newImagePaths: string[] = [];
      
      // Process all uploaded files
      for (const uploadedFile of result.successful) {
        const uploadURL = uploadedFile.uploadURL.split('?')[0]; // Remove query params
        
        try {
          // Notify server about the uploaded image to get proper serving path
          const response = await fetch('/api/objects/process-upload', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ uploadURL }),
          });
          
          if (response.ok) {
            const { imagePath } = await response.json();
            newImagePaths.push(imagePath);
          } else {
            // Fallback: use the upload URL directly
            newImagePaths.push(uploadURL);
          }
        } catch (error) {
          // Fallback: use the upload URL directly
          newImagePaths.push(uploadURL);
        }
      }
      
      // Add all new images to the current list
      const updatedImageUrls = [...imageUrls, ...newImagePaths];
      setImageUrls(updatedImageUrls);
      
      // Update the form's images field to keep it in sync
      const currentFormValues = form.getValues();
      form.setValue('images', updatedImageUrls, { shouldDirty: false });
      
      toast({
        title: "Success",
        description: `${newImagePaths.length} image(s) uploaded successfully!`,
      });
    }
  };

  const removeImageUrl = (index: number) => {
    const newImageUrls = imageUrls.filter((_, i) => i !== index);
    setImageUrls(newImageUrls);
    
    // Adjust cover image index if necessary
    let newCoverIndex = coverImageIndex;
    if (coverImageIndex >= newImageUrls.length) {
      newCoverIndex = Math.max(0, newImageUrls.length - 1);
    } else if (coverImageIndex === index) {
      newCoverIndex = 0;
    } else if (coverImageIndex > index) {
      newCoverIndex = coverImageIndex - 1;
    }
    setCoverImageIndex(newCoverIndex);
    
    // Update the form's images field to keep it in sync
    form.setValue('images', newImageUrls, { shouldDirty: false });
  };

  const setCoverImage = (index: number) => {
    setCoverImageIndex(index);
    

  };

  return (
    <div className="min-h-screen bg-gray-50">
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
              <h1 className="text-xl font-bold text-gray-800">{t.adminPanel}</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.username}
              </span>
              <Button variant="outline" onClick={logout}>
                <LogOut className="w-4 h-4 mr-2" />
                {t.logout}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              {t.products}
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              {t.orders}
            </TabsTrigger>
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {t.calendar}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="products" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Product Form */}
          <Card>
            <CardHeader>
              <CardTitle>
                {editingProduct ? t.editProduct : t.addProduct}
              </CardTitle>
              {editingProduct && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={cancelEdit}
                  className="w-fit"
                >
                  {t.cancel}
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.productName}</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter product name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.description}</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Enter product description" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.price}</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              step="0.01" 
                              placeholder="0.00" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="stock"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.stockQuantity}</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="0" 
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.category}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="outdoor flowers">Outdoor Flowers</SelectItem>
                            <SelectItem value="fruit plants">Fruit Plants</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div>
                    <label className="text-sm font-medium">Product Images</label>

                    <div className="mt-2 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <ObjectUploader
                          maxNumberOfFiles={5}
                          maxFileSize={10485760}
                          onGetUploadParameters={handleGetUploadParameters}
                          onComplete={handleUploadComplete}
                          buttonClassName="w-full"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Images (up to 5)
                        </ObjectUploader>
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={handleImageUrlAdd}
                          className="w-full"
                        >
                          <span className="h-4 w-4 mr-2">🔗</span>
                          Add Image URL
                        </Button>
                      </div>
                      {imageUrls.length > 0 && (
                        <div className="mt-4 space-y-2">
                          <div className="text-sm font-medium text-gray-700 mb-2">
                            Product Images {imageUrls.length > 1 && `(${imageUrls.length} total)`}
                          </div>
                          {imageUrls.map((url, index) => (
                            <div key={index} className={`flex items-center gap-2 p-2 rounded border ${
                              index === coverImageIndex ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
                            }`}>
                              <img src={url} alt="" className="w-12 h-12 object-cover rounded" />
                              <div className="flex-1">
                                <div className="text-sm truncate">{url.split('/').pop()}</div>
                                {index === coverImageIndex && (
                                  <div className="text-xs text-blue-600 font-medium">Cover Image</div>
                                )}
                              </div>
                              <div className="flex gap-1">
                                {index !== coverImageIndex && imageUrls.length > 1 && (
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCoverImage(index)}
                                    className="text-xs px-2"
                                  >
                                    Set Cover
                                  </Button>
                                )}
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeImageUrl(index)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={createProductMutation.isPending || updateProductMutation.isPending}
                  >
                    {editingProduct 
                      ? (updateProductMutation.isPending ? "Updating..." : t.save)
                      : (createProductMutation.isPending ? "Creating..." : t.save)
                    }
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Product List */}
          <Card>
            <CardHeader>
              <CardTitle>Current Products</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div>Loading products...</div>
              ) : (
                <div className="space-y-4">
                  {products?.map((product) => (
                    <div key={product.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      {product.images.length > 0 && (
                        <div className="relative">
                          <img 
                            src={product.images[product.coverImageIndex || 0]} 
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          {product.images.length > 1 && (
                            <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white text-xs px-1 py-0.5 rounded text-center min-w-[16px]">
                              {product.images.length}
                            </div>
                          )}
                        </div>
                      )}
                      <div className="flex-1">
                        <h4 className="font-medium">{product.name}</h4>
                        <p className="text-sm text-gray-600">{product.category}</p>
                        <p className="text-sm font-medium">${product.price}</p>
                        <p className="text-xs text-gray-500">Stock: {product.stock}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEditProduct(product)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => translateProductMutation.mutate(product.id)}
                          disabled={translateProductMutation.isPending}
                          title="Translate to Chinese"
                        >
                          🌐
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => deleteProductMutation.mutate(product.id)}
                          disabled={deleteProductMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                {orders && orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-medium">{order.customerName}</h4>
                            <Badge className={`${
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                              order.status === 'ready' ? 'bg-purple-100 text-purple-800' :
                              order.status === 'completed' ? 'bg-green-100 text-green-800' :
                              order.status === 'cancelled' ? 'bg-gray-100 text-gray-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>Email: {order.customerEmail}</p>
                            <p>Phone: {order.customerPhone}</p>
                            {order.deliveryMethod === "pickup" ? (
                              <p>Pickup: {format(new Date(order.pickupDate), "MMM dd, yyyy")} at {order.pickupTime}</p>
                            ) : (
                              <div>
                                <p>Delivery: Shipping</p>
                                <p className="text-xs text-gray-500 pl-2">
                                  {order.shippingAddress}, {order.shippingCity}, {order.shippingState} {order.shippingZip}
                                </p>
                              </div>
                            )}
                            <p className="font-medium">Total: ${order.total}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <OrderDetailsModal order={order} />
                          {order.status !== 'cancelled' && order.status !== 'completed' && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleCancelOrder(order.id)}
                              disabled={cancelOrderMutation.isPending}
                              data-testid={`button-cancel-order-${order.id}`}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No orders yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <PickupCalendar />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function Admin() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminContent />
    </ProtectedRoute>
  );
}
