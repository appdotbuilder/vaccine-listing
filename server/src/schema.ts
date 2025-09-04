import { z } from 'zod';

// Vaccine schema
export const vaccineSchema = z.object({
  id: z.number(),
  name: z.string(),
  manufacturer: z.string(),
  diseases_protected: z.array(z.string()), // Array of disease names
  is_available: z.boolean(), // Availability status
  min_age_months: z.number().int().nonnegative(), // Minimum age in months (0-180 for 0-15 years)
  max_age_months: z.number().int().nonnegative(), // Maximum age in months (0-180 for 0-15 years)
  side_effects: z.array(z.string()), // Array of side effects
  created_at: z.coerce.date()
});

export type Vaccine = z.infer<typeof vaccineSchema>;

// Input schema for creating vaccines
export const createVaccineInputSchema = z.object({
  name: z.string().min(1, "Vaccine name is required"),
  manufacturer: z.string().min(1, "Manufacturer is required"),
  diseases_protected: z.array(z.string().min(1)).min(1, "At least one disease must be specified"),
  is_available: z.boolean(),
  min_age_months: z.number().int().min(0).max(180, "Age must be between 0-15 years"), // 0-180 months for 0-15 years
  max_age_months: z.number().int().min(0).max(180, "Age must be between 0-15 years"),
  side_effects: z.array(z.string().min(1))
}).refine(data => data.min_age_months <= data.max_age_months, {
  message: "Minimum age cannot be greater than maximum age",
  path: ["min_age_months"]
});

export type CreateVaccineInput = z.infer<typeof createVaccineInputSchema>;

// Input schema for updating vaccines
export const updateVaccineInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  manufacturer: z.string().min(1).optional(),
  diseases_protected: z.array(z.string().min(1)).min(1).optional(),
  is_available: z.boolean().optional(),
  min_age_months: z.number().int().min(0).max(180).optional(),
  max_age_months: z.number().int().min(0).max(180).optional(),
  side_effects: z.array(z.string().min(1)).optional()
});

export type UpdateVaccineInput = z.infer<typeof updateVaccineInputSchema>;

// Query schema for filtering vaccines
export const vaccineQuerySchema = z.object({
  available_only: z.boolean().optional(), // Filter for available vaccines only
  disease: z.string().optional(), // Filter by disease protected against
  age_months: z.number().int().min(0).max(180).optional(), // Filter by age in months
  manufacturer: z.string().optional() // Filter by manufacturer
});

export type VaccineQuery = z.infer<typeof vaccineQuerySchema>;