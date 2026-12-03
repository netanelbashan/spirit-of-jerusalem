import { z } from "zod";

export const orderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().email().max(255),
    phone: z.string().trim().min(5).max(40),
    address_line: z.string().trim().min(1).max(200),
    city: z.string().trim().min(1).max(100),
    postal_code: z.string().trim().max(20),
    country: z.string().trim().min(1).max(80),
    notes: z.string().trim().max(1000),
    display_currency: z.enum(["ILS", "USD"]),
    locale: z.enum(["en", "he"]),
  }),
  items: z
    .array(z.object({ product_id: z.string().uuid(), quantity: z.number().int().min(1).max(99) }))
    .min(1)
    .max(50),
});
export type OrderInput = z.infer<typeof orderSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().max(200),
  message: z.string().trim().min(1).max(3000),
  locale: z.enum(["en", "he"]),
  // Honeypot: real visitors leave it empty.
  website: z.string().max(0),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const inquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40),
  event_date: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]),
  desired_product: z.string().trim().min(1).max(200),
  materials: z.string().trim().max(1500),
  design_preferences: z.string().trim().max(2000),
  budget: z.string().trim().max(100),
  locale: z.enum(["en", "he"]),
  website: z.string().max(0),
});

export const MAX_REFERENCE_IMAGES = 3;
export const MAX_REFERENCE_IMAGE_BYTES = 5 * 1024 * 1024;
export const REFERENCE_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
