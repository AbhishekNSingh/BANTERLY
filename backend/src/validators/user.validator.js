import { z } from "zod";

const updateProfileSchema = z
  .object({
    name: z.string().trim().min(2, "Name is too short").optional(),
    bio: z.string().trim().max(160, "Bio must be less than 160 characters").optional(),
  })
  .refine((data) => data.name !== undefined || data.bio !== undefined, {
    message: "At least one field is required",
  });




export { updateProfileSchema };