import SearchForm from "../components/SearchForm";

function Home() {
  return (
    <main className="relative">
      <section
        className="hidden md:block h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/desktop.jpeg')" }}
      ></section>
      <div className="absolute inset-x-0 top-107.5 mx-auto w-full max-w-325 px-4">
        <SearchForm onSearch={(values) => console.log(values)} />
      </div>
      <section
        className="block md:hidden h-screen bg-cover bg-no-repeat bg-center"
        style={{ backgroundImage: "url('/mobile.jpeg')" }}
      ></section>
    </main>
  );
}

export default Home;
