import { type Product, type InsertProduct, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { products, orders } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  updateProductStock(id: string, quantity: number): Promise<Product | undefined>;
  
  // Orders
  getOrders(): Promise<Order[]>;
  getOrderById(id: string): Promise<Order | undefined>;
  getOrdersByEmail(email: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    
    // Initialize with some sample products
    this.initializeSampleProducts();
  }

  private initializeSampleProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Sunflower Seeds",
        description: "Bright yellow sunflowers perfect for garden borders",
        price: "12.99",
        category: "outdoor flowers",
        stock: 25,
        images: ["https://images.unsplash.com/photo-1470509037663-253afd7f0f51?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        coverImageIndex: 0
      },
      {
        name: "Petunia Hanging Basket",
        description: "Colorful cascading blooms for porches and patios",
        price: "28.99",
        category: "outdoor flowers",
        stock: 8,
        images: ["https://images.unsplash.com/photo-1487700160041-babef9c3cb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        coverImageIndex: 0
      },
      {
        name: "Strawberry Plant",
        description: "Sweet, juicy strawberries for your garden",
        price: "18.99",
        category: "fruit plants",
        stock: 15,
        images: ["https://images.unsplash.com/photo-1587132976302-c0e4b7abe6a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        coverImageIndex: 0
      },
      {
        name: "Blueberry Bush",
        description: "Antioxidant-rich berries that grow year after year",
        price: "35.99",
        category: "fruit plants",
        stock: 12,
        images: ["https://images.unsplash.com/photo-1498579150354-977475b7ea0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        coverImageIndex: 0
      },
      {
        name: "Marigold Mix",
        description: "Vibrant orange and yellow flowers that repel pests",
        price: "15.99",
        category: "outdoor flowers",
        stock: 20,
        images: ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        coverImageIndex: 0
      },
      {
        name: "Apple Tree Sapling",
        description: "Young apple tree that will produce fruit in 2-3 years",
        price: "45.99",
        category: "fruit plants",
        stock: 6,
        images: ["https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"],
        coverImageIndex: 0
      }
    ];

    sampleProducts.forEach(product => {
      const id = randomUUID();
      const fullProduct: Product = {
        ...product,
        id,
        createdAt: new Date(),
        stock: product.stock || 0,
        images: product.images as string[],
      };
      this.products.set(id, fullProduct);
    });
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => 
      product.category === category
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      createdAt: new Date(),
      stock: insertProduct.stock || 0,
      images: insertProduct.images as string[],
      coverImageIndex: insertProduct.coverImageIndex !== undefined ? insertProduct.coverImageIndex : 0,
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updatedProduct: Product = { 
      ...product, 
      ...updates,
      stock: updates.stock !== undefined ? updates.stock : product.stock,
      images: updates.images !== undefined ? updates.images as string[] : product.images,
      coverImageIndex: updates.coverImageIndex !== undefined ? updates.coverImageIndex : product.coverImageIndex,
    };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async updateProductStock(id: string, quantity: number): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updatedProduct = { ...product, stock: Math.max(0, product.stock - quantity) };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrdersByEmail(email: string): Promise<Order[]> {
    return Array.from(this.orders.values())
      .filter(order => order.customerEmail.toLowerCase() === email.toLowerCase())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      status: "pending",
      createdAt: new Date(),
      specialInstructions: insertOrder.specialInstructions || null,
      items: insertOrder.items as Order['items'],
      deliveryMethod: insertOrder.deliveryMethod || "pickup",
    };
    this.orders.set(id, order);
    
    // Update product stock
    for (const item of insertOrder.items) {
      await this.updateProductStock(item.productId, item.quantity);
    }
    
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    
    const updatedOrder = { ...order, status };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    const result = await db.select().from(products).orderBy(products.createdAt);
    return result;
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const result = await db.select().from(products).where(eq(products.category, category));
    return result;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const productData = {
      name: insertProduct.name,
      description: insertProduct.description,
      price: insertProduct.price,
      category: insertProduct.category,
      stock: insertProduct.stock || 0,
      images: insertProduct.images || []
    };
    
    const [product] = await db
      .insert(products)
      .values(productData as any)
      .returning();
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const updateData: any = { ...updates };
    if (updates.images) {
      updateData.images = updates.images;
    }
    
    const [product] = await db
      .update(products)
      .set(updateData)
      .where(eq(products.id, id))
      .returning();
    return product || undefined;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.delete(products).where(eq(products.id, id));
    return (result.rowCount || 0) > 0;
  }

  async updateProductStock(id: string, quantity: number): Promise<Product | undefined> {
    const product = await this.getProductById(id);
    if (!product) return undefined;
    
    const newStock = Math.max(0, product.stock - quantity);
    return this.updateProduct(id, { stock: newStock });
  }

  async getOrders(): Promise<Order[]> {
    const result = await db.select().from(orders).orderBy(orders.createdAt);
    return result;
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async getOrdersByEmail(email: string): Promise<Order[]> {
    const result = await db.select().from(orders)
      .where(eq(orders.customerEmail, email.toLowerCase()))
      .orderBy(orders.createdAt);
    return result;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db
      .insert(orders)
      .values({
        ...insertOrder,
        items: insertOrder.items as any
      })
      .returning();
    
    // Update product stock
    for (const item of insertOrder.items) {
      await this.updateProductStock(item.productId, item.quantity);
    }
    
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const [order] = await db
      .update(orders)
      .set({ status })
      .where(eq(orders.id, id))
      .returning();
    return order || undefined;
  }
}

export const storage = new DatabaseStorage();
