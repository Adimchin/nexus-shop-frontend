import z from "zod"

const signUpSchema = z.object({
  fullName: z.string().min(1, { message: "Name is required" }),
  email: z.string({message: 'not a string'}).email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword:z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export {signUpSchema};