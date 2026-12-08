import * as yup from "yup";

export const contactSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("contact.errors.nameRequired")
    .min(2, "contact.errors.nameMin"),
  email: yup
    .string()
    .trim()
    .required("contact.errors.emailRequired")
    .email("contact.errors.emailInvalid"),
  message: yup
    .string()
    .trim()
    .required("contact.errors.messageRequired")
    .min(10, "contact.errors.messageMin"),
});

export type ContactFormValues = yup.InferType<typeof contactSchema>;
