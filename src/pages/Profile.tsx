import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../components/lib/supabaseClient";
import { profileSchema, type ProfileFormData } from "../schema/profileSchema";

const MAX_SIZE = 2 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const AVATAR_URL_PART = "/storage/v1/object/public/avatars/";

async function deleteStoredPicture(url?: string) {
  if (!url?.includes(AVATAR_URL_PART)) return;
  await supabase.storage
    .from("avatars")
    .remove([url.split(AVATAR_URL_PART)[1]]);
}

function Profile() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<User | null>(null);
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [imageError, setImageError] = useState("");
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: { fullName: "", email: "" },
  });

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const userId = user?.id;
  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined;
  const name = (user?.user_metadata?.full_name ??
    user?.user_metadata?.name ??
    "") as string;

  const shownEmail = user?.new_email ?? user?.email ?? "";

  useEffect(() => {
    if (userId) reset({ fullName: name, email: shownEmail });
  }, [userId, name, shownEmail, reset]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !user) return;

    setImageError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageError(t("profile.imageType"));
      return;
    }
    if (file.size > MAX_SIZE) {
      setImageError(t("profile.imageSize"));
      return;
    }

    setUploading(true);

    const path = `${user.id}/${Date.now()}.${file.type.split("/")[1]}`;
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(path, file);

    if (uploadError) {
      setImageError(uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(path);

    const { error: updateError } = await supabase.auth.updateUser({
      data: { avatar_url: data.publicUrl },
    });

    if (updateError) {
      setImageError(updateError.message);
      setUploading(false);
      return;
    }

    await deleteStoredPicture(avatarUrl);
    setUploading(false);
  };

  const handleRemoveImage = async () => {
    if (!avatarUrl) return;

    setImageError("");
    setRemoving(true);

    const { error } = await supabase.auth.updateUser({
      data: { avatar_url: null },
    });

    if (error) {
      setImageError(error.message);
      setRemoving(false);
      return;
    }

    await deleteStoredPicture(avatarUrl);
    setRemoving(false);
  };

  const onSubmit = async (formData: ProfileFormData) => {
    if (!user) return;

    setFormError("");
    setMessage("");

    const nameChanged = formData.fullName !== name;
    const emailChanged = formData.email !== shownEmail;

    if (!nameChanged && !emailChanged) {
      setMessage(t("profile.noChanges"));
      return;
    }

    const { data, error } = await supabase.auth.updateUser(
      {
        ...(emailChanged && { email: formData.email }),
        ...(nameChanged && { data: { full_name: formData.fullName } }),
      },
      { emailRedirectTo: window.location.origin },
    );

    if (error) {
      setFormError(error.message);
      return;
    }

    setMessage(
      data.user.new_email ? t("profile.savedEmailPending") : t("profile.saved"),
    );
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }

    navigate("/", { replace: true });
  };

  return (
    <main className="mx-auto mt-25 min-h-screen max-w-295 px-6 py-8 lg:mt-30 lg:px-7.5 lg:py-10">
      <h1 className="text-[24px] font-extrabold text-[#333333]">
        {t("profile.title")}
      </h1>

      <div className="mt-8 flex h-35 w-35 items-center justify-center overflow-hidden rounded-full border border-[#e6e6e6] bg-white">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={t("profile.imageAlt")}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg viewBox="0 0 40 40" fill="#7A9CC0" className="h-full w-full">
            <circle cx="20" cy="14" r="7" />
            <path d="M7 33c1-7 6-10 13-10s12 3 13 10c-3.500 3-8 4.500-13 4.500S10.500 36 7 33z" />
          </svg>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading || removing}
          className="h-10 cursor-pointer rounded-[50px] bg-[#FA8B02] px-6 text-[14px] font-semibold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? t("profile.uploading") : t("profile.upload")}
        </button>

        {avatarUrl && (
          <button
            type="button"
            onClick={handleRemoveImage}
            disabled={uploading || removing}
            className="h-10 cursor-pointer rounded-[50px] border border-[#cccccc] bg-white px-6 text-[14px] font-semibold text-[#333333] hover:bg-[#f5f5f5] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {removing ? t("profile.removing") : t("profile.remove")}
          </button>
        )}
      </div>
      {imageError && (
        <p className="mt-2 text-[12px] text-red-500">{imageError}</p>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-10 max-w-80"
      >
        <div className="flex flex-col gap-6">
          <div>
            <label
              htmlFor="fullName"
              className="block text-[15px] text-[#333333]"
            >
              {t("profile.name")}
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="mt-1 text-[12px] text-red-500">
                {t(errors.fullName.message ?? "")}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-[15px] text-[#333333]">
              {t("profile.email")}
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="mt-2 h-10 w-full rounded-md border border-[#e6e6e6] bg-white px-3 text-[13px] text-[#333333] outline-none focus:border-[#FA8B02]"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-[12px] text-red-500">
                {t(errors.email.message ?? "")}
              </p>
            )}
          </div>
        </div>

        {formError && (
          <p className="mt-4 text-[12px] text-red-500">{formError}</p>
        )}
        {message && (
          <p className="mt-4 text-[12px] text-green-600">{message}</p>
        )}

        <div className="mt-8 flex flex-col gap-4 max-w-50">
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-10 cursor-pointer rounded-[50px] bg-[#199c08] px-8 text-[14px] font-semibold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? t("profile.saving") : t("profile.save")}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="h-10 cursor-pointer rounded-[50px] border border-[#cc0000] bg-white px-8 text-[14px] font-semibold text-[#cc0000] hover:bg-[#cc0000] hover:text-white"
          >
            {t("profile.logout")}
          </button>
        </div>
      </form>
    </main>
  );
}

export default Profile;
