function Home() {
  return (
    <main>
      <section
        className="hidden md:block h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/desktop.jpeg')" }}
      ></section>

      <section
        className="block md:hidden h-screen bg-cover bg-no-repeat bg-center"
        style={{ backgroundImage: "url('/mobile.jpeg')" }}
      ></section>
    </main>
  );
}

export default Home;
