import * as yup from "yup";

export const signUpSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .required("validation.fullNameRequired")
    .matches(/^\S+(\s+\S+)+$/, "validation.fullNameBoth"),
  email: yup
    .string()
    .trim()
    .required("validation.emailRequired")
    .email("validation.emailInvalid"),
  password: yup
    .string()
    .required("validation.passwordRequired")
    .min(6, "validation.passwordMin"),
  terms: yup
    .boolean()
    .required()
    .test("terms", "validation.termsRequired", (value) => value === true),
});

export type SignUpFormData = yup.InferType<typeof signUpSchema>;
