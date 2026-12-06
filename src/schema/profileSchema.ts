import * as yup from "yup";

export const profileSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .required("Name and surname are required")
    .matches(/^\S+(\s+\S+)+$/, "Enter both your name and surname"),
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Enter a valid email address"),
});

export type ProfileFormData = yup.InferType<typeof profileSchema>;
