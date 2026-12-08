import "./App.css";
import Header from "./components/Header.tsx";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.tsx";
import AboutUs from "./pages/AboutUs.tsx";
import TourPackages from "./pages/TourPackages.tsx";
import ContactUs from "./pages/ContactUs.tsx";
import Footer from "./components/Footer.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import MyTickets from "./pages/MyTickets.tsx";
import Details from "./pages/Details.tsx";
import Profile from "./pages/Profile.tsx";
import { LANGUAGES } from "./i18n";
import LangLayout from "./components/common/LangLayout.tsx";
import LangRedirect from "./components/common/LangRedirect.tsx";
import AdminRoute from "./components/auth/AdminRoute";
import Admin from "./components/admin/Admin.tsx";

const pages = (
  <>
    <Route element={<AdminRoute />}>
      <Route path="admin" element={<Admin />} />
    </Route>
    <Route index element={<Home></Home>}></Route>
    <Route path="about-us" element={<AboutUs></AboutUs>}></Route>
    <Route path="tour-packages" element={<TourPackages></TourPackages>}></Route>
    <Route path="contact-us" element={<ContactUs></ContactUs>}></Route>
    <Route element={<ProtectedRoute />}>
      <Route path="my-tickets" element={<MyTickets></MyTickets>} />
      <Route path="profile" element={<Profile />} />
    </Route>
    <Route path="tour-packages/:id" element={<Details table="tours" />} />
    <Route path="services/:id" element={<Details table="services" />} />
  </>
);

function App() {
  return (
    <>
      <ScrollToTop></ScrollToTop>
      <Header />

      <Routes>
        <Route path="/" element={<LangRedirect />} />
        {LANGUAGES.map((lang) => (
          <Route key={lang} path={lang} element={<LangLayout lang={lang} />}>
            {pages}
          </Route>
        ))}
        <Route path="*" element={<LangRedirect />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
