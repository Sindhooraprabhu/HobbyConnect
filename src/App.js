import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import People from "./components/People";
import Place from "./components/Place";
import Product from "./components/Product";
import Program from "./components/Program";
import Add from "./components/Add";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/people" element={<People />} />
        <Route path="/place" element={<Place />} />
        <Route path="/product" element={<Product />} />
        <Route path="/program" element={<Program />} />
        <Route path="/add" element={<Add />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
