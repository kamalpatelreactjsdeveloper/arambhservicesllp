import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import "./App.css";

export default function App() {
  return (
    <>
      <Header />

      <div className="app-content">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/about"
            element={<div className="page-wrapper">About Page</div>}
          />

          <Route
            path="/services"
            element={<div className="page-wrapper">Services Page</div>}
          />

          <Route
            path="/contact"
            element={<div className="page-wrapper">Contact Page</div>}
          />
        </Routes>
      </div>

      <Footer />
    </>
  );
}
