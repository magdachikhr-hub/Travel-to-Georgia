import * as yup from "yup";

export const profileSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .required("profile.errors.nameRequired")
    .matches(/^\S+(\s+\S+)+$/, "profile.errors.nameFormat"),
  email: yup
    .string()
    .trim()
    .required("profile.errors.emailRequired")
    .email("profile.errors.emailInvalid"),
});

export type ProfileFormData = yup.InferType<typeof profileSchema>;
