function AboutUs() {
  return (
    <>
      <section
        className="hidden md:block h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/desktopAbout.jpeg')" }}
      ></section>

      <section
        className="block md:hidden h-screen bg-cover bg-no-repeat bg-center"
        style={{ backgroundImage: "url('/mobileAbout.jpeg')" }}
      ></section>
    </>
  );
}

export default AboutUs;
