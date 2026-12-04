import * as yup from "yup";

export const signUpSchema = yup.object({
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
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  terms: yup
    .boolean()
    .required()
    .test("terms", "You must agree to continue", (value) => value === true),
});

export type SignUpFormData = yup.InferType<typeof signUpSchema>;
