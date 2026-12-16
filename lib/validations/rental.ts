import { z } from "zod";

// Validates Public B2C Car Rental Inquiries
export const rentalLeadSchema = z.object({
  customerName: z.string().trim().min(2, "Name must be at least 2 characters").max(120, "Name is too long"),
  email: z.string().trim().email("Invalid email address").max(254, "Email is too long"),
  phone: z.string().trim().regex(/^\+[1-9]\d{9,14}$/, "Invalid phone number (10-15 digits required)"),
  pickupLocation: z.string().trim().min(3, "Pickup location must be at least 3 characters").max(500, "Pickup location is too long"),
  dropLocation: z.string().trim().max(500, "Drop location is too long").optional().nullable(),
  pickupDateTime: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid pickup date/time format" }),
  returnDateTime: z.string().optional().nullable().refine((val) => !val || !isNaN(Date.parse(val)), { message: "Invalid return date/time format" }),
  vehicleCategoryId: z.string().max(100).optional().nullable().or(z.literal("")),
  tripType: z.string().trim().min(3, "Please specify a trip type").max(200, "Trip type is too long"),
  notes: z.string().trim().max(2000, "Notes cannot exceed 2000 characters").optional().nullable(),
});

// Validates Admin Updates to Rental Inquiries
export const rentalLeadAdminUpdateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "NEGOTIATION", "CONVERTED", "DISPATCHED", "WON", "LOST", "ARCHIVED"]),
  notes: z.string().max(4000).optional().nullable(),
});
