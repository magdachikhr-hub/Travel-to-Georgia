import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactSchema, type ContactFormValues } from "../schema/contactSchema";

function ContactUs() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: yupResolver(contactSchema) });

  function onSubmit(values: ContactFormValues) {
    console.log(values);
    reset();
  }

  return (
    <>
      <section className="bg-linear-to-br from-[#fde0c5] via-[#fdc9a0] to-[#fcae7c] px-4 py-15 sm:px-6 sm:py-12 lg:px-7.5 lg:py-20 mt-27.5">
        <div className="mx-auto flex max-w-xl flex-col  lg:max-w-295 lg:flex-row lg:justify-around lg:gap-8 xl:gap-15 items-center">
          <div className="flex flex-col justify-center itmes-center gap-3">
            <h1 className=" text-[28px] font-extrabold text-[#333333] sm:text-[32px] lg:text-[36px] text-center">
              Get In Touch!
            </h1>
            <p className=" max-w-75 text-[14px] font-medium leading-5 text-[#333333c4] text-center lg:text-[16px]">
              Fill up the form and our Team will get back to you within 24
              hours.
            </p>

            <ul className="  flex list-none flex-col gap-2 p-0 sm:mt-8 sm:gap-4 items-start mt-8">
              <li className="flex items-center gap-3 rounded-lg border border-transparent lg:py-3 text-[14px] font-semibold text-[#333333] hover:border-[#f7900a] hover:bg-[#f7900a]/20">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#f7900a"
                  className="flex-none"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
                <span>Rustaveli Avenue 25, Tbilisi, Georgia</span>
              </li>
              <li className="flex items-center gap-3 rounded-lg border border-transparent  lg:py-3  text-[14px] font-semibold text-[#333333] hover:border-[#f7900a] hover:bg-[#f7900a]/20">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#f7900a"
                  className="flex-none"
                >
                  <path d="M3 5h18a1 1 0 0 1 1 1v.5l-10 6.5L2 6.5V6a1 1 0 0 1 1-1zm-1 4.3 10 6.5 10-6.5V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
                </svg>
                <span>info@georgiatours.com</span>
              </li>
              <li className="flex items-center gap-3 rounded-lg border border-transparent  lg:py-3  text-[14px] font-semibold text-[#333333] hover:border-[#f7900a] hover:bg-[#f7900a]/20">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#f7900a"
                  className="flex-none"
                >
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z" />
                </svg>
                <span>+995 555 123 456</span>
              </li>
            </ul>
          </div>
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="mt-10 w-full rounded-3xl bg-white/30 p-5 sm:p-6  lg:max-w-xl lg:p-8"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-[14px] font-semibold text-[#333333] lg:text-[16px] tracking-[0.6px]"
              >
                Name and Surname
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter your name and surname"
                className="h-11.5 w-full rounded-lg border-0 bg-white px-4 text-[16px] text-[#333333] placeholder:text-[14px] placeholder:text-[#9a9a9a] sm:text-[14px] focus:outline-2 focus:outline-[#FA8B02]"
                {...register("name")}
              />
              <div className="h-5">
                {errors.name && (
                  <p className="m-0 text-[12px] text-red-600 lg:text-[14px]">
                    {errors.name.message}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[14px] font-semibold text-[#333333] lg:text-[16px] tracking-[0.6px]"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                className="h-11.5 w-full rounded-lg border-0 bg-white px-4 text-[16px] text-[#333333] placeholder:text-[14px] placeholder:text-[#9a9a9a] sm:text-[14px] focus:outline-2 focus:outline-[#FA8B02]"
                {...register("email")}
              />
              <div className="h-5">
                {errors.email && (
                  <p className="m-0 text-[12px] text-red-600 lg:text-[14px]">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-[14px] font-semibold text-[#333333] lg:text-[16px] tracking-[0.6px]"
              >
                Message
              </label>
              <textarea
                id="message"
                placeholder="Enter your message"
                className="block h-35 w-full resize-none rounded-lg border-0 bg-white px-4 py-3 text-[16px] text-[#333333] placeholder:text-[14px] placeholder:text-[#9a9a9a] sm:text-[14px] focus:outline-2 focus:outline-[#FA8B02]"
                {...register("message")}
              />
              <div className="h-5">
                {errors.message && (
                  <p className="m-0 text-[12px] text-red-600 lg:text-[14px]">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>
            <div className="mt-1 flex justify-center">
              <button
                type="submit"
                className="h-11.75 w-full cursor-pointer rounded-[50px] border-0 bg-[#FA8B02] text-[18px] font-medium text-white hover:brightness-110 sm:w-53"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
      <iframe
        title="Our location: Rustaveli Avenue 25, Tbilisi"
        src="https://www.google.com/maps?q=Rustaveli+Avenue+25,+Tbilisi,+Georgia&output=embed"
        loading="lazy"
        className="block h-100 w-full border-0 lg:h-132.5"
      />
    </>
  );
}

export default ContactUs;
