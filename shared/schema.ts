import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  nameZh: text("name_zh"),
  description: text("description").notNull(),
  descriptionZh: text("description_zh"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  categoryZh: text("category_zh"),
  stock: integer("stock").notNull().default(0),
  images: jsonb("images").$type<string[]>().notNull().default([]),
  coverImageIndex: integer("cover_image_index").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  items: jsonb("items").$type<Array<{
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }>>().notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  deliveryMethod: text("delivery_method").notNull().default("pickup"),
  shippingAddress: text("shipping_address"),
  shippingCity: text("shipping_city"),
  shippingState: text("shipping_state"),
  shippingZip: text("shipping_zip"),
  pickupDate: text("pickup_date").notNull(),
  pickupTime: text("pickup_time").notNull(),
  specialInstructions: text("special_instructions"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Helper function to validate English text
const isValidEnglish = (text: string): boolean => {
  // Remove whitespace and check if empty
  const trimmed = text.trim();
  if (!trimmed) return false;
  
  // Must contain at least some English letters
  const hasEnglishLetters = /[a-zA-Z]/.test(trimmed);
  
  // Check if it's mostly non-Chinese characters (allowing some special chars)
  const chinesePattern = /[\u4e00-\u9fff]/;
  const hasChinese = chinesePattern.test(trimmed);
  
  // Accept if it has English letters and isn't primarily Chinese text
  return hasEnglishLetters && !hasChinese;
};

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string()
    .min(1, "Product name is required")
    .refine((val) => isValidEnglish(val), "Product name must contain valid English text"),
  description: z.string()
    .min(1, "Description is required")
    .refine((val) => isValidEnglish(val), "Description must contain valid English text"),
  category: z.string().min(1, "Category is required"),
  price: z.string().min(1, "Price is required").refine((val) => !isNaN(Number(val)), "Price must be a valid number"),
});

// Separate schema for updates that allows optional fields without strict validation
export const updateProductSchema = z.object({
  name: z.string().optional().refine((val) => !val || isValidEnglish(val), "Product name must contain valid English text"),
  nameZh: z.string().optional(),
  description: z.string().optional().refine((val) => !val || isValidEnglish(val), "Description must contain valid English text"),
  descriptionZh: z.string().optional(),
  category: z.string().optional(),
  categoryZh: z.string().optional(),
  price: z.string().optional().refine((val) => !val || !isNaN(Number(val)), "Price must be a valid number"),
  stock: z.number().optional(),
  images: z.array(z.string()).optional(),
  coverImageIndex: z.number().optional(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  status: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;
