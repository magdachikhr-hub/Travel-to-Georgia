import SearchForm from "../components/SearchForm";
import PopularTours from "../components/PopularTours";
import InfoSection from "../components/InfoSection";
import Services from "../components/Services";
import FAQ from "../components/FAQ";
import Reviews from "../components/Reviews";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="relative">
      <section
        className="hidden md:block h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/desktop.jpeg')" }}
      ></section>
      <div className="absolute  text-white/60 flex justify-center lg:text-[24px] lg:top-79 md:top-50 top-40 mx-auto w-full font-bold tracking-[1px] ">
        <h1 style={{ fontFamily: '"Playwrite AU SA", cursive' }}>
          Enjoy our services for your trip anytime
        </h1>
      </div>
      <div className="absolute inset-x-0 top-62.5 md:top-70 lg:top-105 mx-auto w-full max-w-325 px-4">
        <SearchForm
          onSearch={(values) => {
            if (!values.tourId) {
              navigate("/tour-packages");
              return;
            }
            navigate(`/tour-packages/${values.tourId}`, {
              state: { date: values.date, people: values.people },
            });s
          }}
        />{" "}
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
