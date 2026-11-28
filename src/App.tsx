import "./App.css";
import Header from "./components/Header.tsx";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.tsx";
import AboutUs from "./pages/AboutUs.tsx";
import TourPackages from "./pages/TourPackages.tsx";
import ContactUs from "./pages/ContactUs.tsx";
function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/about-us" element={<AboutUs></AboutUs>}></Route>
        <Route
          path="/tour-packages"
          element={<TourPackages></TourPackages>}
        ></Route>
        <Route path="/contact-us" element={<ContactUs></ContactUs>}></Route>
      </Routes>
    </>
  );
}

export default App;
