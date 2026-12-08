import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema, type LoginFormData } from "../../schema/loginSchema";
import { useTranslation } from "react-i18next";
import { supabase } from "../lib/supabaseClient";

interface LoginProps {
  onClose: () => void;
  onSignUpClick: () => void;
}

function Login({ onClose, onSignUpClick }: LoginProps) {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (formData: LoginFormData) => {
    setServerError("");

    const { error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      setServerError(error.message);
      return;
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-60 bg-black/60 overflow-y-auto"
      onClick={onClose}
    >
      <div className="min-h-full flex items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-title"
          className="w-full max-w-91.5 bg-white rounded-2xl px-6 sm:px-11.25 py-8 shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-5">
            <h2
              id="login-title"
              className="text-[25px] font-bold text-[#333333]"
            >
              {t("login.title")}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("common.close")}
              className="text-[24px] leading-none text-[#999999] hover:text-black cursor-pointer"
            >
              &times;
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block mb-1.5 text-[14px] text-[#555555]"
              >
                {t("login.emailLabel")}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={t("login.emailPlaceholder")}
                className="w-full h-9.5 border border-[#E5E5E5] rounded-lg px-4 text-[13px] text-black outline-none placeholder:text-[#9A9A9A] focus:border-[#FA8B02]"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1 text-[12px] text-red-500">
                  {t(errors.email.message ?? "")}
                </p>
              )}
            </div>

            <div className="mb-3">
              <label
                htmlFor="password"
                className="block mb-1.5 text-[14px] text-[#555555]"
              >
                {t("login.passwordLabel")}
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder={t("login.passwordPlaceholder")}
                  className="w-full h-9.5 border border-[#E5E5E5] rounded-lg px-4 text-[13px] text-black outline-none placeholder:text-[#9A9A9A] focus:border-[#FA8B02] pr-11"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? t("common.hidePassword")
                      : t("common.showPassword")
                  }
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#666666] cursor-pointer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="w-4.5 h-4.5"
                  >
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
                    <circle cx="12" cy="12" r="3" />
                    {!showPassword && <path d="M4 20L20 4" />}
                  </svg>
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-[12px] text-red-500">
                  {t(errors.password.message ?? "")}
                </p>
              )}
            </div>

            <div className="flex justify-end mb-4">
              <button
                type="button"
                className="text-[11px] text-[#555555] cursor-pointer"
              >
                {t("login.forgot")}
              </button>
            </div>

            {serverError && (
              <p className="mb-2 text-[12px] text-red-500">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-9.5 rounded-[50px] bg-[#FA8B02] text-white text-[15px] font-semibold cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? t("login.submitting") : t("login.submit")}
            </button>
          </form>

          <p className="my-1.5 text-center text-[12px] text-[#999999]">
            {t("common.or")}
          </p>

          <button
            type="button"
            className="relative w-full h-9 rounded-[50px] border border-[#E5E5E5] text-[14px] text-[#888888] cursor-pointer"
          >
            <img
              src="/google.png"
              alt=""
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5"
            />
            {t("login.google")}
          </button>

          <p className="mt-4 text-center text-[12px] text-[#333333]">
            {t("login.noAccount")}{" "}
            <button
              type="button"
              onClick={onSignUpClick}
              className="font-semibold text-[#FA8B02] cursor-pointer"
            >
              {t("login.signUpLink")}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
