import { z } from "zod";

export const homeSchema = z.object({
  name: z
    .string({ error: "Enter your trainer name." })
    .trim()
    .min(1, "Enter your trainer name.")
    .max(30, "The name cannot exceed 30 characters."),
});
