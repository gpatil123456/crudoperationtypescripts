
import { z } from "zod";

export const userSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email()
});

export type UserFormData = z.infer<typeof userSchema>;
