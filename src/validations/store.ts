import { z } from "zod";

export const checkoutSchema = z.object({
  customerName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Phone / WhatsApp number is required"),
  address: z.string().min(5, "Delivery street address is required"),
  city: z.string().min(2, "Location / City is required"),
  state: z.string().min(2, "State / Region is required"),
  country: z.string().min(2, "Country is required"),
  additionalInfo: z.string().optional().default(""),
  discountCode: z.string().optional().default(""),
  giftCardCode: z.string().optional().default(""),
  paymentMethod: z.enum(["paystack", "whatsapp", "gift_card"]),
});
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const giftCardSchema = z.object({
  amount: z.coerce.number().min(1000, "Minimum gift card amount is ₦1,000"),
  cardType: z.enum(["digital", "physical"]),
  recipientName: z.string().min(2, "Recipient name is required"),
  recipientEmail: z.string().email("Valid recipient email is required"),
  senderName: z.string().min(2, "Your name is required"),
  senderEmail: z.string().email("Valid sender email is required"),
  message: z.string().max(300).optional().default(""),
  deliveryDate: z.string().optional().default(""),
  paymentMethod: z.enum(["paystack"]),
});
export type GiftCardFormValues = z.infer<typeof giftCardSchema>;

export const inquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional().default(""),
  inquiryType: z.enum([
    "general",
    "custom_order",
    "wholesale",
    "order_support",
    "styling",
    "other",
  ]),
  subject: z.string().optional().default(""),
  message: z.string().min(10, "Please share a few details (min 10 chars)"),
});
export type InquiryFormValues = z.infer<typeof inquirySchema>;

