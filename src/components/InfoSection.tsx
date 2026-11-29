import { Link } from "react-router-dom";

const companyHighlights = [
  { value: "20+", label: "Years", label2: "Experience" },
  { value: "100+", label: "Happy", label2: "Customer" },
  { value: "15+", label: "Choice", label2: "of Services" },
  { value: "10+", label: "Professional", label2: "Guides" },
];

function InfoSection() {
  return (
    <>
      <section className="mt-30 mb-20 flex flex-col items-center justify-center gap-10 px-6 lg:mb-50 lg:flex-row lg:gap-30 lg:px-0">
        <div className="flex-none">
          <img
            src="/girlLookingAtPhone.png"
            alt="Traveler looking at her phone with a map in her hand"
            className="h-98 w-68 object-contain lg:h-150 lg:w-100"
          />
        </div>

        <div className="flex flex-col items-center justify-start text-center lg:items-start lg:text-left">
          <p className="text-[14px] font-medium text-[#858585] lg:text-[16px]">
            Welcome to our site!
          </p>
          <h2 className="mb-5 mt-1.5 text-[22px] font-extrabold text-[#333333] lg:mb-8 lg:text-[26px]">
            We are the best company for your visit
          </h2>

          <p className="w-full max-w-150 text-[15px] font-normal leading-7 text-[#333333] lg:text-[17px] lg:leading-8">
            From the charming streets of Tbilisi and the breathtaking mountains
            of Kazbegi to the beautiful vineyards of Kakheti and the Black Sea
            coast, we offer experiences that let you discover the very best of
            our country. Our carefully designed packages help you make the most
            of your trip at the best possible value. Travel with us and discover
            Georgia like a local, we'll be here for you every step of the way!
          </p>

          <div className="mt-8 flex justify-center gap-5 lg:justify-start lg:gap-12.5">
            {companyHighlights.map((stat) => (
              <div key={stat.value}>
                <p className="text-[22px] font-bold text-[#f7900a] lg:text-[32px]">
                  {stat.value}
                </p>
                <p className="text-[12px] leading-5 text-[#858585] lg:text-[16px] lg:leading-6.5">
                  {stat.label}
                  <br />
                  {stat.label2}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center bg-linear-to-br from-[#fde0c5] via-[#fdc9a0] to-[#fcae7c] px-5 py-12 lg:h-112.5 lg:px-0 lg:py-0">
        <div className="flex w-full max-w-142.25 flex-col items-center justify-center rounded-3xl bg-white/30 p-6 lg:h-82.5 lg:w-142.25 lg:p-7.5">
          <h2 className="text-center text-[24px] font-extrabold text-[#333333] lg:text-[32px]">
            Get Special Offers for Organizations
          </h2>
          <p className="mt-5 w-full text-center text-[15px] font-normal leading-6 text-black lg:mt-6.5 lg:w-120.75 lg:text-[17px] lg:leading-6.5">
            Have questions or ready to explore Georgia? We're happy to help you
            plan your perfect trip, find the right experience, and make your
            journey unforgettable. Contact us today!
          </p>
          <Link
            to="/contact-us"
            className="mt-6 flex h-11.75 w-full max-w-53 cursor-pointer items-center justify-center rounded-[50px] bg-[#FA8B02] text-[18px] font-medium text-white lg:mt-6.5 lg:w-53 lg:text-[20px]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

export default InfoSection;
