import * as yup from "yup";

export const contactSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Please enter your name")
    .min(2, "Name must be at least 2 characters"),
  email: yup
    .string()
    .trim()
    .required("Please enter your email")
    .email("Please enter a valid email address"),
  message: yup
    .string()
    .trim()
    .required("Please write a message")
    .min(10, "Message must be at least 10 characters"),
});

export type ContactFormValues = yup.InferType<typeof contactSchema>;
