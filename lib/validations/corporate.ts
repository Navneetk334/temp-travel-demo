import { z } from "zod";

// Validates Public B2B Corporate & Pickup/Drop Leads
export const corporateLeadSchema = z.object({
  companyName: z.string().trim().min(2, "Company name must be at least 2 characters").max(160, "Company name is too long"),
  contactName: z.string().trim().min(2, "Contact person name must be at least 2 characters").max(120, "Contact name is too long"),
  email: z.string().trim().email("Invalid email address").max(254, "Email is too long"),
  phone: z.string().trim().regex(/^\+[1-9]\d{9,14}$/, "Invalid phone number (10-15 digits required)"),
  employeeCount: z.number().int().min(1, "Employee count must be positive").max(100000).optional().nullable(),
  pickupLocations: z.string().trim().min(3, "Pickup location must be at least 3 characters").max(500, "Pickup location is too long").optional().nullable(),
  serviceType: z.string().trim().min(3, "Please select or describe a service type").max(200, "Service type is too long"),
  requirements: z.string().trim().max(2000, "Requirements cannot exceed 2000 characters").optional().nullable(),
});

// Validates Admin updates to B2B leads (Status, Service Type & Notes)
export const leadAdminUpdateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "NEGOTIATION", "CONVERTED", "DISPATCHED", "WON", "LOST", "ARCHIVED"]).optional(),
  notes: z.string().max(4000).optional().nullable(),
  serviceType: z.string().max(200).optional().nullable(),
  tripType: z.string().max(200).optional().nullable(),
  requirements: z.string().max(2000).optional().nullable(),
  pickupLocations: z.string().max(500).optional().nullable(),
  companyName: z.string().max(160).optional(),
  contactName: z.string().max(120).optional(),
  phone: z.string().max(20).optional(),
  email: z.string().max(254).optional(),
});
