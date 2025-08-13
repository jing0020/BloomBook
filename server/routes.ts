import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, updateProductSchema, insertOrderSchema } from "@shared/schema";
import { z } from "zod";
import { sendEmail, generateOrderConfirmationEmail } from "./email";
import { ObjectStorageService } from "./objectStorage";
import { translateProduct } from "./translation";

// Object storage service for cloud file uploads
const objectStorageService = new ObjectStorageService();

export async function registerRoutes(app: Express): Promise<Server> {
  // Get upload URL for object storage
  app.post("/api/objects/upload", async (req, res) => {
    try {
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  // Process uploaded image and return proper serving path
  app.post("/api/objects/process-upload", async (req, res) => {
    try {
      const { uploadURL } = req.body;
      const imagePath = objectStorageService.normalizeObjectEntityPath(uploadURL);
      res.json({ imagePath });
    } catch (error) {
      console.error("Error processing upload:", error);
      res.status(500).json({ error: "Failed to process upload" });
    }
  });

  // Serve object storage images
  app.get("/objects/:objectPath(*)", async (req, res) => {
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error serving object:", error);
      res.status(404).json({ error: "Object not found" });
    }
  });

  // Serve attached assets
  app.use("/assets", express.static("attached_assets"));
  
  // Also serve attached assets from the original path for backward compatibility
  app.use("/attached_assets", express.static("attached_assets"));

  // Serve public objects
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Products routes
  app.get("/api/products", async (req, res) => {
    try {
      const { category } = req.query;
      let products;
      
      if (category && typeof category === 'string') {
        products = await storage.getProductsByCategory(category);
      } else {
        products = await storage.getProducts();
      }
      
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      console.log("Creating product with data:", req.body);
      const productData = insertProductSchema.parse(req.body);
      console.log("Parsed product data:", productData);
      
      // Auto-translate to Chinese
      console.log("Translating product to Chinese...");
      const chineseTranslations = await translateProduct({
        name: productData.name,
        description: productData.description,
        category: productData.category
      });
      
      // Merge original data with translations
      const productWithTranslations = {
        ...productData,
        ...chineseTranslations
      };
      
      console.log("Product with translations:", productWithTranslations);
      const product = await storage.createProduct(productWithTranslations);
      res.status(201).json(product);
    } catch (error) {
      console.error("Product creation error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid product data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const updates = updateProductSchema.parse(req.body);
      
      // If name, description, or category is being updated, auto-translate
      if (updates.name || updates.description || updates.category) {
        console.log("Translating updated product fields to Chinese...");
        
        // Get current product to preserve unchanged fields
        const currentProduct = await storage.getProductById(req.params.id);
        if (!currentProduct) {
          return res.status(404).json({ message: "Product not found" });
        }
        
        const chineseTranslations = await translateProduct({
          name: updates.name || currentProduct.name,
          description: updates.description || currentProduct.description,
          category: updates.category || currentProduct.category
        });
        
        // Only update Chinese fields if English fields changed
        const updatesWithTranslations = {
          ...updates,
          ...(updates.name && { nameZh: chineseTranslations.nameZh }),
          ...(updates.description && { descriptionZh: chineseTranslations.descriptionZh }),
          ...(updates.category && { categoryZh: chineseTranslations.categoryZh })
        };
        
        console.log("Updates with translations:", updatesWithTranslations);
        const product = await storage.updateProduct(req.params.id, updatesWithTranslations);
        res.json(product);
      } else {
        const product = await storage.updateProduct(req.params.id, updates);
        if (!product) {
          return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
      }
    } catch (error) {
      console.error("Product update error:", error);
      if (error instanceof z.ZodError) {
        console.error("Validation errors:", error.errors);
        return res.status(400).json({ message: "Invalid product data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const success = await storage.deleteProduct(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Manual translation endpoint for existing products
  app.post("/api/products/:id/translate", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      console.log("Manually translating product:", product.name);
      const chineseTranslations = await translateProduct({
        name: product.name,
        description: product.description,
        category: product.category
      });

      const updatedProduct = await storage.updateProduct(req.params.id, chineseTranslations);
      res.json(updatedProduct);
    } catch (error) {
      console.error("Translation error:", error);
      res.status(500).json({ message: "Failed to translate product" });
    }
  });

  // Orders routes
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  // Get orders by email (for customer lookup)
  app.get("/api/orders/lookup", async (req, res) => {
    try {
      const { email } = req.query;
      
      if (!email || typeof email !== 'string') {
        return res.status(400).json({ message: "Email parameter is required" });
      }
      
      const orders = await storage.getOrdersByEmail(email.toLowerCase());
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders by email:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(orderData);
      
      // Send email notification
      try {
        const emailParams = generateOrderConfirmationEmail(order);
        await sendEmail(emailParams);
        console.log(`Order confirmation email sent to ${order.customerEmail}`);
      } catch (emailError) {
        console.error('Failed to send email notification:', emailError);
        // Don't fail the order creation if email fails
      }
      
      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid order data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  app.put("/api/orders/:id", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || typeof status !== 'string') {
        return res.status(400).json({ message: "Status is required" });
      }
      
      const order = await storage.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order status" });
    }
  });

  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || typeof status !== 'string') {
        return res.status(400).json({ message: "Status is required" });
      }
      
      const order = await storage.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
