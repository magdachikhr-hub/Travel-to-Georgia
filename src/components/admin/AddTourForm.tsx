import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { supabase } from "../lib/supabaseClient";
import {
  adminTourSchema,
  type AdminTourFormData,
} from "../../schema/AdminTourSchema";

interface AddTourFormProps {
  onAdded: () => void;
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const DAYS = [
  "Every day",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function toList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function emptyToNull(value: string): string | null {
  return value.trim() === "" ? null : value.trim();
}

function AddTourForm({ onAdded }: AddTourFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [imageError, setImageError] = useState("");
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdminTourFormData>({
    resolver: yupResolver(adminTourSchema),
    defaultValues: {
      name: "",
      description: "",
      price: "",
      currency: "GEL",
      durationHours: "",
      maxPeople: "",
      times: "",
      days: [],
      details: "",
      departureArea: "",
      guideService: "",
      languages: "",
      entryFees: "",
      transportation: "",
    },
  });

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setImageError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageError("Please choose a JPG, PNG or WebP image.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("The image must be smaller than 5 MB.");
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (formData: AdminTourFormData) => {
    setFormError("");
    setMessage("");

    if (!imageFile) {
      setImageError("Choose an image for the tour.");
      return;
    }

    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${
      imageFile.type.split("/")[1]
    }`;
    const { error: uploadError } = await supabase.storage
      .from("tour-images")
      .upload(path, imageFile);

    if (uploadError) {
      setFormError(uploadError.message);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("tour-images")
      .getPublicUrl(path);

    const languages = toList(formData.languages);
    const { error: insertError } = await supabase.from("tours").insert({
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      currency: formData.currency.toUpperCase(),
      duration_hours: Number(formData.durationHours),
      max_people: Number(formData.maxPeople),
      times: toList(formData.times).sort(),
      days: formData.days.includes("Every day") ? ["Every day"] : formData.days,
      details: emptyToNull(formData.details),
      departure_area: emptyToNull(formData.departureArea),
      guide_service: emptyToNull(formData.guideService),
      languages: languages.length > 0 ? languages : null,
      entry_fees: emptyToNull(formData.entryFees),
      transportation: emptyToNull(formData.transportation),
      image_url: urlData.publicUrl,
    });

    if (insertError) {
      await supabase.storage.from("tour-images").remove([path]);
      setFormError(insertError.message);
      return;
    }

    reset();
    setImageFile(null);
    setPreview("");
    setMessage("The tour was added.");
    onAdded();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-6 max-w-200"
    >
      <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
        <div className="">
          <label htmlFor="name" className="block text-[14px] text-[#333333]">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Wine tasting in Tuscany"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="">
          <label htmlFor="price" className="block text-[14px] text-[#333333]">
            Price per person
          </label>
          <input
            id="price"
            type="text"
            inputMode="decimal"
            placeholder="110"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("price")}
          />
          {errors.price && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.price.message}
            </p>
          )}
        </div>
        <div className="">
          <label
            htmlFor="currency"
            className="block text-[14px] text-[#333333]"
          >
            Currency
          </label>
          <input
            id="currency"
            type="text"
            placeholder="GEL"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("currency")}
          />
          {errors.currency && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.currency.message}
            </p>
          )}
        </div>
        <div className="">
          <label
            htmlFor="durationHours"
            className="block text-[14px] text-[#333333]"
          >
            Duration (hours)
          </label>
          <input
            id="durationHours"
            type="text"
            inputMode="decimal"
            placeholder="2 or 1.5"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("durationHours")}
          />
          {errors.durationHours && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.durationHours.message}
            </p>
          )}
        </div>
        <div className="">
          <label
            htmlFor="maxPeople"
            className="block text-[14px] text-[#333333]"
          >
            Max people
          </label>
          <input
            id="maxPeople"
            type="text"
            inputMode="numeric"
            placeholder="10"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("maxPeople")}
          />
          {errors.maxPeople && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.maxPeople.message}
            </p>
          )}
        </div>
        <div className="">
          <label htmlFor="times" className="block text-[14px] text-[#333333]">
            Times (separate with commas)
          </label>
          <input
            id="times"
            type="text"
            placeholder="10:00, 15:00"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("times")}
          />
          {errors.times && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.times.message}
            </p>
          )}
        </div>
        <div className="md:col-span-2">
          <label
            htmlFor="description"
            className="block text-[14px] text-[#333333]"
          >
            Short description
          </label>
          <textarea
            id="description"
            rows={2}
            placeholder="A short text for the card"
            className="mt-2 w-full rounded-md border border-[#e6e6e6] bg-white px-3 py-2 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("description")}
          />
          {errors.description && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.description.message}
            </p>
          )}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="details" className="block text-[14px] text-[#333333]">
            Details
          </label>
          <textarea
            id="details"
            rows={4}
            placeholder="The full text for the details page"
            className="mt-2 w-full rounded-md border border-[#e6e6e6] bg-white px-3 py-2 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("details")}
          />
          {errors.details && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.details.message}
            </p>
          )}
        </div>
        <div className="">
          <label
            htmlFor="departureArea"
            className="block text-[14px] text-[#333333]"
          >
            Departing and arriving areas
          </label>
          <input
            id="departureArea"
            type="text"
            placeholder="Tbilisi, Rustaveli Avenue"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("departureArea")}
          />
          {errors.departureArea && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.departureArea.message}
            </p>
          )}
        </div>
        <div className="">
          <label
            htmlFor="guideService"
            className="block text-[14px] text-[#333333]"
          >
            Guide service
          </label>
          <input
            id="guideService"
            type="text"
            placeholder="Professional guide"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("guideService")}
          />
          {errors.guideService && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.guideService.message}
            </p>
          )}
        </div>
        <div className="">
          <label
            htmlFor="languages"
            className="block text-[14px] text-[#333333]"
          >
            Languages (separate with commas)
          </label>
          <input
            id="languages"
            type="text"
            placeholder="English, Georgian"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("languages")}
          />
          {errors.languages && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.languages.message}
            </p>
          )}
        </div>
        <div className="">
          <label
            htmlFor="entryFees"
            className="block text-[14px] text-[#333333]"
          >
            Entry fees
          </label>
          <input
            id="entryFees"
            type="text"
            placeholder="Included"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("entryFees")}
          />
          {errors.entryFees && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.entryFees.message}
            </p>
          )}
        </div>
        <div className="md:col-span-2">
          <label
            htmlFor="transportation"
            className="block text-[14px] text-[#333333]"
          >
            Transportation
          </label>
          <input
            id="transportation"
            type="text"
            placeholder="Minivan"
            className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
            {...register("transportation")}
          />
          {errors.transportation && (
            <p className="mt-1 text-[12px] text-red-500">
              {errors.transportation.message}
            </p>
          )}
        </div>

        <fieldset className="md:col-span-2">
          <legend className="text-[14px] text-[#333333]">
            Days the tour runs (leave empty if not decided yet)
          </legend>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
            {DAYS.map((day) => (
              <label
                key={day}
                className="flex cursor-pointer items-center gap-2 text-[13px] text-[#333333]"
              >
                <input
                  type="checkbox"
                  value={day}
                  className="h-3.5 w-3.5 accent-[#FA8B02]"
                  {...register("days")}
                />
                {day}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="md:col-span-2">
          <p className="text-[14px] text-[#333333]">Main image</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="h-10 cursor-pointer rounded-[50px] border border-[#FA8B02] bg-white px-6 text-[14px] font-semibold text-[#FA8B02] hover:bg-[#FA8B02] hover:text-white"
            >
              {imageFile ? "Change image" : "Choose image"}
            </button>
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="h-20 w-28 rounded-lg object-cover"
              />
            )}
          </div>
          <p className="mt-2 text-[12px] text-[#858585]">
            JPG, PNG or WebP, up to 5 MB.
          </p>
          {imageError && (
            <p className="mt-1 text-[12px] text-red-500">{imageError}</p>
          )}
        </div>
      </div>

      {formError && (
        <p className="mt-5 text-[12px] text-red-500">{formError}</p>
      )}
      {message && <p className="mt-5 text-[12px] text-green-600">{message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 h-10 cursor-pointer rounded-[50px] bg-[#FA8B02] px-8 text-[14px] font-semibold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Adding..." : "Add tour"}
      </button>
    </form>
  );
}

export default AddTourForm;
