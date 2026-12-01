import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <main className="relative h-screen">
      <section
        className="absolute inset-0 hidden bg-cover bg-center bg-no-repeat md:block"
        style={{ backgroundImage: "url('/desktopAbout.jpeg')" }}
      ></section>

      <section
        className="absolute inset-0 block bg-cover bg-center bg-no-repeat md:hidden"
        style={{ backgroundImage: "url('/mobileAbout.jpeg')" }}
      ></section>

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 mx-auto flex h-full max-w-205 flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="m-0 text-[36px] leading-tight md:text-[56px] font-semibold">
          Discover the Heart of Georgia
        </h1>

        <p className="mt-6 text-[16px] font-medium leading-6.5 md:text-[20px] md:leading-7">
          From the ancient streets of Tbilisi to the snow-capped peaks of
          Svaneti and the vineyards of Kakheti, our team cares about making your
          journey relaxed, safe and unforgettable. Sit back, we take care of
          everything.
        </p>

        <Link
          to="/tour-packages"
          className="mt-8 flex h-11.75 items-center justify-center rounded-[50px] border border-white px-8 text-[16px] font-medium text-white hover:bg-white/20"
        >
          View our Tour Packages
        </Link>
      </div>
    </main>
  );
}

export default AboutUs;
