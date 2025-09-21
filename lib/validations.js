import { z } from "zod";

export const signUpSchema = z.object({
  fullName: z.string().min(3),
  email: z
    .string()
    .min(1, { message: "This field has to be filled." })
    .email("This is not a valid email."),
  password: z.string().min(5),
});

export const updateUserSchema = z.object({
  fullName: z.string().min(3),
  email: z
    .string()
    .min(1, { message: "This field has to be filled." })
    .email("This is not a valid email."),
  password: z.string().min(5),
  profileImage: z.array(
    z.object({
      filePath: z.string(),
    })
  ),
});

export const signInSchema = z.object({
  email: z
    .string()
    .min(1, { message: "This field has to be filled." })
    .email("This is not a valid email."),
  password: z.string().min(5),
});

export const addProductSchema = z.object({
  productName: z.string().min(3),
  category: z.string(),
  subCategory: z.string(),
  description: z.string().min(30),
  productImages: z.array(
    z.object({
      filePath: z.string(),
      fileId: z.string(),
    })
  ),
  color: z.string(),
  quantity: z
    .number()
    .or(z.string().transform((val) => Number(val)))
    .refine((val) => !isNaN(val), {
      message: "Price must be a number",
    }),
  discount: z
    .number()
    .or(z.string().transform((val) => Number(val)))
    .refine((val) => !isNaN(val), {
      message: "Price must be a number",
    }),
  price: z
    .number()
    .or(z.string().transform((val) => Number(val)))
    .refine((val) => !isNaN(val), {
      message: "Price must be a number",
    }),

  variants: z
    .array(
      z.object({
        color: z.string(),
        quantity: z.number().min(1),
      })
    )
    .optional(),
});

export const addCategorySchema = z.object({
  name: z.string().min(1, { message: "This field has to be filled." }),
});

export const addressSchema = z.object({
  state: z.string().min(1, { message: "This field has to be filled." }),
  street: z.string().min(1, { message: "This field has to be filled." }),
  description: z.string().min(1, { message: "This field has to be filled." }),
});

export const contactSchema = z.object({
  fullName: z.string().min(3),
  email: z
    .string()
    .min(1, { message: "This field has to be filled." })
    .email("This is not a valid email."),
  phoneNo: z
    .number()
    .or(z.string().transform((val) => Number(val)))
    .refine((val) => !isNaN(val), {
      message: "Price must be a number",
    }),
  message: z.string().min(1, { message: "This field has to be filled." }),
});
