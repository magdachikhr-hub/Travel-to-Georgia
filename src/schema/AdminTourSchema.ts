import * as yup from "yup";

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export const adminTourSchema = yup.object({
  name: yup.string().trim().required("Name is required"),
  description: yup.string().trim().required("Description is required"),
  price: yup
    .string()
    .trim()
    .required("Price is required")
    .test("price", "Enter a valid price", (value) => Number(value ?? "") > 0),
  currency: yup.string().trim().required("Currency is required"),
  durationHours: yup
    .string()
    .trim()
    .required("Duration is required")
    .test(
      "duration",
      "Enter the number of hours, like 2 or 1.5",
      (value) => Number(value ?? "") > 0,
    ),
  maxPeople: yup
    .string()
    .trim()
    .required("Group size is required")
    .test(
      "people",
      "Enter a whole number",
      (value) =>
        Number.isInteger(Number(value ?? "")) && Number(value ?? "") > 0,
    ),
  times: yup
    .string()
    .trim()
    .required("Add at least one time")
    .test("times", "Use the format 10:00, 15:30", (value) => {
      const list = (value ?? "")
        .split(",")
        .map((time) => time.trim())
        .filter(Boolean);
      return list.length > 0 && list.every((time) => TIME_PATTERN.test(time));
    }),
  days: yup.array(yup.string().defined()).defined(),
  details: yup.string().trim().defined(),
  departureArea: yup.string().trim().defined(),
  guideService: yup.string().trim().defined(),
  languages: yup.string().trim().defined(),
  entryFees: yup.string().trim().defined(),
  transportation: yup.string().trim().defined(),
});

export type AdminTourFormData = yup.InferType<typeof adminTourSchema>;
