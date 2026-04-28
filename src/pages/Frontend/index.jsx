import { Route, Routes } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

const Frontend = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/auth/login"
          element={
            <main>
              <h1>Page not found</h1>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
};
export default Frontend;
