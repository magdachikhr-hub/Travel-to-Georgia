import SearchForm from "../components/SearchForm";
import PopularTours from "../components/PopularTours";
import InfoSection from "../components/InfoSection";
import Services from "../components/Services";
import FAQ from "../components/FAQ";
import Reviews from "../components/Reviews";

function Home() {
  return (
    <main className="relative">
      <section
        className="hidden md:block h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/desktop.jpeg')" }}
      ></section>
      <div className="absolute inset-x-0 top-62.5 md:top-70 lg:top-105 mx-auto w-full max-w-325 px-4">
        <SearchForm onSearch={(values) => console.log(values)} />
      </div>
      <section
        className="block md:hidden h-screen bg-cover bg-no-repeat bg-center"
        style={{ backgroundImage: "url('/mobile.jpeg')" }}
      ></section>

      <div className="bg-white">
        <PopularTours />
      </div>
      <div>
        <InfoSection></InfoSection>
      </div>
      <div>
        <Services></Services>
      </div>
      <div>
        <FAQ></FAQ>
      </div>
      <div>
        <Reviews></Reviews>
      </div>
    </main>
  );
}

export default Home;
